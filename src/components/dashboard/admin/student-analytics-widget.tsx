
"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Badge } from "@/components/ui/badge";
import { TrendingDown, ClipboardX, Activity } from "lucide-react";

// Mock data - in a real app, this would come from your database
const lowAttendanceStudents = [
    { id: 's3', name: 'Sam Wilson', attendance: '68%', course: 'CS101' },
    { id: 's4', name: 'John Doe', attendance: '71%', course: 'PHY203' },
];

const missedSubmissions = [
    { id: 's3', name: 'Sam Wilson', assignment: 'Problem Set 2', course: 'CS101' },
    { id: 's4', name: 'John Doe', assignment: 'Lab Report 1', course: 'PHY203' },
];

const analyticsData = [
  { name: 'CS & Eng', attendance: 92, submissions: 85 },
  { name: 'ECE', attendance: 88, submissions: 80 },
  { name: 'Mech', attendance: 85, submissions: 75 },
  { name: 'Civil', attendance: 82, submissions: 70 },
  { name: 'IT', attendance: 95, submissions: 90 },
];


export function StudentAnalyticsWidget() {
  return (
    <Card id="student-analytics">
       <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Activity className="w-6 h-6" /> Student Performance Analytics
          </CardTitle>
          <CardDescription>Identify trends and at-risk students across departments.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
            <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2"><TrendingDown className="w-5 h-5 text-destructive" /> Low Attendance</h3>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Student</TableHead>
                            <TableHead>Course</TableHead>
                            <TableHead className="text-right">Percent</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {lowAttendanceStudents.map(s => (
                            <TableRow key={s.id}>
                                <TableCell>{s.name}</TableCell>
                                <TableCell>{s.course}</TableCell>
                                <TableCell className="text-right"><Badge variant="destructive">{s.attendance}</Badge></TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
             <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2"><ClipboardX className="w-5 h-5 text-destructive" /> Missed Submissions</h3>
                <Table>
                    <TableHeader>
                         <TableRow>
                            <TableHead>Student</TableHead>
                            <TableHead>Assignment</TableHead>
                            <TableHead>Course</TableHead>
                        </TableRow>
                    </TableHeader>
                     <TableBody>
                        {missedSubmissions.map(s => (
                            <TableRow key={s.id}>
                                <TableCell>{s.name}</TableCell>
                                <TableCell>{s.assignment}</TableCell>
                                <TableCell>{s.course}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
        <div>
            <h3 className="font-semibold mb-2">Attendance vs. Submissions by Department</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={analyticsData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                    <Legend />
                    <Bar dataKey="attendance" fill="hsl(var(--primary))" name="Attendance %" />
                    <Bar dataKey="submissions" fill="hsl(var(--accent))" name="Submissions %" />
                </BarChart>
            </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
