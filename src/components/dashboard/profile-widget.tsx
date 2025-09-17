
"use client";

import { useState } from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { studentDetails, updateStudentReferencePhoto } from '@/lib/data';
import { User, Camera, Upload, Save } from 'lucide-react';

export function ProfileWidget() {
  const { toast } = useToast();
  const [currentPhoto, setCurrentPhoto] = useState(studentDetails.referencePhoto);
  const [newPhotoPreview, setNewPhotoPreview] = useState<string | null>(null);
  const [newPhotoFile, setNewPhotoFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setNewPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (newPhotoPreview) {
      // In a real app, you would upload the `newPhotoFile` to a storage service
      // and get back a URL. For this demo, we'll use the base64 data URI directly.
      updateStudentReferencePhoto(newPhotoPreview);
      setCurrentPhoto(newPhotoPreview);
      setNewPhotoPreview(null);
      setNewPhotoFile(null);
      
      toast({
        title: 'Profile Updated',
        description: 'Your new reference photo has been saved successfully.',
        className: "bg-green-100 dark:bg-green-900",
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Camera className="w-5 h-5"/> Attendance Reference Photo
        </CardTitle>
        <CardDescription>
          This photo will be used to verify your identity when you mark your attendance.
          Make sure your face is clear and well-lit.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-40 h-40 rounded-lg overflow-hidden border-2 border-dashed flex items-center justify-center bg-secondary">
                {newPhotoPreview ? (
                    <Image src={newPhotoPreview} alt="New profile preview" width={160} height={160} className="object-cover w-full h-full" />
                ) : (
                    <Image src={currentPhoto} alt="Current profile" width={160} height={160} className="object-cover w-full h-full" data-ai-hint="person face" />
                )}
            </div>
            <div className="flex-1 space-y-2">
                <Label htmlFor="photo-upload">Upload a new photo</Label>
                 <div className="flex gap-2">
                    <Input id="photo-upload" type="file" accept="image/png, image/jpeg" onChange={handleFileChange} />
                    <Button variant="outline" className="shrink-0" onClick={() => document.getElementById('photo-upload')?.click()}>
                        <Upload className="w-4 h-4" />
                    </Button>
                 </div>
                <p className="text-xs text-muted-foreground">
                    Please upload a clear, forward-facing photo. (JPG or PNG)
                </p>
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button onClick={handleSave} disabled={!newPhotoFile}>
            <Save className="mr-2 h-4 w-4" />
            Save Photo
        </Button>
      </CardFooter>
    </Card>
  );
}
