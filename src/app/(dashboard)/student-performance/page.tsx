
"use client"

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { students, assignments } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Bot, Loader2 } from "lucide-react";
import { analyzeAttendanceAction } from "@/app/actions";
import { StudentAttendanceReport } from "@/components/dashboard/student/student-attendance-report";
import type { AnalyzeAttendanceOutput } from "@/ai/flows/analyze-attendance-flow";

export default function StudentPerformancePage() {
  const [report, setReport] = useState<AnalyzeAttendanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const student = students[0]; // For demonstration, we'll use the first student
  if (!student) return null;

  const handleGenerateReport = async () => {
    setIsLoading(true);
    setReport(null);
    try {
      const result = await analyzeAttendanceAction(student.id);
      setReport(result);
    } catch (error) {
      console.error("Failed to generate attendance report:", error);
      // You could show a toast notification here
    } finally {
      setIsLoading(false);
    }
  };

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
    <div className="space-y-6">
      <div className="flex items-center gap-4">
          <Avatar className="w-20 h-20">
            <AvatarImage src={student.avatar} data-ai-hint="person portrait" />
            <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-bold font-headline">
              {student.name}
            </h1>
            <p className="text-muted-foreground">
              An overview of this student's academic performance and attendance.
            </p>
          </div>
        </div>
      <Card>
        <CardHeader>
            <CardTitle>Assignment Performance</CardTitle>
        </CardHeader>
        <CardContent>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 space-y-4">
                   <div className="p-4 bg-secondary rounded-lg text-center">
                      <p className="text-sm text-muted-foreground">Overall Grade</p>
                      <p className="text-4xl font-bold text-primary">{overallPercentage}%</p>
                   </div>
                   <div className="p-4 bg-secondary rounded-lg text-center">
                        <p className="text-sm text-muted-foreground">Overall Attendance</p>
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
        </CardContent>
      </Card>

      <Card>
         <CardHeader>
            <CardTitle>AI Attendance Analytics</CardTitle>
            <CardDescription>Generate a detailed report on the student's attendance patterns, risks, and trends.</CardDescription>
        </CardHeader>
         <CardContent>
             <Button onClick={handleGenerateReport} disabled={isLoading}>
                {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Bot className="mr-2 h-4 w-4" />
                )}
                Generate AI Attendance Report
             </Button>

            {isLoading && (
                <div className="mt-6 text-center text-muted-foreground">
                    <p>The AI is analyzing the attendance data... Please wait a moment.</p>
                </div>
            )}
            
            {report && (
                <div className="mt-6">
                    <StudentAttendanceReport report={report} />
                </div>
            )}

         </CardContent>
      </Card>
    </div>
  );
}
