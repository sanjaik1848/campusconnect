import { StaffFinderWidget } from "@/components/dashboard/staff-finder-widget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";
import { ClassManagementWidget } from "@/components/dashboard/admin/class-management-widget";
import { SemesterCalendarWidget } from "@/components/dashboard/admin/semester-calendar-widget";
import { NotificationsWidget } from "@/components/dashboard/notifications-widget";
import { CircularWidget } from "@/components/dashboard/admin/circular-widget";
import { AttendanceOverviewWidget } from "@/components/dashboard/admin/attendance-overview-widget";
import { TimetableGeneratorWidget } from "@/components/dashboard/admin/timetable-generator-widget";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
        <p className="text-muted-foreground">System-wide overview and management.</p>
      </div>
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <TimetableGeneratorWidget />
          <CircularWidget />
          <NotificationsWidget role="admin" />
        </div>
        <div className="xl:col-span-1 space-y-6">
           <ClassManagementWidget />
           <StaffFinderWidget />
        </div>
      </div>
      <SemesterCalendarWidget role="admin" />
       <AttendanceOverviewWidget />
    </div>
  );
}
