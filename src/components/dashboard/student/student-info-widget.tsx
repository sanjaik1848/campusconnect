
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { studentDetails, attendanceSummary } from "@/lib/data";
import { GraduationCap, Percent, CalendarCheck, CalendarX } from "lucide-react";

export function StudentInfoWidget() {
  return (
    <Card id="student-info" className="w-full">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <GraduationCap className="w-6 h-6" /> Student Information
        </CardTitle>
        <CardDescription>
          Your academic profile and semester progress.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1: Student Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Alex Johnson</h3>
            <div>
              <p className="text-sm text-muted-foreground">Department</p>
              <p>{studentDetails.department}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Class</p>
              <p>{studentDetails.class}</p>
            </div>
             <div>
              <p className="text-sm text-muted-foreground">Current Semester</p>
              <p>{studentDetails.semester}</p>
            </div>
          </div>

          {/* Column 2 & 3: Attendance Summary */}
          <div className="md:col-span-2 space-y-4">
             <h3 className="font-semibold text-lg">Semester Attendance</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <p className="text-sm font-medium flex items-center gap-1.5"><Percent className="w-4 h-4" />Overall Percentage</p>
                  <p className="font-bold text-lg">{attendanceSummary.percentage}%</p>
                </div>
                <Progress value={attendanceSummary.percentage} className="h-2" />
                 <p className="text-xs text-muted-foreground text-right">
                    {attendanceSummary.percentage >= 75 ? "You are on track." : "Attendance is low. Please improve."}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                 <div className="p-4 bg-secondary rounded-lg flex items-center gap-4">
                    <CalendarCheck className="w-8 h-8 text-primary" />
                    <div>
                        <p className="text-2xl font-bold">{attendanceSummary.presentDays}</p>
                        <p className="text-sm text-muted-foreground">Days Present</p>
                    </div>
                 </div>
                 <div className="p-4 bg-secondary rounded-lg flex items-center gap-4">
                    <CalendarCheck className="w-8 h-8 text-muted-foreground" />
                     <div>
                        <p className="text-2xl font-bold">{attendanceSummary.workingDays}</p>
                        <p className="text-sm text-muted-foreground">Working Days</p>
                    </div>
                 </div>
              </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
