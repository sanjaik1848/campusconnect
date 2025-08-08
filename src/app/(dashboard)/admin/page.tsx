import { StaffFinderWidget } from "@/components/dashboard/staff-finder-widget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, UserCog, CheckCircle, XCircle } from "lucide-react";
import { ClassManagementWidget } from "@/components/dashboard/admin/class-management-widget";
import { SemesterCalendarWidget } from "@/components/dashboard/admin/semester-calendar-widget";
import { NotificationsWidget } from "@/components/dashboard/notifications-widget";
import { CircularWidget } from "@/components/dashboard/admin/circular-widget";

const mockFullAttendanceLog = [
    { id: 'att1', student: 'Alex Johnson', class: 'CS101', time: '09:01 AM', status: 'Verified' },
    { id: 'att2', student: 'Maria Garcia', class: 'PHY203', time: '09:03 AM', status: 'Verified' },
    { id: 'att3', student: 'Sam Wilson', class: 'CS101', time: '09:05 AM', status: 'Failed' },
    { id: 'att4', student: 'John Doe', class: 'LIT310', time: 'Not Marked', status: 'Absent' },
    { id: 'att5', student: 'Jane Smith', class: 'PHY203', time: '09:00 AM', status: 'Verified' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
        <p className="text-muted-foreground">System-wide overview and management.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StaffFinderWidget />
        <ClassManagementWidget />
      </div>

      <CircularWidget />
      <NotificationsWidget role="admin" />
      <SemesterCalendarWidget role="admin" />

       <Card id="attendance">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2"><ShieldCheck className="w-6 h-6" /> Full Attendance Log</CardTitle>
          <CardDescription>Live attendance feed from all classes.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockFullAttendanceLog.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">{log.student}</TableCell>
                    <TableCell>{log.class}</TableCell>
                    <TableCell>{log.time}</TableCell>
                    <TableCell>
                      {log.status === 'Verified' && <Badge><CheckCircle className="w-3 h-3 mr-1" />Verified</Badge>}
                      {log.status === 'Failed' && <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" />Failed</Badge>}
                      {log.status === 'Absent' && <Badge variant="secondary">Absent</Badge>}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
        </CardContent>
      </Card>

    </div>
  );
}
