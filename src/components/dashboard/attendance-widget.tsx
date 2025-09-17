
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserCheck, Camera, MapPin, Loader2, CheckCircle, XCircle, Wifi, Hourglass } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { checkAttendanceAction, getPublicIpAddress } from "@/app/actions";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { classrooms } from "@/lib/data";

export function AttendanceWidget() {
  const [location, setLocation] = useState<string | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isFetchingLocation, setIsFetchingLocation] = useState(true);
  const [ipAddress, setIpAddress] = useState<string | null>(null);
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [attendanceStatus, setAttendanceStatus] = useState<"pending" | "marked" | "failed">("pending");
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean>(true);
  const [isClient, setIsClient] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const fetchPrerequisites = async () => {
        // Get location
        setIsFetchingLocation(true);
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            setLocation(`Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`);
            setLocationError(null);
            setIsFetchingLocation(false);
          },
          (error) => {
            let message = "Could not get location. Please ensure location services are enabled.";
            if (error.code === error.PERMISSION_DENIED) {
                message = "Location access was denied. Please enable it in your browser settings.";
            } else if (error.code === error.POSITION_UNAVAILABLE) {
                message = "Location information is currently unavailable.";
            }
            setLocationError(message);
            setLocation(null);
            setIsFetchingLocation(false);
          },
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        );

        // Get public IP
        const { ip } = await getPublicIpAddress();
        setIpAddress(ip || 'Could not fetch IP');
    };

    fetchPrerequisites();
  }, [isClient]);

  useEffect(() => {
    if (!isDialogOpen) {
      // Stop video stream when dialog closes
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
      return;
    };

    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({video: true});
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        if (error instanceof Error && error.name === "NotFoundError") {
            toast({
              variant: 'destructive',
              title: 'Camera Not Found',
              description: 'No camera was found on your device. Please connect a camera and try again.',
            });
        } else {
             toast({
              variant: 'destructive',
              title: 'Camera Access Denied',
              description: 'Please enable camera permissions in your browser settings to use this app.',
            });
        }
      }
    };

    getCameraPermission();

    // Cleanup function
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isDialogOpen, toast]);


  const handleMarkAttendance = () => {
    if (location && !locationError) {
      setDialogOpen(true);
    } else {
      toast({
        variant: "destructive",
        title: "Location Error",
        description: locationError || "Location not available. Please enable location services and try again.",
      });
    }
  };

  const captureFrame = (): string => {
    const video = videoRef.current;
    if (!video) return "";

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg");
  };

  const handleConfirmAttendance = async () => {
    setIsLoading(true);
    try {
      const photoDataUri = captureFrame();
      if (!photoDataUri) {
        throw new Error("Could not capture frame from video.");
      }
      
      // In a real app, this would be determined by the student's schedule.
      // For now, we'll mock it to be the first classroom.
      const currentClassroom = classrooms[0];
      if (!currentClassroom) {
        throw new Error("No classrooms configured by the admin.");
      }

      if (!ipAddress) {
        throw new Error("IP Address not available.");
      }

      const result = await checkAttendanceAction({
        photoDataUri,
        locationData: location || "Location not available",
        classroomId: currentClassroom.id,
        studentIpAddress: ipAddress,
      });

      if (result.isValid) {
        setAttendanceStatus("marked");
        toast({
          title: "Attendance Marked!",
          description: result.reason,
          className: "bg-green-100 dark:bg-green-900",
        });
      } else {
        setAttendanceStatus("failed");
        toast({
          variant: "destructive",
          title: "Attendance Failed",
          description: result.reason,
        });
      }
    } catch (error) {
      setAttendanceStatus("failed");
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";
      toast({
        variant: "destructive",
        title: "Error",
        description: `An unexpected error occurred while marking attendance: ${errorMessage}`,
      });
    } finally {
      setIsLoading(false);
      setDialogOpen(false);
    }
  };
  
  const getStatusContent = () => {
    if (!isClient || isFetchingLocation) {
        return (
             <div className="flex items-center justify-center gap-2 text-muted-foreground p-4">
                <Hourglass className="w-5 h-5 animate-spin" />
                <span>Initializing and getting location...</span>
             </div>
        )
    }
    switch(attendanceStatus) {
      case 'marked':
        return (
          <div className="flex items-center gap-2 text-green-600 p-4 justify-center">
            <CheckCircle className="w-5 h-5" />
            <span>Attendance marked successfully for today.</span>
          </div>
        )
      case 'failed':
         return (
          <div className="flex items-center gap-2 text-destructive p-4 justify-center">
            <XCircle className="w-5 h-5" />
            <span>Attendance marking failed. Please try again.</span>
          </div>
        )
      default:
        return (
            <Button onClick={handleMarkAttendance} disabled={!location || !!locationError} className="w-full">
                <UserCheck className="mr-2 h-4 w-4" />
                Mark Today's Attendance
            </Button>
        )
    }
  }


  return (
    <Card id="attendance">
      <CardContent className="p-6">
        {isClient && locationError && (
            <Alert variant="destructive" className="mb-4">
              <AlertTitle>Location Error</AlertTitle>
              <AlertDescription>{locationError}</AlertDescription>
            </Alert>
        )}
        {getStatusContent()}
        <p className="text-xs text-muted-foreground mt-4 text-center">You can only mark attendance during scheduled class hours.</p>
      </CardContent>

      <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Your Presence</DialogTitle>
            <DialogDescription>
              Center your face in the circle for verification. We'll capture a photo to confirm your attendance.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex justify-center items-center">
              <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-primary">
                 <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted />
              </div>
            </div>
             { !hasCameraPermission && (
                <Alert variant="destructive">
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>
                        Please allow camera access to use this feature. Check your browser settings.
                    </AlertDescription>
                </Alert>
             )}
            <div className="flex items-start gap-4 p-3 bg-secondary rounded-md">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div className="flex-grow">
                    <p className="text-sm font-medium text-secondary-foreground">Location</p>
                    <p className="text-sm text-secondary-foreground">{location || "Getting location..."}</p>
                </div>
            </div>
            <div className="flex items-start gap-4 p-3 bg-secondary rounded-md">
                 <Wifi className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                 <div className="flex-grow">
                     <p className="text-sm font-medium text-secondary-foreground">Public IP Address</p>
                    <p className="text-sm text-secondary-foreground font-mono">{ipAddress || "Fetching IP..."}</p>
                </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} disabled={isLoading}>Cancel</Button>
            <Button onClick={handleConfirmAttendance} disabled={isLoading || !hasCameraPermission || !ipAddress}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Camera className="mr-2 h-4 w-4" />}
              Confirm & Mark Present
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
