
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
import { CalendarDays } from "lucide-react";
import type { DayClickEventHandler } from "react-day-picker";

type SemesterCalendarWidgetProps = {
    role: 'admin' | 'student' | 'teacher';
}

// Static exam days for demonstration
const examDays: Date[] = [
    ...[3, 4, 5, 6, 7].map(day => new Date(2024, 5, day)),
];

// Initial holidays for demonstration
const initialHolidays: Date[] = [
    new Date(2024, 5, 10),
];


export function SemesterCalendarWidget({ role }: SemesterCalendarWidgetProps) {
  const [holidays, setHolidays] = useState<Date[]>(initialHolidays);

  const handleDayClick: DayClickEventHandler = (day, modifiers) => {
    // Only admins can edit, and they cannot edit exam days
    if (role !== 'admin' || modifiers.disabled || modifiers.exam) return;

    setHolidays(currentHolidays => {
        const existingHolidayIndex = currentHolidays.findIndex(
            (holidayDate) => holidayDate.toDateString() === day.toDateString()
        );

        if (existingHolidayIndex > -1) {
            // If it's already a holiday, remove it (make it a working day)
             return currentHolidays.filter((_, index) => index !== existingHolidayIndex);
        } else {
             // If it's a working day, add it as a holiday
             return [...currentHolidays, day];
        }
    });
  };
  
  const modifiers = {
    holiday: holidays,
    exam: examDays,
    disabled: role !== 'admin' ? (date: Date) => true : examDays,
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


  return (
    <Card id="semester-calendar">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <CalendarDays className="w-6 h-6" /> Semester Calendar
        </CardTitle>
        <CardDescription>
            {role === 'admin' 
                ? "Click a date to mark it as a holiday. Exam dates are fixed."
                : "View the academic calendar for the current semester."
            }
        </CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center">
        <Calendar
            mode="multiple"
            modifiers={modifiers}
            modifiersStyles={modifiersStyles}
            className="rounded-md border"
            numberOfMonths={role === 'admin' ? 2 : 3}
            onDayClick={handleDayClick}
            footer={
                <div className="flex items-center justify-center gap-4 text-sm p-4 border-t mt-4">
                    <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary" /> Exam Day</span>
                    <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-background border" /> Working Day</span>
                     <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-muted border" /> Holiday</span>
                </div>
            }
          />
      </CardContent>
    </Card>
  );
}
