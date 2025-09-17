
"use client";

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { studentDetails, updateStudentReferencePhoto } from '@/lib/data';
import { User, Camera, Upload, Save, Video, CircleUserRound, Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';


export function ProfileWidget() {
  const { toast } = useToast();
  // This state now tracks the approval status
  const [photoStatus, setPhotoStatus] = useState(studentDetails.referencePhotoStatus);
  const [currentPhoto, setCurrentPhoto] = useState(studentDetails.referencePhoto);
  const [pendingPhoto, setPendingPhoto] = useState(studentDetails.pendingReferencePhoto);

  const [newPhotoPreview, setNewPhotoPreview] = useState<string | null>(null);

  const [isCaptureDialogOpen, setCaptureDialogOpen] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);


  // Effect to handle camera permissions when dialog is opened
  useEffect(() => {
    if (!isCaptureDialogOpen) {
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
      }
    };

    getCameraPermission();

  }, [isCaptureDialogOpen]);


  const captureFrame = () => {
    const video = videoRef.current;
    if (!video) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUri = canvas.toDataURL("image/jpeg");
    setNewPhotoPreview(dataUri);
    setCaptureDialogOpen(false); // Close capture dialog and show preview in main card
  };

  const handleSave = () => {
    if (newPhotoPreview) {
      // In a real app, you'd send this to the server.
      // Here we simulate the approval flow by updating mock data.
      studentDetails.pendingReferencePhoto = newPhotoPreview;
      studentDetails.referencePhotoStatus = 'pending';
      
      setPendingPhoto(newPhotoPreview);
      setPhotoStatus('pending');
      setNewPhotoPreview(null);
      
      toast({
        title: 'Photo Submitted for Approval',
        description: 'Your new reference photo has been sent to an administrator for review.',
      });
    }
  };

  const canUploadNewPhoto = photoStatus === 'approved' || photoStatus === 'rejected';

  const StatusBadge = () => {
    switch (photoStatus) {
      case 'pending':
        return <div className="flex items-center gap-2 p-2 text-sm bg-yellow-100 text-yellow-800 rounded-md dark:bg-yellow-900/30 dark:text-yellow-300">
            <Loader2 className="w-4 h-4 animate-spin"/> Your photo is pending administrator approval.
          </div>;
      case 'rejected':
         return <div className="flex items-center gap-2 p-2 text-sm bg-red-100 text-red-800 rounded-md dark:bg-red-900/30 dark:text-red-300">
            <AlertCircle className="w-4 h-4"/> Your last submission was rejected. Please upload a new, clear photo.
          </div>;
      default:
        return null;
    }
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <CircleUserRound className="w-5 h-5"/> Attendance Reference Photo
        </CardTitle>
        <CardDescription>
          This photo is used to verify your identity for attendance. Your active photo requires admin approval after submission.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {photoStatus !== 'approved' && <StatusBadge />}

        <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="space-y-2 text-center">
                <p className="text-sm font-semibold">New Photo Preview</p>
                <div className="w-40 h-40 rounded-lg overflow-hidden border-2 border-dashed flex items-center justify-center bg-secondary">
                    {newPhotoPreview ? (
                        <Image src={newPhotoPreview} alt="New profile preview" width={160} height={160} className="object-cover w-full h-full" />
                    ) : (
                        <div className="text-muted-foreground text-center p-4">
                            <Camera className="mx-auto w-8 h-8"/>
                            <span className="text-xs">Your new photo will be previewed here.</span>
                        </div>
                    )}
                </div>
            </div>
             <div className="space-y-2 text-center">
                <p className="text-sm font-semibold">Active Photo</p>
                 <div className="w-40 h-40 rounded-lg overflow-hidden border-2 flex items-center justify-center bg-secondary">
                    <Image src={photoStatus === 'pending' && pendingPhoto ? pendingPhoto : currentPhoto} alt="Current profile" width={160} height={160} className="object-cover w-full h-full" data-ai-hint="person face" />
                </div>
                 {photoStatus === 'pending' && <Badge variant="secondary">Pending</Badge>}
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Dialog open={isCaptureDialogOpen} onOpenChange={setCaptureDialogOpen}>
            <DialogTrigger asChild>
                 <Button variant="outline" disabled={!canUploadNewPhoto}>
                    <Video className="mr-2 h-4 w-4" />
                    Capture Live Photo
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Capture Live Photo</DialogTitle>
                    <DialogDescription>
                    Center your face in the frame. Make sure you are in a well-lit area.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex justify-center items-center rounded-md overflow-hidden border">
                    {hasCameraPermission ? (
                        <video ref={videoRef} className="w-full aspect-video bg-muted" autoPlay muted />
                    ) : (
                        <div className="w-full aspect-video flex items-center justify-center bg-muted">
                             <Alert variant="destructive" className="w-auto">
                                <AlertTitle>Camera Access Denied</AlertTitle>
                                <AlertDescription>Please enable camera permissions.</AlertDescription>
                            </Alert>
                        </div>
                    )}
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setCaptureDialogOpen(false)}>Cancel</Button>
                    <Button onClick={captureFrame} disabled={!hasCameraPermission}>
                        <Camera className="mr-2 h-4 w-4" /> Capture
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
        
        <Button onClick={handleSave} disabled={!newPhotoPreview || photoStatus === 'pending'}>
            <Save className="mr-2 h-4 w-4" />
            Save & Submit for Approval
        </Button>
      </CardFooter>
    </Card>
  );
}
