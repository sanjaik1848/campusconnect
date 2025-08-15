
"use client";

import { StaffFinderWidget } from "@/components/dashboard/staff-finder-widget";
import { Users } from "lucide-react";

export default function StaffPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
            <Users className="w-8 h-8" /> Staff Directory
        </h1>
        <p className="text-muted-foreground">Find faculty and check their real-time status and location on campus.</p>
      </div>
      
      <StaffFinderWidget />

    </div>
  );
}
