
"use client"

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { students } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Bot, Loader2, LineChart } from "lucide-react";
import { analyzeAttendanceAction } from "@/app/actions";
import { StudentAttendanceReport } from "@/components/dashboard/student/student-attendance-report";
import type { AnalyzeAttendanceOutput } from "@/ai/flows/analyze-attendance-flow";

export default function StudentAnalyticsPage() {
  const [report, setReport] = useState<AnalyzeAttendanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // For demonstration, we'll use the first student as the logged-in user
  const student = students[0]; 
  if (!student) return null;

  const handleGenerateReport = async () => {
    setIsLoading(true);
    setReport(null);
    try {
      // In a real app, you would not pass an ID here,
      // the action would get the logged-in user's ID from the session.
      const result = await analyzeAttendanceAction(student.id);
      setReport(result);
    } catch (error) {
      console.error("Failed to generate attendance report:", error);
      // You could show a toast notification here
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
       <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
            <LineChart className="w-8 h-8" /> My Performance Analytics
        </h1>
        <p className="text-muted-foreground">An AI-powered analysis of your attendance and academic progress.</p>
      </div>

      <Card>
         <CardHeader>
            <CardTitle>AI Attendance Analytics</CardTitle>
            <CardDescription>Generate a detailed report on your attendance patterns, risks, and get personalized recommendations.</CardDescription>
        </CardHeader>
         <CardContent>
             <Button onClick={handleGenerateReport} disabled={isLoading}>
                {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Bot className="mr-2 h-4 w-4" />
                )}
                Generate My Report
             </Button>

            {isLoading && (
                <div className="mt-6 text-center text-muted-foreground">
                    <p>The AI is analyzing your attendance data... Please wait a moment.</p>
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
