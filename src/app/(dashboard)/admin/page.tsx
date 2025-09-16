
import { AttendanceOverviewWidget } from "@/components/dashboard/admin/attendance-overview-widget";
import { CircularWidget } from "@/components/dashboard/admin/circular-widget";
import { StudentAnalyticsWidget } from "@/components/dashboard/admin/student-analytics-widget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Megaphone, Calendar, ClipboardList } from "lucide-react";


export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
        <p className="text-muted-foreground">System-wide overview and management.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AttendanceOverviewWidget />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <CircularWidget />
        </div>
      </div>
      
       <StudentAnalyticsWidget />

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
            <CardHeader>
            <CardTitle className="flex items-center gap-2"><Megaphone className="w-5 h-5"/> Manage Events</CardTitle>
            <CardDescription>
                Create and manage all campus-wide events.
            </CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <Link href="/events">
                        Go to Events <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
            <CardTitle className="flex items-center gap-2"><ClipboardList className="w-5 h-5"/> Manage Classes</CardTitle>
            <CardDescription>
                Manage courses, classrooms, and campus zones.
            </CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <Link href="/class-management">
                        Go to Classes <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
            <CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5"/> Manage Timetable</CardTitle>
            <CardDescription>
                Use the AI generator to create schedules.
            </CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <Link href="/timetable">
                        Go to Timetable <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
       </div>

    </div>
  );
}
