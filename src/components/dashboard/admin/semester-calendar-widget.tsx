
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { CalendarDays, Check, Edit, Book, Briefcase, X } from "lucide-react";
import type { DayClickEventHandler } from "react-day-picker";
import { cn } from "@/lib/utils";

type EventType = "working" | "holiday" | "exam";

type CalendarEvent = {
  date: Date;
  type: EventType;
};

type SemesterCalendarWidgetProps = {
    role: 'admin' | 'student' | 'teacher';
}

export function SemesterCalendarWidget({ role }: SemesterCalendarWidgetProps) {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedEventType, setSelectedEventType] = useState<EventType | null>('working');

  const handleDayClick: DayClickEventHandler = (day, modifiers) => {
    if (role !== 'admin' || !selectedEventType) return;

    // Check if the day already has an event
    const existingEventIndex = events.findIndex(
        (e) => e.date.toDateString() === day.toDateString()
    );

    if (existingEventIndex !== -1) {
        // If the clicked day already has the selected type, remove it.
        if (events[existingEventIndex].type === selectedEventType) {
             setEvents(events.filter((_, index) => index !== existingEventIndex));
        } else {
            // If it has a different type, update it to the new type.
            const updatedEvents = [...events];
            updatedEvents[existingEventIndex] = { date: day, type: selectedEventType };
            setEvents(updatedEvents);
        }
    } else {
        // If the day has no event, add a new one.
        setEvents([...events, { date: day, type: selectedEventType }]);
    }
  };
  
  const modifiers = {
    working: events.filter(e => e.type === 'working').map(e => e.date),
    holiday: events.filter(e => e.type === 'holiday').map(e => e.date),
    exam: events.filter(e => e.type === 'exam').map(e => e.date),
  }

  const modifiersStyles = {
    working: { 
      backgroundColor: 'hsl(var(--primary) / 0.1)', 
      color: 'hsl(var(--primary))', 
      border: '1px solid hsl(var(--primary) / 0.2)',
      fontWeight: 'bold' 
    },
    holiday: { 
      backgroundColor: 'hsl(var(--destructive) / 0.1)', 
      color: 'hsl(var(--destructive))',
      textDecoration: 'line-through'
    },
    exam: { 
      backgroundColor: 'hsl(var(--accent))', 
      color: 'hsl(var(--accent-foreground))',
    },
  };

  return (
    <Card id="semester-calendar">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <CalendarDays className="w-6 h-6" /> Semester Calendar
        </CardTitle>
        <CardDescription>
          {role === 'admin' ? 'Select an event type below, then click on dates to apply it.' : 'View the academic calendar for the current semester.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-6">
        {role === 'admin' && (
          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2"><Edit className="w-5 h-5"/> Calendar Controls</h3>
            <p className="text-sm text-muted-foreground">First, pick an event type to use as a "brush". Then, click on dates in the calendar to mark them with that type. Clicking a date again will unmark it.</p>
            <div className="flex flex-wrap gap-2">
                <Button 
                    variant={selectedEventType === 'working' ? 'default' : 'outline'} 
                    onClick={() => setSelectedEventType('working')}
                >
                    <Briefcase className="mr-2 h-4 w-4" /> Working Day
                </Button>
                 <Button 
                    variant={selectedEventType === 'holiday' ? 'destructive' : 'outline'} 
                    onClick={() => setSelectedEventType('holiday')}
                >
                    <X className="mr-2 h-4 w-4" /> Holiday
                </Button>
                 <Button 
                    variant={selectedEventType === 'exam' ? 'secondary' : 'outline'}
                    style={selectedEventType === 'exam' ? { backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' } : {}}
                    onClick={() => setSelectedEventType('exam')}
                >
                    <Book className="mr-2 h-4 w-4" /> Exam Day
                </Button>
            </div>
          </div>
        )}

        <div className="flex justify-center">
           <Calendar
            mode="multiple"
            selected={events.map(e => e.date)}
            onDayClick={handleDayClick}
            modifiers={modifiers}
            modifiersStyles={modifiersStyles}
            className="rounded-md border"
            numberOfMonths={role === 'admin' ? 2 : 3}
          />
        </div>

        <div className="space-y-2">
            <h4 className="font-semibold">Legend</h4>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
                <div className="flex items-center text-sm gap-2"><div className="w-4 h-4 rounded-full border" style={modifiersStyles.working} /> Working Day</div>
                <div className="flex items-center text-sm gap-2"><div className="w-4 h-4 rounded-full border" style={modifiersStyles.holiday} /> Holiday</div>
                <div className="flex items-center text-sm gap-2"><div className="w-4 h-4 rounded-full border" style={modifiersStyles.exam} /> Exam Day</div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
