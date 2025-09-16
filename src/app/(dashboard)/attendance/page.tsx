
"use client";

import { AttendanceWidget } from "@/components/dashboard/attendance-widget";
import { UserCheck } from "lucide-react";

export default function AttendancePage() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
       <div className="w-full max-w-2xl space-y-6">
         <div className="text-center">
            <h1 className="text-3xl font-bold font-headline flex items-center justify-center gap-2">
                <UserCheck className="w-8 h-8" /> Mark Your Attendance
            </h1>
            <p className="text-muted-foreground mt-2">Verify your presence using live camera, location, and IP validation.</p>
        </div>
        <AttendanceWidget />
      </div>
    </div>
  );
}
