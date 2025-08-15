
import { DepartmentHubWidget } from "@/components/dashboard/department-hub-widget";
import { CampusMapWidget } from "@/components/dashboard/campus-map-widget";
import { StaffFinderWidget } from "@/components/dashboard/staff-finder-widget";


export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
       <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Teacher Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Professor Carter!</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
           <StaffFinderWidget />
           <DepartmentHubWidget role="teacher" />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <CampusMapWidget />
        </div>
      </div>
    </div>
  );
}
