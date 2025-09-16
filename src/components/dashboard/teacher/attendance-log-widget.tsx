
"use client";

import { useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ClipboardCheck, CheckCircle, XCircle, UserCheck, UserX, BookOpen } from "lucide-react";

// Expanded mock data to represent multiple classes
const mockFullAttendanceLog = {
  'CS101': [
    { id: 'att1', student: 'Alex Johnson', time: '09:01 AM', date: '2024-05-21', status: 'Verified' },
    { id: 'att2', student: 'Maria Garcia', time: '09:03 AM', date: '2024-05-21', status: 'Verified' },
  ],
  'PHY203': [
    { id: 'att3', student: 'Sam Wilson', time: '09:05 AM', date: '2024-05-21', status: 'Failed' },
    { id: 'att4', student: 'John Doe', time: 'Not Marked', date: '2024-05-21', status: 'Absent' },
  ],
  'LIT310': [
     { id: 'att5', student: 'Alex Johnson', time: '11:02 AM', date: '2024-05-22', status: 'Verified' },
     { id: 'att6', student: 'John Doe', time: 'Not Marked', date: '2024-05-22', status: 'Absent' },
  ]
};

// Mock classes assigned to the current teacher
const teacherClasses = ['CS101', 'PHY203'];


export function AttendanceLogWidget() {
  const [selectedClass, setSelectedClass] = useState(teacherClasses[0]);

  const attendanceLog = mockFullAttendanceLog[selectedClass as keyof typeof mockFullAttendanceLog] || [];
  const presentCount = attendanceLog.filter(log => log.status === 'Verified').length;
  const absentCount = attendanceLog.filter(log => log.status === 'Absent' || log.status === 'Failed').length;

  return (
    <Card id="attendance-log">
      <CardHeader>
        <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary p-2 rounded-full">
                    <ClipboardCheck className="w-6 h-6" />
                </div>
                <div className="flex-1">
                    <CardTitle className="font-headline text-xl">Attendance Log</CardTitle>
                    <CardDescription>Real-time attendance records for your classes.</CardDescription>
                </div>
            </div>
             <div className="w-full sm:w-auto">
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                        <div className="flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-muted-foreground" />
                            <SelectValue placeholder="Select a class" />
                        </div>
                    </SelectTrigger>
                    <SelectContent>
                        {teacherClasses.map(className => (
                            <SelectItem key={className} value={className}>{className}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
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
            {attendanceLog.length > 0 ? (
                attendanceLog.map((log) => (
                <TableRow key={log.id}>
                    <TableCell className="font-medium">{log.student}</TableCell>
                    <TableCell>{log.time}</TableCell>
                    <TableCell>
                    {log.status === 'Verified' && <Badge><CheckCircle className="w-3 h-3 mr-1" />Verified</Badge>}
                    {log.status === 'Failed' && <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" />Failed</Badge>}
                    {log.status === 'Absent' && <Badge variant="secondary">Absent</Badge>}
                    </TableCell>
                </TableRow>
                ))
            ) : (
                <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground">
                        No attendance records for this class yet.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
