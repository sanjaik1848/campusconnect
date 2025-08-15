
import { AttendanceWidget } from "@/components/dashboard/attendance-widget";
import { DepartmentHubWidget } from "@/components/dashboard/department-hub-widget";
import { StudentInfoWidget } from "@/components/dashboard/student/student-info-widget";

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
          <DepartmentHubWidget role="student" />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <AttendanceWidget />
        </div>
      </div>
    </div>
  );
}
