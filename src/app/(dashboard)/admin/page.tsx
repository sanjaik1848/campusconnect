
import { StaffFinderWidget } from "@/components/dashboard/staff-finder-widget";
import { AttendanceOverviewWidget } from "@/components/dashboard/admin/attendance-overview-widget";
import { CircularWidget } from "@/components/dashboard/admin/circular-widget";
import { StudentAnalyticsWidget } from "@/components/dashboard/admin/student-analytics-widget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";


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

    </div>
  );
}
