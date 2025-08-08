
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
import { CalendarDays, Dot } from "lucide-react";
import type { DateRange } from "react-day-picker";

type EventType = "working" | "holiday" | "exam";

type CalendarEvent = {
  date: Date;
  type: EventType;
};

export function SemesterCalendarWidget() {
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
    working: { backgroundColor: 'var(--colors-blue-200, #bfdbfe)', color: 'var(--colors-blue-800, #1e40af)' },
    holiday: { backgroundColor: 'var(--colors-red-200, #fecaca)', color: 'var(--colors-red-800, #991b1b)' },
    exam: { backgroundColor: 'var(--colors-amber-200, #fde68a)', color: 'var(--colors-amber-800, #92400e)' },
  };

  return (
    <Card id="semester-calendar">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <CalendarDays className="w-6 h-6" /> Semester Calendar
        </CardTitle>
        <CardDescription>
          Define working days, holidays, and exam periods for the current semester.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-4">
          <h3 className="font-semibold">Calendar Controls</h3>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                id="date"
                variant={"outline"}
                className="w-full justify-start text-left font-normal"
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
          <Select value={eventType} onValueChange={(v) => setEventType(v as EventType)}>
            <SelectTrigger>
              <SelectValue placeholder="Select event type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="working">Working Day</SelectItem>
              <SelectItem value="holiday">Holiday</SelectItem>
              <SelectItem value="exam">Exam Day</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleApply} className="w-full">Apply to Calendar</Button>
          <div className="space-y-2 pt-4">
             <h4 className="font-semibold">Legend</h4>
             <div className="flex items-center text-sm"><Dot className="w-6 h-6 text-blue-500" /> Working Day</div>
             <div className="flex items-center text-sm"><Dot className="w-6 h-6 text-red-500" /> Holiday</div>
             <div className="flex items-center text-sm"><Dot className="w-6 h-6 text-amber-500" /> Exam Day</div>
          </div>
        </div>
        <div className="md:col-span-2">
          <Calendar
            mode="multiple"
            modifiers={modifiers}
            modifiersStyles={modifiersStyles}
            className="rounded-md border"
            numberOfMonths={2}
          />
        </div>
      </CardContent>
    </Card>
  );
}
