import { StatusUpdateWidget } from "@/components/dashboard/teacher/status-update-widget";
import { AttendanceLogWidget } from "@/components/dashboard/teacher/attendance-log-widget";
import { LearningMaterialsWidget } from "@/components/dashboard/learning-materials-widget";
import { AppointmentsWidget } from "@/components/dashboard/appointments-widget";
import { VideoMeetingsWidget } from "@/components/dashboard/video-meetings-widget";
import { SemesterCalendarWidget } from "@/components/dashboard/admin/semester-calendar-widget";
import { NotificationsWidget } from "@/components/dashboard/notifications-widget";
import { DepartmentHubWidget } from "@/components/dashboard/department-hub-widget";

export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
       <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Teacher Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Professor Carter!</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
           <DepartmentHubWidget role="teacher" />
          <AttendanceLogWidget />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <StatusUpdateWidget />
          <VideoMeetingsWidget role="teacher" />
        </div>
      </div>
      
      <NotificationsWidget role="teacher" />
      <SemesterCalendarWidget role="teacher" />
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <LearningMaterialsWidget role="teacher" />
        <AppointmentsWidget role="teacher" />
      </div>
    </div>
  );
}
