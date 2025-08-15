
"use client";

import { usePathname } from 'next/navigation';
import { StaffFinderWidget } from "@/components/dashboard/staff-finder-widget";
import { CampusMapWidget } from "@/components/dashboard/campus-map-widget";
import { AppointmentsWidget } from "@/components/dashboard/appointments-widget";
import { Users, ArrowRight } from "lucide-react";
import { AttendanceOverviewWidget } from '@/components/dashboard/admin/attendance-overview-widget';
import { ClassManagementWidget } from '@/components/dashboard/admin/class-management-widget';
import { SemesterCalendarWidget } from '@/components/dashboard/admin/semester-calendar-widget';
import { NotificationsWidget } from '@/components/dashboard/notifications-widget';
import { CircularWidget } from '@/components/dashboard/admin/circular-widget';
import { TimetableGeneratorWidget } from '@/components/dashboard/admin/timetable-generator-widget';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function StaffPage() {
  const pathname = usePathname();
  const role = pathname.split("/")[1] as 'student' | 'teacher' | 'admin';

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
            <Users className="w-8 h-8" /> Staff Directory & Campus Hub
        </h1>
        <p className="text-muted-foreground">Find faculty, check their location, manage appointments, and view campus-wide information.</p>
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

      <AttendanceOverviewWidget />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
           <ClassManagementWidget />
        </div>
        <div className="xl:col-span-1 space-y-6">
           <CircularWidget />
        </div>
      </div>
      
       <Card>
        <CardHeader>
          <CardTitle>Manage Campus Events</CardTitle>
          <CardDescription>
            Create, view, and manage all campus-wide events and announcements.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Button asChild>
                <Link href="/events">
                    Go to Events Page <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </CardContent>
      </Card>

      <SemesterCalendarWidget role="admin" />
      <NotificationsWidget role="teacher" />
      <TimetableGeneratorWidget />

    </div>
  );
}
