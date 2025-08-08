import { AttendanceWidget } from "@/components/dashboard/attendance-widget";
import { StaffFinderWidget } from "@/components/dashboard/staff-finder-widget";
import { LearningMaterialsWidget } from "@/components/dashboard/learning-materials-widget";
import { AppointmentsWidget } from "@/components/dashboard/appointments-widget";
import { VideoMeetingsWidget } from "@/components/dashboard/video-meetings-widget";
import { CampusMapWidget } from "@/components/dashboard/campus-map-widget";
import { StudentInfoWidget } from "@/components/dashboard/student/student-info-widget";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Student Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Alex!</p>
      </div>
      
      <StudentInfoWidget />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <StaffFinderWidget />
          <CampusMapWidget />
          <LearningMaterialsWidget role="student" />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <AttendanceWidget />
          <VideoMeetingsWidget role="student" />
        </div>
      </div>
      <AppointmentsWidget role="student" />
    </div>
  );
}
