
import { AttendanceWidget } from "@/components/dashboard/attendance-widget";
import { CampusMapWidget } from "@/components/dashboard/campus-map-widget";
import { StaffFinderWidget } from "@/components/dashboard/staff-finder-widget";
import { AppointmentsWidget } from "@/components/dashboard/appointments-widget";
import { StudentInfoWidget } from "@/components/dashboard/student/student-info-widget";
import { VideoMeetingsWidget } from "@/components/dashboard/video-meetings-widget";
import { DepartmentHubWidget } from "@/components/dashboard/department-hub-widget";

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
          <StaffFinderWidget />
          <VideoMeetingsWidget role="student" />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <AttendanceWidget />
          <CampusMapWidget />
        </div>
      </div>
      
      <DepartmentHubWidget role="student" />
      <AppointmentsWidget role="student" />
    </div>
  );
}
