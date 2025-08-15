
"use client";

import { usePathname } from 'next/navigation';
import { StaffFinderWidget } from "@/components/dashboard/staff-finder-widget";
import { CampusMapWidget } from "@/components/dashboard/campus-map-widget";
import { AppointmentsWidget } from "@/components/dashboard/appointments-widget";
import { Users } from "lucide-react";

export default function StaffPage() {
  const pathname = usePathname();
  const role = pathname.split("/")[1] as 'student' | 'teacher' | 'admin';

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
            <Users className="w-8 h-8" /> Staff Directory
        </h1>
        <p className="text-muted-foreground">Find faculty, check their location, and manage appointments.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <StaffFinderWidget />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <CampusMapWidget />
          {role !== 'admin' && <AppointmentsWidget role={role} />}
        </div>
      </div>
    </div>
  );
}
