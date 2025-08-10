
"use client";

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { appointments, Appointment } from "@/lib/data";
import { Calendar, PlusCircle, Check, X } from "lucide-react";
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';


type AppointmentsWidgetProps = {
  role: "student" | "teacher" | "admin";
};

const statusVariant: { [key in Appointment["status"]]: "default" | "secondary" | "destructive" } = {
  "Approved": "default",
  "Pending": "secondary",
  "Rejected": "destructive",
};

export function AppointmentsWidget({ role }: AppointmentsWidgetProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const displayedAppointments = role === 'student' 
    ? appointments.filter(a => a.studentName === 'Alex Johnson') // Mock current user
    : appointments;

  return (
    <Card id="appointments">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="bg-primary/10 text-primary p-2 rounded-full">
              <Calendar className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <CardTitle className="font-headline text-xl"> Appointments</CardTitle>
              <CardDescription>
                {role === 'student' ? 'Book and manage meetings with faculty.' : 'Manage student appointment requests.'}
              </CardDescription>
            </div>
          </div>
          <div>
            {role === 'student' && <Button size="sm"><PlusCircle className="w-4 h-4 mr-2" /> Request</Button>}
            {role === 'teacher' &&
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">Set Availability</Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <CalendarComponent
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            }
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{role === 'student' ? 'Teacher' : 'Student'}</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead>Status</TableHead>
              {role === 'teacher' && <TableHead className="text-right">Action</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayedAppointments.map((appointment) => (
              <TableRow key={appointment.id}>
                <TableCell className="font-medium">{role === 'student' ? appointment.teacherName : appointment.studentName}</TableCell>
                <TableCell>{appointment.date} at {appointment.time}</TableCell>
                <TableCell className="text-muted-foreground">{appointment.reason}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[appointment.status]}>{appointment.status}</Badge>
                </TableCell>
                {role === 'teacher' && (
                  <TableCell className="text-right">
                    {appointment.status === 'Pending' && (
                       <div className="flex gap-2 justify-end">
                         <Button variant="outline" size="icon" className="h-8 w-8">
                            <Check className="h-4 w-4" />
                         </Button>
                         <Button variant="outline" size="icon" className="h-8 w-8">
                            <X className="h-4 w-4" />
                         </Button>
                       </div>
                    )}
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
