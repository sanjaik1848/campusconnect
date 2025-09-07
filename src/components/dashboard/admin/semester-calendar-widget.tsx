
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { CalendarDays, Brush } from "lucide-react";
import type { DayClickEventHandler, DateRange } from "react-day-picker";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { eachDayOfInterval, isSameDay, startOfDay } from "date-fns";

type SemesterCalendarWidgetProps = {
    role: 'admin' | 'student' | 'teacher';
}

type EditMode = 'holiday' | 'exam' | 'working';

// Static initial dates for demonstration
const initialExamDays: Date[] = [
    ...[3, 4, 5, 6, 7].map(day => new Date(2024, 5, day)), // June 3-7, 2024
];
const initialHolidays: Date[] = [
    new Date(2024, 5, 10), // June 10, 2024
];

export function SemesterCalendarWidget({ role }: SemesterCalendarWidgetProps) {
  const [holidays, setHolidays] = useState<Date[]>(initialHolidays);
  const [examDays, setExamDays] = useState<Date[]>(initialExamDays);
  const [editMode, setEditMode] = useState<EditMode>('holiday');
  const [range, setRange] = useState<DateRange | undefined>();

  const handleDayClick: DayClickEventHandler = (day, modifiers) => {
    if (role !== 'admin' || modifiers.disabled) return;

    // Do not process single clicks if a range is being selected
    if (range && range.from && !range.to) {
        return;
    }

    const dayStart = startOfDay(day);

    let newHolidays = [...holidays];
    let newExamDays = [...examDays];

    // Remove from both lists first to handle toggling off or changing type.
    newHolidays = newHolidays.filter(d => !isSameDay(d, dayStart));
    newExamDays = newExamDays.filter(d => !isSameDay(d, dayStart));

    const wasHoliday = holidays.some(d => isSameDay(d, dayStart));
    const wasExam = examDays.some(d => isSameDay(d, dayStart));

    if (editMode === 'holiday') {
        // If it wasn't a holiday before, add it.
        if (!wasHoliday) newHolidays.push(dayStart);
    } else if (editMode === 'exam') {
        // If it wasn't an exam day before, add it.
        if (!wasExam) newExamDays.push(dayStart);
    }
    // If editMode is 'working', we just need to remove it, which is already done.
    
    setHolidays(newHolidays);
    setExamDays(newExamDays);
    // Reset range after a single click action
    setRange(undefined);
  };

  const handleApplyToRange = () => {
    if (role !== 'admin' || !range || !range.from) return;
    
    const start = range.from;
    const end = range.to || range.from; // If no end date, range is a single day
    const daysInRange = eachDayOfInterval({ start, end });

    let updatedHolidays = [...holidays];
    let updatedExamDays = [...examDays];

    // First, remove all days in the selected range from both lists
    updatedHolidays = updatedHolidays.filter(h => !daysInRange.some(d => isSameDay(d, h)));
    updatedExamDays = updatedExamDays.filter(e => !daysInRange.some(d => isSameDay(d, e)));

    // Now, add the days in range to the correct list based on the edit mode
    if (editMode === 'holiday') {
        updatedHolidays.push(...daysInRange.map(d => startOfDay(d)));
    } else if (editMode === 'exam') {
        updatedExamDays.push(...daysInRange.map(d => startOfDay(d)));
    }
    // If mode is 'working', we've already removed them, so we're done.

    setHolidays(updatedHolidays);
    setExamDays(updatedExamDays);
    setRange(undefined); // Reset range selection after applying
  }
  
  const modifiers = {
    holiday: holidays,
    exam: examDays,
  };

  const modifiersStyles = {
    holiday: { 
        textDecoration: 'line-through', 
        color: 'hsl(var(--muted-foreground))'
    },
    exam: { 
        backgroundColor: 'hsl(var(--primary))', 
        color: 'hsl(var(--primary-foreground))',
        borderRadius: '0.25rem'
    },
  };

  const AdminControls = () => (
     <div className="p-4 border-t md:border-t-0 md:border-l flex flex-col gap-4">
        <div className="flex items-center gap-2">
            <Brush className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">Editing Tools</h3>
        </div>
        <p className="text-xs text-muted-foreground">
            Select a mode, then click a single day or select a date range and click "Apply to Range".
        </p>
        <RadioGroup value={editMode} onValueChange={(value) => setEditMode(value as EditMode)}>
            <div className="flex items-center space-x-2">
                <RadioGroupItem value="holiday" id="r-holiday" />
                <Label htmlFor="r-holiday">Mark as Holiday</Label>
            </div>
            <div className="flex items-center space-x-2">
                <RadioGroupItem value="exam" id="r-exam" />
                <Label htmlFor="r-exam">Mark as Exam Day</Label>
            </div>
             <div className="flex items-center space-x-2">
                <RadioGroupItem value="working" id="r-working" />
                <Label htmlFor="r-working">Set as Working Day</Label>
            </div>
        </RadioGroup>
        
        <Button onClick={handleApplyToRange} disabled={!range || !range.from}>Apply to Range</Button>
    </div>
  );

  return (
    <Card id="semester-calendar">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <CalendarDays className="w-6 h-6" /> Semester Calendar
        </CardTitle>
        <CardDescription>
            {role === 'admin' 
                ? "Manage the academic calendar. Click dates or select a range to apply changes."
                : "View the academic calendar for the current semester."
            }
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col md:flex-row justify-center p-0">
        <div className="p-4 sm:p-6 flex justify-center">
            <Calendar
                mode={role === 'admin' ? "range" : "multiple"}
                selected={role === 'admin' ? range : [...holidays, ...examDays]}
                onSelect={role === 'admin' ? setRange : undefined}
                modifiers={modifiers}
                modifiersStyles={modifiersStyles}
                className="rounded-md border"
                numberOfMonths={role === 'admin' ? 2 : 3}
                onDayClick={role === 'admin' ? handleDayClick : undefined}
                disabled={role !== 'admin' ? () => true : undefined}
            />
        </div>

        {role === 'admin' && <AdminControls />}
      </CardContent>
    </Card>
  );
}
