
import { CampusMapWidget } from "@/components/dashboard/campus-map-widget";
import { StatusUpdateWidget } from "@/components/dashboard/teacher/status-update-widget";
import { TeacherAnalyticsWidget } from "@/components/dashboard/teacher/teacher-analytics-widget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, LineChart, Bot } from "lucide-react";
import { AttendanceLogWidget } from "@/components/dashboard/teacher/attendance-log-widget";


export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
       <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Teacher Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Professor Carter!</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Bot className="w-5 h-5" /> AI Department Assistant</CardTitle>
                    <CardDescription>
                        Generate educational content, draft announcements, or get ideas for lesson plans.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild>
                        <Link href="/assistant">
                            Go to AI Assistant <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
           <TeacherAnalyticsWidget />
            <AttendanceLogWidget />
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><LineChart className="w-5 h-5" /> Detailed Performance</CardTitle>
                    <CardDescription>
                        Search for any student to view their full performance metrics and generate AI-powered analytics.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild>
                        <Link href="/student-performance">
                            Go to Performance Page <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1 space-y-6">
          <StatusUpdateWidget />
          <CampusMapWidget />
        </div>
      </div>
    </div>
  );
}
