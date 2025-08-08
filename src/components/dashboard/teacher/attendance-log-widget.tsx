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
import { ClipboardCheck, CheckCircle, XCircle } from "lucide-react";

const mockAttendanceLog = [
    { id: 'att1', student: 'Alex Johnson', time: '09:01 AM', date: '2024-05-21', status: 'Verified', location: 'Classroom A' },
    { id: 'att2', student: 'Maria Garcia', time: '09:03 AM', date: '2024-05-21', status: 'Verified', location: 'Classroom A' },
    { id: 'att3', student: 'Sam Wilson', time: '09:05 AM', date: '2024-05-21', status: 'Failed', location: 'Library' },
    { id: 'att4', student: 'John Doe', time: 'Not Marked', date: '2024-05-21', status: 'Absent', location: '-' },
];

export function AttendanceLogWidget() {
  return (
    <Card id="attendance-log">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <ClipboardCheck className="w-6 h-6" /> Attendance Log
        </CardTitle>
        <CardDescription>Real-time attendance records for your class.</CardDescription>
      </CardHeader>
      <CardContent>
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
