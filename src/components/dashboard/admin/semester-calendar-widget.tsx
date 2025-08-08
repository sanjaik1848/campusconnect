
"use client";

import { useState } from "react";
import { addDays, format } from "date-fns";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarDays } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { Label } from "@/components/ui/label";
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
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 7),
  });
  const [eventType, setEventType] = useState<EventType>("working");
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  const handleApply = () => {
    if (!date?.from || !date?.to) return;
    const newEvents: CalendarEvent[] = [];
    let currentDate = new Date(date.from);
    while (currentDate <= date.to) {
      newEvents.push({ date: new Date(currentDate), type: eventType });
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    // Merge new events with existing ones, overwriting dates
    setEvents(prevEvents => {
      const existingDates = new Set(newEvents.map(e => e.date.toDateString()));
      const filteredOldEvents = prevEvents.filter(e => !existingDates.has(e.date.toDateString()));
      return [...filteredOldEvents, ...newEvents];
    });
  };
  
  const modifiers = {
    working: events.filter(e => e.type === 'working').map(e => e.date),
    holiday: events.filter(e => e.type === 'holiday').map(e => e.date),
    exam: events.filter(e => e.type === 'exam').map(e => e.date),
  }

  const modifiersStyles = {
    working: { 
      backgroundColor: 'hsl(var(--primary) / 0.2)', 
      color: 'hsl(var(--primary))', 
      fontWeight: 'bold' 
    },
    holiday: { 
      backgroundColor: 'hsl(var(--destructive) / 0.2)', 
      color: 'hsl(var(--destructive))',
      textDecoration: 'line-through'
    },
    exam: { 
      backgroundColor: 'hsl(var(--accent) / 0.2)', 
      color: 'hsl(var(--accent-foreground))',
      border: '2px solid hsl(var(--accent))'
    },
  };

  return (
    <Card id="semester-calendar">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <CalendarDays className="w-6 h-6" /> Semester Calendar
        </CardTitle>
        <CardDescription>
          {role === 'admin' ? 'Define working days, holidays, and exam periods for the current semester.' : 'View the academic calendar for the current semester.'}
        </CardDescription>
      </CardHeader>
      <CardContent className={cn("grid grid-cols-1 gap-6", role === 'admin' && "md:grid-cols-3")}>
        {role === 'admin' && (
          <div className="md:col-span-1 space-y-4">
            <h3 className="font-semibold">Calendar Controls</h3>
            <div>
              <Label htmlFor="date-range" className="text-sm font-medium">Select Date Range</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id="date-range"
                    variant={"outline"}
                    className="w-full justify-start text-left font-normal mt-1"
                  >
                    {date?.from ? (
                      date.to ? (
                        <>
                          {format(date.from, "LLL dd, y")} -{" "}
                          {format(date.to, "LLL dd, y")}
                        </>
                      ) : (
                        format(date.from, "LLL dd, y")
                      )
                    ) : (
                      <span>Pick a date range</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={date?.from}
                    selected={date}
                    onSelect={setDate}
                    numberOfMonths={1}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div>
              <Label htmlFor="event-type" className="text-sm font-medium">Event Type</Label>
              <Select value={eventType} onValueChange={(v) => setEventType(v as EventType)}>
                <SelectTrigger id="event-type" className="mt-1">
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="working">Working Day</SelectItem>
                  <SelectItem value="holiday">Holiday</SelectItem>
                  <SelectItem value="exam">Exam Day</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button onClick={handleApply} className="w-full">Apply to Calendar</Button>
          </div>
        )}

        <div className={cn(role === 'admin' ? 'md:col-span-2' : 'col-span-1')}>
           <Calendar
            mode="multiple"
            selected={events.map(e => e.date)}
            modifiers={modifiers}
            modifiersStyles={modifiersStyles}
            className="rounded-md border"
            numberOfMonths={role === 'admin' ? 2 : 3}
          />
        </div>

        <div className={cn("space-y-2", role === 'admin' && "md:col-span-3")}>
            <h4 className="font-semibold">Legend</h4>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
                <div className="flex items-center text-sm gap-2"><div className="w-4 h-4 rounded-full" style={modifiersStyles.working} /> Working Day</div>
                <div className="flex items-center text-sm gap-2"><div className="w-4 h-4 rounded-full" style={modifiersStyles.holiday} /> Holiday</div>
                <div className="flex items-center text-sm gap-2"><div className="w-4 h-4 rounded-full" style={modifiersStyles.exam} /> Exam Day</div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
