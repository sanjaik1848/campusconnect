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
import type { DayClickEventHandler } from "react-day-picker";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

type SemesterCalendarWidgetProps = {
    role: 'admin' | 'student' | 'teacher';
}

type EditMode = 'holiday' | 'exam' | 'working';

// Static initial dates for demonstration
const initialExamDays: Date[] = [
    ...[3, 4, 5, 6, 7].map(day => new Date(2024, 5, day)),
];
const initialHolidays: Date[] = [
    new Date(2024, 5, 10),
];

export function SemesterCalendarWidget({ role }: SemesterCalendarWidgetProps) {
  const [holidays, setHolidays] = useState<Date[]>(initialHolidays);
  const [examDays, setExamDays] = useState<Date[]>(initialExamDays);
  const [editMode, setEditMode] = useState<EditMode>('holiday');

  const isSameDay = (date1: Date, date2: Date) => date1.toDateString() === date2.toDateString();

  const handleDayClick: DayClickEventHandler = (day, modifiers) => {
    if (role !== 'admin' || modifiers.disabled) return;

    // First, remove the clicked day from all lists to reset its state
    setHolidays(current => current.filter(d => !isSameDay(d, day)));
    setExamDays(current => current.filter(d => !isSameDay(d, day)));

    // Then, add it to the correct list based on the current edit mode
    if (editMode === 'holiday') {
        // If it was already a holiday, the filter above removed it, so we don't re-add.
        // This is now handled by the 'working' mode.
        setHolidays(current => [...current, day]);
    } else if (editMode === 'exam') {
        setExamDays(current => [...current, day]);
    }
    // If mode is 'working', we've already removed it from holidays/exams, so it becomes a working day.
  };
  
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
         <p className="text-xs text-muted-foreground mt-2">
            Select a mode above, then click on any date in the calendar to apply the change.
        </p>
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
                ? "Select an edit mode and click a date to modify the calendar."
                : "View the academic calendar for the current semester."
            }
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col md:flex-row justify-center p-0">
        <div className="p-4 sm:p-6">
            <Calendar
                mode="multiple"
                selected={[]} // We don't use the built-in selected state
                modifiers={modifiers}
                modifiersStyles={modifiersStyles}
                className="rounded-md border"
                numberOfMonths={role === 'admin' ? 2 : 3}
                onDayClick={role === 'admin' ? handleDayClick : undefined}
                disabled={role !== 'admin' ? (date => true) : undefined}
                footer={
                    <div className="flex items-center justify-center gap-4 text-sm p-4 border-t mt-4">
                        <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-primary" /> Exam Day</span>
                        <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-background border" /> Working Day</span>
                        <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-background border text-muted-foreground line-through">H</div> Holiday</span>
                    </div>
                }
            />
        </div>

        {role === 'admin' && <AdminControls />}
      </CardContent>
    </Card>
  );
}