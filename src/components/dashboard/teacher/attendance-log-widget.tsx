import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ClipboardCheck, CheckCircle, XCircle, UserCheck, UserX } from "lucide-react";

const mockAttendanceLog = [
    { id: 'att1', student: 'Alex Johnson', time: '09:01 AM', date: '2024-05-21', status: 'Verified', location: 'Classroom A' },
    { id: 'att2', student: 'Maria Garcia', time: '09:03 AM', date: '2024-05-21', status: 'Verified', location: 'Classroom A' },
    { id: 'att3', student: 'Sam Wilson', time: '09:05 AM', date: '2024-05-21', status: 'Failed', location: 'Library' },
    { id: 'att4', student: 'John Doe', time: 'Not Marked', date: '2024-05-21', status: 'Absent', location: '-' },
];

export function AttendanceLogWidget() {
  const presentCount = mockAttendanceLog.filter(log => log.status === 'Verified').length;
  const absentCount = mockAttendanceLog.filter(log => log.status === 'Absent' || log.status === 'Failed').length;

  return (
    <Card id="attendance-log">
      <CardHeader>
        <div className="flex items-center gap-3">
            <div className="bg-primary/10 text-primary p-2 rounded-full">
                <ClipboardCheck className="w-6 h-6" />
            </div>
            <div className="flex-1">
                <CardTitle className="font-headline text-xl">Attendance Log</CardTitle>
                <CardDescription>Real-time attendance records for your class.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 mb-6">
           <div className="p-4 bg-secondary rounded-lg flex items-center gap-4">
              <UserCheck className="w-8 h-8 text-primary" />
              <div>
                  <p className="text-2xl font-bold">{presentCount}</p>
                  <p className="text-sm text-muted-foreground">Present</p>
              </div>
           </div>
           <div className="p-4 bg-secondary rounded-lg flex items-center gap-4">
              <UserX className="w-8 h-8 text-destructive" />
               <div>
                  <p className="text-2xl font-bold">{absentCount}</p>
                  <p className="text-sm text-muted-foreground">Absent / Failed</p>
              </div>
           </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockAttendanceLog.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="font-medium">{log.student}</TableCell>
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
  );
}
