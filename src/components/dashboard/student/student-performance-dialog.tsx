
"use client"

import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  CartesianGrid,
} from "recharts";
import { Student, Assignment } from "@/lib/data";
import { Award, Percent } from "lucide-react";

type StudentPerformanceDialogProps = {
  student: Student;
  assignments: Assignment[];
};

export function StudentPerformanceDialog({
  student,
  assignments,
}: StudentPerformanceDialogProps) {
  if (!student) return null;

  const studentAssignments = assignments.filter(
    (a) => a.grades[student.id] !== undefined
  );

  const chartData = studentAssignments.map((a) => ({
    name: a.title,
    "Score": a.grades[student.id],
    "Total Marks": a.totalMarks,
  }));

  const totalScored = studentAssignments.reduce(
    (acc, a) => acc + (a.grades[student.id] || 0),
    0
  );
  const totalPossible = studentAssignments.reduce(
    (acc, a) => acc + a.totalMarks,
    0
  );
  const overallPercentage =
    totalPossible > 0 ? ((totalScored / totalPossible) * 100).toFixed(1) : "N/A";

  return (
    <DialogContent className="sm:max-w-2xl">
      <DialogHeader>
        <div className="flex items-center gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={student.avatar} data-ai-hint="person portrait" />
            <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <DialogTitle className="text-2xl font-bold font-headline">
              {student.name}
            </DialogTitle>
            <DialogDescription>
              An overview of this student's academic performance.
            </DialogDescription>
          </div>
        </div>
      </DialogHeader>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
        <div className="md:col-span-1 space-y-4">
           <div className="p-4 bg-secondary rounded-lg text-center">
              <p className="text-sm text-muted-foreground">Overall Grade</p>
              <p className="text-4xl font-bold text-primary">{overallPercentage}%</p>
           </div>
           <div className="p-4 bg-secondary rounded-lg text-center">
                <p className="text-sm text-muted-foreground">Attendance</p>
                <p className="text-4xl font-bold">{student.attendance}%</p>
           </div>
        </div>
        <div className="md:col-span-2">
            <h4 className="font-semibold mb-2">Assignment Scores</h4>
            <ResponsiveContainer width="100%" height={250}>
                 <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis />
                    <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                    <Legend />
                    <Bar dataKey="Score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
    </DialogContent>
  );
}
