
import { StudentInfoWidget } from "@/components/dashboard/student/student-info-widget";
import { CampusMapWidget } from "@/components/dashboard/campus-map-widget";
import { VideoMeetingsWidget } from "@/components/dashboard/video-meetings-widget";
import { AppointmentsWidget } from "@/components/dashboard/appointments-widget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Student Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Alex!</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <StudentInfoWidget />
           <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Bot className="w-5 h-5" /> AI Department Assistant</CardTitle>
                    <CardDescription>
                       Ask questions about your courses, assignments, and get help from our AI assistant.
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
        </div>
        <div className="lg:col-span-1 space-y-6">
          <AppointmentsWidget role="student" />
          <VideoMeetingsWidget role="student" />
          <CampusMapWidget />
        </div>
      </div>
    </div>
  );
}
