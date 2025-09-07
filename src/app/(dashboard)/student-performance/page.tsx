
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
import { students as allStudents, assignments, Student } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Bot, Loader2, ArrowLeft, Search } from "lucide-react";
import { analyzeAttendanceAction } from "@/app/actions";
import { StudentAttendanceReport } from "@/components/dashboard/student/student-attendance-report";
import type { AnalyzeAttendanceOutput } from "@/ai/flows/analyze-attendance-flow";
import { Input } from "@/components/ui/input";

const StudentPerformanceDetails = ({ student, onBack }: { student: Student, onBack: () => void }) => {
  const [report, setReport] = useState<AnalyzeAttendanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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
        <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Search
        </Button>
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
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
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-4">
                    <div className="p-4 bg-secondary rounded-lg text-center">
                        <p className="text-sm text-muted-foreground">Overall Grade</p>
                        <p className="text-4xl font-bold text-primary">{overallPercentage}%</p>
                    </div>
                    <div className="p-4 bg-secondary rounded-lg text-center">
                            <p className="text-sm text-muted-foreground">Overall Attendance</p>
                            <p className="text-4xl font-bold">{student.attendance}%</p>
                    </div>
                    </div>
                    <div className="lg:col-span-2">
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
  )
}

export default function StudentPerformancePage() {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStudents = allStudents.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (selectedStudent) {
    return <StudentPerformanceDetails student={selectedStudent} onBack={() => setSelectedStudent(null)} />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Student Performance</h1>
        <p className="text-muted-foreground">
          Search for a student to view their academic performance and attendance.
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search students by name..."
          className="w-full pl-8"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        {filteredStudents.map((student) => (
          <button
            key={student.id}
            className="w-full text-left p-3 rounded-lg hover:bg-secondary flex items-center gap-4"
            onClick={() => setSelectedStudent(student)}
          >
            <Avatar className="w-10 h-10">
              <AvatarImage src={student.avatar} data-ai-hint="person portrait" />
              <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{student.name}</p>
              <p className="text-sm text-muted-foreground">ID: {student.id}</p>
            </div>
          </button>
        ))}
        {filteredStudents.length === 0 && (
            <p className="text-center text-muted-foreground py-4">No students found.</p>
        )}
      </div>
    </div>
  );
}
