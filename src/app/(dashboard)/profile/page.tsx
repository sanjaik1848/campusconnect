
"use client";

import { ProfileWidget } from "@/components/dashboard/profile-widget";
import { User } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
            <User className="w-8 h-8" /> My Profile
        </h1>
        <p className="text-muted-foreground">Manage your personal information and attendance photo.</p>
      </div>
      
      <div className="flex justify-center">
        <div className="w-full max-w-2xl">
            <ProfileWidget />
        </div>
      </div>

    </div>
  );
}
