import { AttendanceWidget } from "@/components/dashboard/attendance-widget";
import { StaffFinderWidget } from "@/components/dashboard/staff-finder-widget";
import { LearningMaterialsWidget } from "@/components/dashboard/learning-materials-widget";
import { AppointmentsWidget } from "@/components/dashboard/appointments-widget";
import { VideoMeetingsWidget } from "@/components/dashboard/video-meetings-widget";
import { CampusMapWidget } from "@/components/dashboard/campus-map-widget";
import { StudentInfoWidget } from "@/components/dashboard/student/student-info-widget";
import { SemesterCalendarWidget } from "@/components/dashboard/admin/semester-calendar-widget";
import { DepartmentHubWidget } from "@/components/dashboard/department-hub-widget";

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
          <DepartmentHubWidget role="student" />
          <StaffFinderWidget />
          <CampusMapWidget />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <AttendanceWidget />
          <VideoMeetingsWidget role="student" />
        </div>
      </div>
       <SemesterCalendarWidget role="student" />
      <AppointmentsWidget role="student" />
      <LearningMaterialsWidget role="student" />
    </div>
  );
}
