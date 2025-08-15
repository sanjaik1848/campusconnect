
import { StaffFinderWidget } from "@/components/dashboard/staff-finder-widget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";
import { ClassManagementWidget } from "@/components/dashboard/admin/class-management-widget";
import { SemesterCalendarWidget } from "@/components/dashboard/admin/semester-calendar-widget";
import { NotificationsWidget } from "@/components/dashboard/notifications-widget";
import { CircularWidget } from "@/components/dashboard/admin/circular-widget";
import { AttendanceOverviewWidget } from "@/components/dashboard/admin/attendance-overview-widget";
import { TimetableGeneratorWidget } from "@/components/dashboard/admin/timetable-generator-widget";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
        <p className="text-muted-foreground">System-wide overview and management.</p>
      </div>

      <AttendanceOverviewWidget />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Users className="w-6 h-6" /> Staff Directory
                </CardTitle>
                <CardDescription>
                    View, find, and manage all faculty and staff members.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <Link href="/staff">
                        Go to Staff Page <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
          </Card>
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
      <NotificationsWidget role="admin" />
      <TimetableGeneratorWidget />
    </div>
  );
}
