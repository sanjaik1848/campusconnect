"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserCheck, Camera, MapPin, Loader2, CheckCircle, XCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { checkAttendanceAction } from "@/app/actions";

export function AttendanceWidget() {
  const [location, setLocation] = useState<string | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [attendanceStatus, setAttendanceStatus] = useState<"pending" | "marked" | "failed">("pending");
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

  const handleMarkAttendance = () => {
    if (location || !locationError) {
      setDialogOpen(true);
    } else {
       toast({
        variant: "destructive",
        title: "Location Error",
        description: locationError,
      });
    }
  };

  const convertUrlToDataUri = async (url: string): Promise<string> => {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handleConfirmAttendance = async () => {
    setIsLoading(true);
    try {
      const photoUrl = "https://placehold.co/640x480.png";
      const photoDataUri = await convertUrlToDataUri(photoUrl);

      const result = await checkAttendanceAction({
        photoDataUri,
        locationData: location || "Location not available",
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
      toast({
        variant: "destructive",
        title: "Error",
        description: "An unexpected error occurred while marking attendance.",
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
      default:
        return (
           <Button onClick={handleMarkAttendance} disabled={!location && !locationError} className="w-full">
            <UserCheck className="mr-2 h-4 w-4" />
            Mark Today's Attendance
          </Button>
        )
    }
  }


  return (
    <Card id="attendance">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <UserCheck className="w-6 h-6" /> Attendance
        </CardTitle>
        <CardDescription>
          Mark your attendance using live location and camera validation.
        </CardDescription>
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
              <Image src="https://placehold.co/640x480.png" alt="Student photo" width={640} height={480} data-ai-hint="person face" />
            </div>
            <div className="flex items-center gap-2 p-3 bg-secondary rounded-md">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-sm text-secondary-foreground">{location || "Getting location..."}</span>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} disabled={isLoading}>Cancel</Button>
            <Button onClick={handleConfirmAttendance} disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Camera className="mr-2 h-4 w-4" />}
              Confirm & Mark Present
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
