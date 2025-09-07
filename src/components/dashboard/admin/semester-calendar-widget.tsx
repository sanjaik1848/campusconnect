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
import { CalendarDays, Brush, Square, Circle } from "lucide-react";
import type { DateRange, DayClickEventHandler, SelectRangeEventHandler } from "react-day-picker";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { addDays, isSameDay, startOfDay } from "date-fns";

type SemesterCalendarWidgetProps = {
    role: 'admin' | 'student' | 'teacher';
}

type EditMode = 'holiday' | 'exam' | 'working';

// Static initial dates for demonstration
const initialExamDays: Date[] = [
    ...[3, 4, 5, 6, 7].map(day => startOfDay(new Date(2024, 5, day))), // June 3-7, 2024
];
const initialHolidays: Date[] = [
    startOfDay(new Date(2024, 5, 10)), // June 10, 2024
];

export function SemesterCalendarWidget({ role }: SemesterCalendarWidgetProps) {
  const [holidays, setHolidays] = useState<Date[]>(initialHolidays);
  const [examDays, setExamDays] = useState<Date[]>(initialExamDays);
  const [editMode, setEditMode] = useState<EditMode>('holiday');
  const [range, setRange] = useState<DateRange | undefined>();
  
  const isAdmin = role === 'admin';

  const modifiers = {
    holiday: holidays,
    exam: examDays,
  };

  const modifiersStyles = {
    holiday: { 
        backgroundColor: 'hsl(var(--muted))',
        textDecoration: 'line-through', 
        color: 'hsl(var(--muted-foreground))'
    },
    exam: { 
        backgroundColor: 'hsl(var(--primary))', 
        color: 'hsl(var(--primary-foreground))',
    },
  };

  const handleDayClick: DayClickEventHandler = (day, { holiday, exam }) => {
    if (!isAdmin) return;

    // Do not handle single day clicks when a range is actively being selected
    if (range?.from && !range.to) return;
    
    // Clear range selection when a single day is clicked
    setRange(undefined);

    const dayStart = startOfDay(day);
    
    let updatedHolidays = [...holidays];
    let updatedExamDays = [...examDays];

    // Remove from both lists first
    updatedHolidays = updatedHolidays.filter(d => !isSameDay(d, dayStart));
    updatedExamDays = updatedExamDays.filter(d => !isSameDay(d, dayStart));

    // Add to the correct list based on edit mode
    if (editMode === 'holiday' && !holiday) {
      updatedHolidays.push(dayStart);
    } else if (editMode === 'exam' && !exam) {
      updatedExamDays.push(dayStart);
    }
    // If mode is 'working', it's already removed, so it becomes a working day.

    setHolidays(updatedHolidays);
    setExamDays(updatedExamDays);
  };
  
  const handleRangeSelect: SelectRangeEventHandler = (selectedRange) => {
    if (!isAdmin) return;
    setRange(selectedRange);
  };

  const handleApplyToRange = () => {
    if (!range?.from || !isAdmin) return;

    const start = startOfDay(range.from);
    const end = startOfDay(range.to || range.from);

    let affectedDays: Date[] = [];
    let currentDay = start;
    while (currentDay <= end) {
      affectedDays.push(currentDay);
      currentDay = addDays(currentDay, 1);
    }

    let updatedHolidays = [...holidays];
    let updatedExamDays = [...examDays];

    // First, remove all affected days from both lists
    updatedHolidays = updatedHolidays.filter(d => !affectedDays.some(ad => isSameDay(d, ad)));
    updatedExamDays = updatedExamDays.filter(d => !affectedDays.some(ad => isSameDay(d, ad)));

    // Then, add the days to the correct list based on the mode
    if (editMode === 'holiday') {
      updatedHolidays.push(...affectedDays);
    } else if (editMode === 'exam') {
      updatedExamDays.push(...affectedDays);
    }
    
    setHolidays(updatedHolidays);
    setExamDays(updatedExamDays);

    // Reset range after applying
    setRange(undefined);
  };

  const AdminControls = () => (
     <div className="p-4 border-t md:border-t-0 md:border-l flex flex-col gap-4">
        <div className="space-y-2">
            <div className="flex items-center gap-2">
                <Brush className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">Editing Tools</h3>
            </div>
            <p className="text-xs text-muted-foreground">
                Click a day to edit, or select a start and end date to edit a range.
            </p>
        </div>
        <RadioGroup value={editMode} onValueChange={(value) => setEditMode(value as EditMode)} className="space-y-2">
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

        {range?.from && (
          <div className="pt-4 border-t space-y-2">
              <p className="text-sm font-medium">Apply '{editMode}' status to selected range?</p>
              <Button onClick={handleApplyToRange} className="w-full">Apply to Range</Button>
              <Button onClick={() => setRange(undefined)} variant="outline" className="w-full">Clear Selection</Button>
          </div>
        )}
        
        <div className="pt-4 border-t space-y-2">
            <h4 className="text-sm font-semibold">Legend</h4>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Square className="w-4 h-4" style={{ backgroundColor: 'hsl(var(--primary))' }} /> Exam Day
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Square className="w-4 h-4" style={{ backgroundColor: 'hsl(var(--muted))' }} /> Holiday
            </div>
        </div>
    </div>
  );

  return (
    <Card id="semester-calendar">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <CalendarDays className="w-6 h-6" /> Semester Calendar
        </CardTitle>
        <CardDescription>
            {isAdmin 
                ? "Manage the academic calendar. Click dates to apply changes."
                : "View the academic calendar for the current semester."
            }
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col md:flex-row justify-center p-0">
        <div className="p-4 sm:p-6 flex justify-center">
            <Calendar
                mode={isAdmin ? 'range' : 'default'}
                selected={isAdmin ? range : [...holidays, ...examDays]}
                onSelect={isAdmin ? handleRangeSelect : undefined}
                onDayClick={isAdmin ? handleDayClick : undefined}
                modifiers={modifiers}
                modifiersStyles={modifiersStyles}
                className="rounded-md border"
                numberOfMonths={isAdmin ? 2 : 3}
            />
        </div>

        {isAdmin && <AdminControls />}
      </CardContent>
    </Card>
  );
}