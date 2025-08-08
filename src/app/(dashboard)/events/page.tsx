
"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { events, Event } from "@/lib/data";
import { Megaphone, PlusCircle, Calendar, Clock, MapPinIcon } from "lucide-react";
import { format } from 'date-fns';

export default function EventsPage() {
  const pathname = usePathname();
  const role = pathname.split("/")[1];
  const [isDialogOpen, setDialogOpen] = useState(false);

  const canCreateEvent = role === 'admin' || role === 'teacher';

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
            <Megaphone className="w-8 h-8" /> Campus Events
          </h1>
          <p className="text-muted-foreground">Stay updated with the latest happenings on campus.</p>
        </div>
        {canCreateEvent && (
          <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="w-4 h-4 mr-2" /> Create Event
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>Create a New Event</DialogTitle>
                <DialogDescription>
                  Fill in the details to announce a new event to the campus.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="title" className="text-right">Title</Label>
                  <Input id="title" placeholder="e.g., Annual Sports Day" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">Description</Label>
                  <Textarea id="description" placeholder="A short description of the event." className="col-span-3" />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="date" className="text-right">Date</Label>
                  <Input id="date" type="date" className="col-span-3" />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="time" className="text-right">Time</Label>
                  <Input id="time" type="time" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="location" className="text-right">Location</Label>
                  <Input id="location" placeholder="e.g., College Auditorium" className="col-span-3" />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="image" className="text-right">Image</Label>
                  <Input id="image" type="file" className="col-span-3" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button onClick={() => setDialogOpen(false)}>Create Event</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <Card key={event.id} className="overflow-hidden">
             {event.image && (
                <div className="relative w-full h-48">
                    <Image src={event.image} alt={event.title} layout="fill" objectFit="cover" data-ai-hint="event announcement" />
                </div>
             )}
            <CardHeader>
              <CardTitle className="font-headline">{event.title}</CardTitle>
              <CardDescription>{event.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center text-sm text-muted-foreground gap-2">
                <Calendar className="w-4 h-4" />
                <span>{format(new Date(event.date), 'PPP')}</span>
              </div>
               <div className="flex items-center text-sm text-muted-foreground gap-2">
                <Clock className="w-4 h-4" />
                <span>{event.time}</span>
              </div>
               <div className="flex items-center text-sm text-muted-foreground gap-2">
                <MapPinIcon className="w-4 h-4" />
                <span>{event.location}</span>
              </div>
               <p className="text-xs text-muted-foreground pt-2">Posted by {event.createdBy}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
