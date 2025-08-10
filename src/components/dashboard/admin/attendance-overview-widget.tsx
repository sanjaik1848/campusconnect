
"use client"

import * as React from "react"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ShieldCheck, Building, Calendar, Users } from "lucide-react"

const departmentData = [
  { department: "CS & Eng", attendance: 92, students: 450 },
  { department: "ECE", attendance: 88, students: 380 },
  { department: "Mech", attendance: 85, students: 420 },
  { department: "Civil", attendance: 82, students: 400 },
  { department: "IT", attendance: 95, students: 350 },
]

const yearData = [
  { name: "1st Year", value: 450 },
  { name: "2nd Year", value: 380 },
  { name: "3rd Year", value: 420 },
  { name: "4th Year", value: 400 },
]

const classData = [
  { class: "CS101 A", present: 58, total: 60, dept: "CS & Eng" },
  { class: "PHY203 B", present: 55, total: 60, dept: "ECE" },
  { class: "LIT310 A", present: 50, total: 55, dept: "IT" },
  { class: "MECH201", present: 52, total: 60, dept: "Mech" },
]


export function AttendanceOverviewWidget() {
  return (
    <Card id="attendance-overview">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary p-2 rounded-full">
            <ShieldCheck className="w-6 h-6" /> 
          </div>
          <div className="flex-1">
            <CardTitle className="font-headline text-xl">Attendance Overview</CardTitle>
            <CardDescription>
              A high-level view of attendance across the campus.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="departments">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="departments"><Building className="mr-2 h-4 w-4" /> By Department</TabsTrigger>
            <TabsTrigger value="years"><Calendar className="mr-2 h-4 w-4" /> By Year</TabsTrigger>
            <TabsTrigger value="classes"><Users className="mr-2 h-4 w-4" /> By Class</TabsTrigger>
          </TabsList>
          <TabsContent value="departments" className="pt-4">
             <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Department</TableHead>
                    <TableHead>Students Present</TableHead>
                    <TableHead className="text-right">Attendance %</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {departmentData.map((dept) => (
                        <TableRow key={dept.department}>
                            <TableCell className="font-medium">{dept.department}</TableCell>
                            <TableCell>{dept.students}</TableCell>
                            <TableCell className="text-right font-semibold">{dept.attendance}%</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="years" className="pt-4">
             <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Year</TableHead>
                    <TableHead className="text-right">Students Present</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {yearData.map((year) => (
                        <TableRow key={year.name}>
                            <TableCell className="font-medium">{year.name}</TableCell>
                            <TableCell className="text-right">{year.value}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="classes" className="pt-4">
             <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Class</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Present</TableHead>
                    <TableHead>Total Students</TableHead>
                    <TableHead className="text-right">Percentage</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {classData.map((c) => {
                        const percentage = ((c.present / c.total) * 100).toFixed(1);
                        return (
                            <TableRow key={c.class}>
                                <TableCell className="font-medium">{c.class}</TableCell>
                                <TableCell>{c.dept}</TableCell>
                                <TableCell>{c.present}</TableCell>
                                <TableCell>{c.total}</TableCell>
                                <TableCell className="text-right">
                                    <span className={`font-semibold ${parseFloat(percentage) < 85 ? 'text-destructive' : 'text-green-600'}`}>
                                        {percentage}%
                                    </span>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
                </Table>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
