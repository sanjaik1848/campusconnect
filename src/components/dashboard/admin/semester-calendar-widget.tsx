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
import { CalendarDays, Brush, Info } from "lucide-react";
import type { DayClickEventHandler, DateRange } from "react-day-picker";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { eachDayOfInterval, isSameDay, startOfDay } from "date-fns";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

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

  const handleDayClick: DayClickEventHandler = (day, modifiers) => {
    if (!isAdmin) return;

    // Single-day click logic
    const dayStart = startOfDay(day);
    
    // Create new arrays for state update
    let updatedHolidays = [...holidays];
    let updatedExamDays = [...examDays];

    // Remove the clicked day from both lists first to handle "Set as Working Day"
    updatedHolidays = updatedHolidays.filter(d => !isSameDay(d, dayStart));
    updatedExamDays = updatedExamDays.filter(d => !isSameDay(d, dayStart));
    
    // Add to the correct list based on the current edit mode
    // We only add if it wasn't already in the list for that mode
    if (editMode === 'holiday' && !modifiers.holiday) {
        updatedHolidays.push(dayStart);
    } else if (editMode === 'exam' && !modifiers.exam) {
        updatedExamDays.push(dayStart);
    }
    // If editMode is 'working', the day is simply removed from both lists (which we already did).

    setHolidays(updatedHolidays);
    setExamDays(updatedExamDays);
  };

  const handleApplyToRange = () => {
    if (!isAdmin || !range || !range.from) return;
    
    const start = range.from;
    const end = range.to || range.from;
    const daysInRange = eachDayOfInterval({ start, end }).map(d => startOfDay(d));

    // First, remove all days in the selected range from both lists
    let updatedHolidays = holidays.filter(h => !daysInRange.some(d => isSameDay(d, h)));
    let updatedExamDays = examDays.filter(e => !daysInRange.some(d => isSameDay(d, e)));

    // Now, add the days in the range to the correct list based on the edit mode
    if (editMode === 'holiday') {
        const holidaySet = new Set(updatedHolidays.map(d => d.getTime()));
        daysInRange.forEach(day => holidaySet.add(day.getTime()));
        updatedHolidays = Array.from(holidaySet).map(time => new Date(time));

    } else if (editMode === 'exam') {
        const examSet = new Set(updatedExamDays.map(d => d.getTime()));
        daysInRange.forEach(day => examSet.add(day.getTime()));
        updatedExamDays = Array.from(examSet).map(time => new Date(time));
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
        backgroundColor: 'hsl(var(--muted))',
        textDecoration: 'line-through', 
        color: 'hsl(var(--muted-foreground))'
    },
    exam: { 
        backgroundColor: 'hsl(var(--primary))', 
        color: 'hsl(var(--primary-foreground))',
    },
  };

  const AdminControls = () => (
     <div className="p-4 border-t md:border-t-0 md:border-l flex flex-col gap-4">
        <div className="space-y-2">
            <div className="flex items-center gap-2">
                <Brush className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">Editing Tools</h3>
            </div>
            <p className="text-xs text-muted-foreground">
                Select a mode, then click a day or select a date range to apply changes.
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
            {isAdmin 
                ? "Manage the academic calendar. Click dates or select a range to apply changes."
                : "View the academic calendar for the current semester."
            }
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col md:flex-row justify-center p-0">
        <div className="p-4 sm:p-6 flex justify-center">
            <Calendar
                mode={isAdmin ? "range" : "multiple"}
                selected={isAdmin ? range : [...holidays, ...examDays]}
                onSelect={isAdmin ? setRange : undefined}
                onDayClick={isAdmin ? handleDayClick : undefined}
                modifiers={modifiers}
                modifiersStyles={modifiersStyles}
                className="rounded-md border"
                numberOfMonths={isAdmin ? 2 : 3}
            />
        </div>

        {isAdmin && <AdminControls />}
      </CardContent>
       {!isAdmin && (
        <CardContent>
            <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Calendar Key</AlertTitle>
                <AlertDescription>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-sm" style={modifiersStyles.exam}></div>
                            <span className="text-sm">Exam Day</span>
                        </div>
                         <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-sm" style={modifiersStyles.holiday}></div>
                            <span className="text-sm">Holiday</span>
                        </div>
                    </div>
                </AlertDescription>
            </Alert>
        </CardContent>
      )}
    </Card>
  );
}
