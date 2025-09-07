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
import type { DayClickEventHandler, DateRange, DayPickerRangeProps } from "react-day-picker";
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
    // This function handles single-day clicks.
    // It is only called if a range isn't being selected.
    const dayStart = startOfDay(day);
    
    // Clear the day from both lists first
    let updatedHolidays = holidays.filter(d => !isSameDay(d, dayStart));
    let updatedExamDays = examDays.filter(d => !isSameDay(d, dayStart));
    
    // Check if the day was already of the type we're trying to set.
    // If so, it means we are toggling it OFF (to a working day).
    const wasHoliday = holidays.some(d => isSameDay(d, dayStart));
    const wasExam = examDays.some(d => isSameDay(d, dayStart));

    if (editMode === 'holiday' && !wasHoliday) {
        updatedHolidays.push(dayStart);
    } else if (editMode === 'exam' && !wasExam) {
        updatedExamDays.push(dayStart);
    }
    // If editMode is 'working', we just want to remove it, which we already did.
    // If the day was already of the type we are editing, we also just remove it.

    setHolidays(updatedHolidays);
    setExamDays(updatedExamDays);
    
    // Reset range selection after a single click action
    setRange(undefined);
  };

  const handleApplyToRange = () => {
    if (!range || !range.from) return;
    
    const start = range.from;
    const end = range.to || range.from;
    const daysInRange = eachDayOfInterval({ start, end }).map(d => startOfDay(d));

    // First, remove all days in the selected range from both lists
    let updatedHolidays = holidays.filter(h => !daysInRange.some(d => isSameDay(d, h)));
    let updatedExamDays = examDays.filter(e => !daysInRange.some(d => isSameDay(d, e)));

    // Now, add the days in the range to the correct list based on the edit mode
    if (editMode === 'holiday') {
        updatedHolidays = [...updatedHolidays, ...daysInRange];
    } else if (editMode === 'exam') {
        updatedExamDays = [...updatedExamDays, ...daysInRange];
    }
    // If mode is 'working', we've already removed them from both lists.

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
            Select a mode, then click a day or select a date range to apply changes.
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
                onSelect={role === 'admin' ? setRange as DayPickerRangeProps['onSelect'] : undefined}
                onDayClick={role === 'admin' ? handleDayClick : undefined}
                modifiers={modifiers}
                modifiersStyles={modifiersStyles}
                className="rounded-md border"
                numberOfMonths={role === 'admin' ? 2 : 3}
            />
        </div>

        {role === 'admin' && <AdminControls />}
      </CardContent>
    </Card>
  );
}
