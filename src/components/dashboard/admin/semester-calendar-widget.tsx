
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
import { CalendarDays, Check } from "lucide-react";
import type { DateRange, DayClickEventHandler } from "react-day-picker";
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
import { addDays, format } from "date-fns";

type EventType = "working" | "holiday" | "exam";

type CalendarEvent = {
  range: DateRange;
  type: EventType;
};

type SemesterCalendarWidgetProps = {
    role: 'admin' | 'student' | 'teacher';
}

export function SemesterCalendarWidget({ role }: SemesterCalendarWidgetProps) {
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 5),
  });
  const [eventType, setEventType] = useState<EventType>("working");
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  const handleDayClick: DayClickEventHandler = (day, modifiers) => {
    // For this simplified demo, clicking a day will just log it.
    // A full implementation would involve selecting ranges and types.
    console.log("Day clicked:", day, modifiers);
  };

  const handleAddEvent = () => {
    if (range) {
      setEvents([...events, { range, type: eventType }]);
    }
  };

  const workingDays = events.filter(e => e.type === 'working').flatMap(e => {
    const days = [];
    if (!e.range.from || !e.range.to) return [];
    for (let d = new Date(e.range.from); d <= e.range.to; d = addDays(d, 1)) {
        days.push(new Date(d));
    }
    return days;
  });

  const holidays = events.filter(e => e.type === 'holiday').flatMap(e => {
    const days = [];
    if (!e.range.from || !e.range.to) return [];
    for (let d = new Date(e.range.from); d <= e.range.to; d = addDays(d, 1)) {
        days.push(new Date(d));
    }
    return days;
  });

  const examDays = events.filter(e => e.type === 'exam').flatMap(e => {
    const days = [];
    if (!e.range.from || !e.range.to) return [];
    for (let d = new Date(e.range.from); d <= e.range.to; d = addDays(d, 1)) {
        days.push(new Date(d));
    }
    return days;
  });

  return (
    <Card id="semester-calendar">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <CalendarDays className="w-6 h-6" /> Semester Calendar
        </CardTitle>
        <CardDescription>
          View and manage the academic calendar for the current semester.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-6">
        {role === 'admin' && (
          <div className="space-y-4 p-4 border rounded-lg">
            <h3 className="font-semibold text-lg">Calendar Controls</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div className="grid gap-2">
                <label>Date Range</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className="w-full justify-start text-left font-normal"
                    >
                      {range?.from ? (
                        range.to ? (
                          <>
                            {format(range.from, "LLL dd, y")} -{" "}
                            {format(range.to, "LLL dd, y")}
                          </>
                        ) : (
                          format(range.from, "LLL dd, y")
                        )
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      initialFocus
                      mode="range"
                      defaultMonth={range?.from}
                      selected={range}
                      onSelect={setRange}
                      numberOfMonths={2}
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="grid gap-2">
                <label htmlFor="event-type">Event Type</label>
                <Select value={eventType} onValueChange={(v) => setEventType(v as EventType)}>
                  <SelectTrigger id="event-type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="working">Working Day</SelectItem>
                    <SelectItem value="holiday">Holiday</SelectItem>
                    <SelectItem value="exam">Exam Day</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAddEvent}>
                <Check className="w-4 h-4 mr-2" />
                Apply to Calendar
              </Button>
            </div>
          </div>
        )}

        <div className="flex justify-center">
          <Calendar
            mode="multiple"
            selected={[...workingDays, ...holidays, ...examDays]}
            onDayClick={handleDayClick}
            modifiers={{ working: workingDays, holiday: holidays, exam: examDays }}
            modifiersStyles={{
              working: { color: 'var(--foreground)' },
              holiday: { textDecoration: 'line-through', color: 'var(--muted-foreground)' },
              exam: { backgroundColor: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' },
            }}
            className="rounded-md border"
            numberOfMonths={role === 'admin' ? 2 : 3}
          />
        </div>
      </CardContent>
    </Card>
  );
}
