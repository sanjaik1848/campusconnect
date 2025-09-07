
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
import { eachDayOfInterval, isSameDay } from "date-fns";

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

    // First, remove the clicked day from all lists to reset its state
    let newHolidays = holidays.filter(d => !isSameDay(d, day));
    let newExamDays = examDays.filter(d => !isSameDay(d, day));

    // Then, add it to the correct list based on the current edit mode,
    // but only if it wasn't already in that category (which would mean we are un-marking it)
    if (editMode === 'holiday') {
        if (!holidays.find(d => isSameDay(d, day))) {
            setHolidays([...newHolidays, day]);
        } else {
            setHolidays(newHolidays);
        }
       setExamDays(newExamDays);
    } else if (editMode === 'exam') {
       if (!examDays.find(d => isSameDay(d, day))) {
          setExamDays([...newExamDays, day]);
       } else {
          setExamDays(newExamDays);
       }
        setHolidays(newHolidays);
    } else { // 'working' mode just removes it from any special list
        setHolidays(newHolidays);
        setExamDays(newExamDays);
    }
  };

  const handleApplyToRange = () => {
    if (!range || !range.from) return;
    
    const start = range.from;
    const end = range.to || range.from; // If no end date, range is a single day
    const daysInRange = eachDayOfInterval({ start, end });

    let newHolidays = [...holidays];
    let newExamDays = [...examDays];

    daysInRange.forEach(day => {
        // Remove from both lists first to ensure a clean state
        newHolidays = newHolidays.filter(d => !isSameDay(d, day));
        newExamDays = newExamDays.filter(d => !isSameDay(d, day));
    });

    // Add all days in range to the correct list based on edit mode
    if (editMode === 'holiday') {
        newHolidays.push(...daysInRange);
    } else if (editMode === 'exam') {
        newExamDays.push(...daysInRange);
    }
    // If mode is 'working', we've already removed them, so nothing more to do.

    setHolidays(newHolidays);
    setExamDays(newExamDays);
    setRange(undefined); // Reset range after applying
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
            Select a mode below. Click a single day to apply it, or select a date range and click "Apply to Range".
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
                disabled={role !== 'admin' ? (date) => date < new Date() : undefined}
            />
        </div>

        {role === 'admin' && <AdminControls />}
      </CardContent>
    </Card>
  );
}
