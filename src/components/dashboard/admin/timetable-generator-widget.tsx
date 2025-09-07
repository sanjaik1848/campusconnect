
"use client";

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CalendarClock, PlusCircle, Trash2, Bot, Loader2 } from "lucide-react";
import { teachers, courses as allCourses, classrooms } from "@/lib/data";
import { generateTimetableAction } from '@/app/actions';
import type { GenerateTimetableOutput } from '@/ai/schemas';

type CourseInput = {
  id: number;
  courseCode: string;
  teacherId: string;
  hours: number;
};

export function TimetableGeneratorWidget() {
  const [courseInputs, setCourseInputs] = useState<CourseInput[]>([
    { id: 1, courseCode: '', teacherId: '', hours: 3 },
  ]);
  const [timetable, setTimetable] = useState<GenerateTimetableOutput['timetable'] | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddCourse = () => {
    setCourseInputs([
      ...courseInputs,
      { id: Date.now(), courseCode: '', teacherId: '', hours: 3 },
    ]);
  };

  const handleRemoveCourse = (id: number) => {
    setCourseInputs(courseInputs.filter((c) => c.id !== id));
  };

  const handleCourseChange = (id: number, field: keyof CourseInput, value: string | number) => {
    setCourseInputs(
      courseInputs.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const handleGenerateTimetable = async () => {
    setIsLoading(true);
    setTimetable(null);
    try {
      const formattedCourses = courseInputs.map(input => {
        const course = allCourses.find(c => c.courseCode === input.courseCode);
        const teacher = teachers.find(t => t.id === input.teacherId);
        return {
          courseName: course?.name || 'Unknown Course',
          courseCode: input.courseCode,
          teacherName: teacher?.name || 'Unknown Teacher',
          hoursPerWeek: Number(input.hours),
        };
      });

      const result = await generateTimetableAction({
        courses: formattedCourses,
        classrooms: classrooms.map(c => c.name),
      });

      setTimetable(result.timetable);
    } catch (error) {
      console.error("Failed to generate timetable:", error);
      // You could show a toast notification here
    } finally {
      setIsLoading(false);
    }
  };

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const periods = [1, 2, 3, 4, 5];

  return (
    <Card id="timetable-generator">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Bot className="w-6 h-6" /> AI Timetable Generator
        </CardTitle>
        <CardDescription>
          Define courses, assign teachers, and set weekly hours to automatically generate a schedule.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 mb-6">
          <h3 className="font-semibold">Course & Teacher Assignments</h3>
          {courseInputs.map((input, index) => (
            <div key={input.id} className="flex flex-col md:flex-row gap-2 items-end p-3 bg-secondary/50 rounded-lg">
              <div className="flex-1 w-full space-y-1">
                <Label htmlFor={`course-${input.id}`}>Course</Label>
                <Select
                  value={input.courseCode}
                  onValueChange={(value) => handleCourseChange(input.id, 'courseCode', value)}
                >
                  <SelectTrigger id={`course-${input.id}`}>
                    <SelectValue placeholder="Select a course" />
                  </SelectTrigger>
                  <SelectContent>
                    {allCourses.map((c) => (
                      <SelectItem key={c.id} value={c.courseCode}>{c.name} ({c.courseCode})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1 w-full space-y-1">
                <Label htmlFor={`teacher-${input.id}`}>Teacher</Label>
                <Select
                  value={input.teacherId}
                  onValueChange={(value) => handleCourseChange(input.id, 'teacherId', value)}
                >
                  <SelectTrigger id={`teacher-${input.id}`}>
                    <SelectValue placeholder="Select a teacher" />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map((t) => (
                      <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="w-full md:w-32 space-y-1">
                <Label htmlFor={`hours-${input.id}`}>Hours/Week</Label>
                <Input
                  id={`hours-${input.id}`}
                  type="number"
                  value={input.hours || ''}
                  onChange={(e) => handleCourseChange(input.id, 'hours', parseInt(e.target.value) || 0)}
                  min="1"
                  max="10"
                />
              </div>
              <Button
                variant="destructive"
                size="icon"
                onClick={() => handleRemoveCourse(input.id)}
                disabled={courseInputs.length === 1}
              >
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Remove Course</span>
              </Button>
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={handleAddCourse}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Another Course
          </Button>
        </div>

        <Button onClick={handleGenerateTimetable} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <CalendarClock className="mr-2 h-4 w-4" />
          )}
          Generate Timetable
        </Button>

        {isLoading && (
            <div className="mt-6 text-center text-muted-foreground">
                <p>The AI is working its magic... Please wait a moment.</p>
            </div>
        )}

        {timetable && (
          <div className="mt-6">
            <h3 className="font-semibold text-lg mb-4">Generated Timetable</h3>
            <div className="border rounded-lg overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-bold">Period</TableHead>
                    {days.map(day => (
                      <TableHead key={day} className="font-bold">{day}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {periods.map(period => (
                    <TableRow key={period}>
                      <TableCell className="font-bold">
                        <div>Period {period}</div>
                        <div className="text-xs text-muted-foreground">
                          {timetable[0]?.schedule.find(s => s.period === period)?.startTime}
                        </div>
                      </TableCell>
                      {days.map(day => {
                        const entry = timetable
                          .find(d => d.day === day)
                          ?.schedule.find(s => s.period === period);
                        return (
                          <TableCell key={`${day}-${period}`} className="min-w-[200px]">
                            {entry ? (
                              <div>
                                <div className="font-semibold">{entry.courseName}</div>
                                <div className="text-sm text-muted-foreground">{entry.teacherName}</div>
                                <div className="text-xs text-muted-foreground">{entry.classroom}</div>
                              </div>
                            ) : (
                              <span className="text-muted-foreground">-</span>
                            )}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
