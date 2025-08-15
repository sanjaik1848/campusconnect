
"use client";

import { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserCheck, Camera, MapPin, Loader2, CheckCircle, XCircle, Wifi } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { checkAttendanceAction, getStudentIpAddress } from "@/app/actions";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { classrooms } from "@/lib/data";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export function AttendanceWidget() {
  const [location, setLocation] = useState<string | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [ipAddress, setIpAddress] = useState<string | null>(null);
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [attendanceStatus, setAttendanceStatus] = useState<"pending" | "marked" | "failed" | "absent">("pending");
  const [attendanceChoice, setAttendanceChoice] = useState<'present' | 'absent' | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation(`Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`);
      },
      (error) => {
        setLocationError("Could not get location. Please enable location services.");
        setLocation(null);
      }
    );
  }, []);

  useEffect(() => {
    const getIp = async () => {
      if (isDialogOpen) {
        try {
          const ip = await getStudentIpAddress();
          setIpAddress(ip);
        } catch (error) {
          console.error('Error fetching IP address:', error);
          toast({
            variant: 'destructive',
            title: 'IP Address Error',
            description: 'Could not retrieve your IP address.',
          });
        }
      }
    };
    getIp();
  }, [isDialogOpen, toast]);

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
    if (attendanceChoice === 'present') {
      if (location && !locationError) {
        setDialogOpen(true);
      } else {
         toast({
          variant: "destructive",
          title: "Location Error",
          description: locationError || "Location not available.",
        });
      }
    } else if (attendanceChoice === 'absent') {
       setAttendanceStatus('absent');
       toast({
          title: "You've been marked absent.",
          description: "Your teachers have been notified.",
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

      const result = await checkAttendanceAction({
        photoDataUri,
        locationData: location || "Location not available",
        classroomId: currentClassroom.id,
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
    switch(attendanceStatus) {
      case 'marked':
        return (
          <div className="flex items-center gap-2 text-green-600">
            <CheckCircle className="w-5 h-5" />
            <span>Attendance marked successfully for today.</span>
          </div>
        )
      case 'failed':
         return (
          <div className="flex items-center gap-2 text-destructive">
            <XCircle className="w-5 h-5" />
            <span>Attendance marking failed. Please try again.</span>
          </div>
        )
      case 'absent':
        return (
          <div className="flex items-center gap-2 text-muted-foreground">
            <XCircle className="w-5 h-5" />
            <span>You have been marked absent for today.</span>
          </div>
        )
      default:
        return (
            <div className="space-y-4">
                 <p className="text-sm text-muted-foreground text-center">You can only mark attendance during scheduled class hours.</p>
                <RadioGroup onValueChange={(value) => setAttendanceChoice(value as 'present' | 'absent')} className="flex gap-4 justify-center">
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="present" id="present" />
                        <Label htmlFor="present">Present</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="absent" id="absent" />
                        <Label htmlFor="absent">Absent</Label>
                    </div>
                </RadioGroup>
                <Button onClick={handleMarkAttendance} disabled={!attendanceChoice || (attendanceChoice === 'present' && !location)} className="w-full">
                    <UserCheck className="mr-2 h-4 w-4" />
                    Submit
                </Button>
            </div>
        )
    }
  }


  return (
    <Card id="attendance">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary p-2 rounded-full">
            <UserCheck className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <CardTitle className="font-headline text-xl">Attendance</CardTitle>
            <CardDescription>
              Mark your attendance using live validation.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {locationError && !location && <p className="text-sm text-destructive mb-4">{locationError}</p>}
        {getStatusContent()}
      </CardContent>

      <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Your Presence</DialogTitle>
            <DialogDescription>
              We need to verify your location and capture a photo to confirm your attendance.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-lg overflow-hidden border">
               <video ref={videoRef} className="w-full aspect-video rounded-md" autoPlay muted />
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
                     <p className="text-sm font-medium text-secondary-foreground">IP Address (Local)</p>
                    <p className="text-sm text-secondary-foreground font-mono">{ipAddress || "Getting IP address..."}</p>
                    <p className="text-xs text-muted-foreground mt-1">Due to browser security, this is a placeholder. IP verification is for demonstration only.</p>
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

    