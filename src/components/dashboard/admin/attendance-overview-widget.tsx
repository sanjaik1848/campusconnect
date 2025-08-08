
"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Pie, PieChart, Cell } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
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
  { department: "CS & Eng", attendance: 92, fill: "hsl(var(--chart-1))" },
  { department: "ECE", attendance: 88, fill: "hsl(var(--chart-2))" },
  { department: "Mech", attendance: 85, fill: "hsl(var(--chart-3))" },
  { department: "Civil", attendance: 82, fill: "hsl(var(--chart-4))" },
  { department: "IT", attendance: 95, fill: "hsl(var(--chart-5))" },
]

const yearData = [
  { name: "1st Year", value: 450, fill: "hsl(var(--chart-1))" },
  { name: "2nd Year", value: 380, fill: "hsl(var(--chart-2))" },
  { name: "3rd Year", value: 420, fill: "hsl(var(--chart-3))" },
  { name: "4th Year", value: 400, fill: "hsl(var(--chart-4))" },
]

const classData = [
  { class: "CS101 A", present: 58, total: 60, dept: "CS & Eng" },
  { class: "PHY203 B", present: 55, total: 60, dept: "ECE" },
  { class: "LIT310 A", present: 50, total: 55, dept: "IT" },
  { class: "MECH201", present: 52, total: 60, dept: "Mech" },
]

const chartConfig = {
  attendance: {
    label: "Attendance %",
  },
  students: {
    label: "Students",
  },
}

export function AttendanceOverviewWidget() {
  return (
    <Card id="attendance-overview">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <ShieldCheck className="w-6 h-6" /> Attendance Overview
        </CardTitle>
        <CardDescription>
          A high-level view of attendance across the campus.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="departments">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="departments"><Building className="mr-2 h-4 w-4" /> By Department</TabsTrigger>
            <TabsTrigger value="years"><Calendar className="mr-2 h-4 w-4" /> By Year</TabsTrigger>
            <TabsTrigger value="classes"><Users className="mr-2 h-4 w-4" /> By Class</TabsTrigger>
          </TabsList>
          <TabsContent value="departments" className="pt-4">
             <ChartContainer config={chartConfig} className="min-h-[150px] w-full">
                <BarChart data={departmentData} accessibilityLayer>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="department"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                  />
                  <YAxis tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="attendance" radius={8} />
                </BarChart>
              </ChartContainer>
          </TabsContent>
          <TabsContent value="years" className="pt-4">
             <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie data={yearData} dataKey="value" nameKey="name" innerRadius={60}>
                    {yearData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                </Pie>
                 <ChartLegend
                    content={<ChartLegendContent nameKey="name" className="text-black" />}
                    className="-translate-y-[2rem] flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
                />
              </PieChart>
            </ChartContainer>
          </TabsContent>
          <TabsContent value="classes" className="pt-4">
             <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Class</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Present</TableHead>
                    <TableHead>Total Students</TableHead>
                    <TableHead>Percentage</TableHead>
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
                                <TableCell>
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
