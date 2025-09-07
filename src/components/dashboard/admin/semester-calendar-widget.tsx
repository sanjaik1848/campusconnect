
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
import { CalendarDays, Check } from "lucide-react";
import type { DateRange, DayClickEventHandler, DayPicker } from "react-day-picker";

type EventType = "working" | "holiday" | "exam";

type CalendarEvent = {
  date: Date;
  type: EventType;
};

type SemesterCalendarWidgetProps = {
    role: 'admin' | 'student' | 'teacher';
}

const initialEvents: CalendarEvent[] = [
    // Add some default events for demonstration
    ...[3, 4, 5, 6, 7].map(day => ({ date: new Date(2024, 5, day), type: 'exam' as EventType })),
    { date: new Date(2024, 5, 10), type: 'holiday' },
];


export function SemesterCalendarWidget({ role }: SemesterCalendarWidgetProps) {
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);

  const handleDayClick: DayClickEventHandler = (day, modifiers) => {
    if (role !== 'admin' || modifiers.exam) return; // Don't allow changing exam days by click

    setEvents(prevEvents => {
        const existingEventIndex = prevEvents.findIndex(
            e => e.date.toDateString() === day.toDateString()
        );

        if (existingEventIndex > -1) {
            const existingEvent = prevEvents[existingEventIndex];
            // If it's a holiday, remove it (back to working day)
            if (existingEvent.type === 'holiday') {
                return prevEvents.filter((_, index) => index !== existingEventIndex);
            }
            // Other event types (like 'exam') are not changed by click
            return prevEvents;
        } else {
             // If it's a working day (no event), add it as a holiday
             return [...prevEvents, { date: day, type: 'holiday' }];
        }
    });
  };

  const holidays = events
    .filter((e) => e.type === "holiday")
    .map(e => e.date);
  const examDays = events
    .filter((e) => e.type === "exam")
    .map(e => e.date);
  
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


  return (
    <Card id="semester-calendar">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <CalendarDays className="w-6 h-6" /> Semester Calendar
        </CardTitle>
        <CardDescription>
            {role === 'admin' 
                ? "Click a date to mark it as a holiday. Exam dates must be managed separately."
                : "View the academic calendar for the current semester."
            }
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-6 justify-center">
        <Calendar
            mode="multiple"
            modifiers={modifiers}
            modifiersClassNames={modifiersStyles}
            className="rounded-md border self-center"
            numberOfMonths={role === 'admin' ? 2 : 3}
            onDayClick={handleDayClick}
            disabled={role !== 'admin' ? { before: new Date(0,0,0) } : undefined}
            footer={
                <div className="flex items-center gap-4 text-sm p-4 border-t">
                    <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary" /> Exam Day</span>
                    <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-muted border" /> Holiday</span>
                    <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-background border" /> Working Day</span>
                </div>
            }
          />
      </CardContent>
    </Card>
  );
}
