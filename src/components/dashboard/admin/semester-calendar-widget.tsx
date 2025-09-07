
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
import type { DateRange } from "react-day-picker";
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

function getDaysInRange(dateRange: DateRange): Date[] {
    if (!dateRange.from) return [];
    const days = [];
    const toDate = dateRange.to || dateRange.from;
    let currentDate = new Date(dateRange.from);
    const endDate = new Date(toDate);
    while (currentDate <= endDate) {
        days.push(new Date(currentDate));
        currentDate.setDate(currentDate.getDate() + 1);
    }
    return days;
}


export function SemesterCalendarWidget({ role }: SemesterCalendarWidgetProps) {
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 5),
  });
  const [eventType, setEventType] = useState<EventType>("working");
  const [events, setEvents] = useState<CalendarEvent[]>([
    // Add some default events for demonstration
    { range: { from: new Date(2024, 5, 3), to: new Date(2024, 5, 7) }, type: 'exam' },
    { range: { from: new Date(2024, 5, 10) }, type: 'holiday' },
  ]);

  const handleAddEvent = () => {
    if (range) {
      setEvents([...events, { range, type: eventType }]);
    }
  };

  const workingDays = events
    .filter((e) => e.type === "working")
    .flatMap((e) => getDaysInRange(e.range));
  const holidays = events
    .filter((e) => e.type === "holiday")
    .flatMap((e) => getDaysInRange(e.range));
  const examDays = events
    .filter((e) => e.type === "exam")
    .flatMap((e) => getDaysInRange(e.range));
  
  const modifiers = {
    working: workingDays,
    holiday: holidays,
    exam: examDays,
  };

  const modifiersStyles = {
    working: { 
        color: 'hsl(var(--foreground))',
        fontWeight: '500'
    },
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
            modifiers={modifiers}
            modifiersClassNames={modifiersStyles}
            className="rounded-md border"
            numberOfMonths={role === 'admin' ? 2 : 3}
          />
        </div>
      </CardContent>
    </Card>
  );
}
