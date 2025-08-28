
"use client"

import type { AnalyzeAttendanceOutput } from "@/ai/flows/analyze-attendance-flow";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, TrendingRight, AlertTriangle, ShieldCheck, CheckCircle, Lightbulb } from "lucide-react";

type StudentAttendanceReportProps = {
  report: AnalyzeAttendanceOutput;
};

const riskConfig = {
  Low: {
    color: "bg-green-500",
    icon: ShieldCheck,
    text: "Low Risk",
  },
  Medium: {
    color: "bg-yellow-500",
    icon: AlertTriangle,
    text: "Medium Risk",
  },
  High: {
    color: "bg-red-500",
    icon: AlertTriangle,
    text: "High Risk",
  },
};

const trendConfig = {
    improving: {
        icon: TrendingUp,
        text: "Improving"
    },
    declining: {
        icon: TrendingDown,
        text: "Declining"
    },
    stable: {
        icon: TrendingRight,
        text: "Stable"
    }
}


export function StudentAttendanceReport({ report }: StudentAttendanceReportProps) {
  const risk = riskConfig[report.riskAnalysis.level];
  const trend = trendConfig[report.trendsAndComparisons.trend];
  
  return (
    <div className="space-y-6">
        <h2 className="text-2xl font-bold font-headline">{report.title}</h2>
        
        {/* Section 1: Overall Stats */}
        <Card>
            <CardHeader>
                <CardTitle>Overall Stats</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                     <div className="flex justify-between items-baseline">
                        <p className="text-sm font-medium">Current Attendance</p>
                        <p className="font-bold text-2xl text-primary">{report.overallStats.currentPercentage}%</p>
                    </div>
                    <Progress value={report.overallStats.currentPercentage} className="h-2 mt-1" />
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                        <p className="text-2xl font-bold">{report.overallStats.totalPresent}</p>
                        <p className="text-sm text-muted-foreground">Present</p>
                    </div>
                     <div>
                        <p className="text-2xl font-bold">{report.overallStats.totalAbsent}</p>
                        <p className="text-sm text-muted-foreground">Absent</p>
                    </div>
                     <div>
                        <p className="text-2xl font-bold">{report.overallStats.totalLate}</p>
                        <p className="text-sm text-muted-foreground">Late</p>
                    </div>
                </div>
            </CardContent>
        </Card>
        
        {/* Section 2: Subject-Wise Stats */}
        <Card>
             <CardHeader>
                <CardTitle>Subject-Wise Breakdown</CardTitle>
            </CardHeader>
             <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Subject</TableHead>
                            <TableHead className="text-right">Attendance %</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {report.subjectWiseStats.map((stat) => (
                            <TableRow key={stat.subject}>
                                <TableCell className="font-medium">{stat.subject}</TableCell>
                                <TableCell className="text-right font-semibold">{stat.percentage}%</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Section 3: Trends & Comparisons */}
            <Card>
                 <CardHeader>
                    <CardTitle>Trends & Comparisons</CardTitle>
                </CardHeader>
                 <CardContent className="space-y-4">
                     <div className="flex items-center gap-2">
                        <trend.icon className="w-5 h-5" />
                        <p><strong>Trend:</strong> {trend.text} - <em>{report.trendsAndComparisons.trendDescription}</em></p>
                     </div>
                     <p>{report.trendsAndComparisons.comparisonWithAverage}</p>
                </CardContent>
            </Card>

            {/* Section 4: Risk Analysis */}
            <Card>
                <CardHeader>
                    <CardTitle>Risk Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                     <div className="flex items-center gap-2">
                        <risk.icon className={`w-5 h-5 text-white p-0.5 rounded-full ${risk.color}`} />
                        <p><strong>Risk Level:</strong> {risk.text}</p>
                     </div>
                    <p className="text-sm text-muted-foreground">{report.riskAnalysis.prediction}</p>
                </CardContent>
            </Card>
        </div>

        {/* Section 5: Recommendations */}
        <Card>
            <CardHeader>
                 <CardTitle className="flex items-center gap-2"><Lightbulb className="w-5 h-5 text-yellow-400" /> Recommendations</CardTitle>
            </CardHeader>
             <CardContent>
                <ul className="space-y-2 list-disc list-inside">
                    {report.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                            <span>{rec}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    </div>
  );
}
