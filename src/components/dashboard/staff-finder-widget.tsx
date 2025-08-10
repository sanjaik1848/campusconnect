
"use client";

import { usePathname } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { teachers as initialTeachers, Teacher, departments, classrooms } from "@/lib/data";
import { MapPin, UserPlus, Crown } from "lucide-react";
import { Button } from '@/components/ui/button';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, useEffect } from 'react';
import { useStaffLocation } from '@/hooks/use-staff-location';

const statusVariant: { [key in Teacher["status"]]: "default" | "secondary" | "destructive" | "outline" } = {
  "In Class": "default",
  "In Office": "secondary",
  "Lab Duty": "outline",
  "Unavailable": "destructive",
};

export function StaffFinderWidget() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');
  const [isDialogOpen, setDialogOpen] = useState(false);
  const teachers = useStaffLocation(initialTeachers, classrooms);

  const hodIds = departments.map(d => d.hodId);

  return (
    <Card id="staff">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2 font-headline">
            <MapPin className="w-6 h-6" /> Find Staff
          </CardTitle>
          <CardDescription>Real-time status of faculty on campus based on their schedule.</CardDescription>
        </div>
        {isAdmin && (
          <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <UserPlus className="w-4 h-4 mr-2" /> Add Staff
              </Button>
            </DialogTrigger>
            <DialogContent>
               <DialogHeader>
                <DialogTitle>Add New Staff Member</DialogTitle>
                <DialogDescription>
                  Fill in the details to add a new teacher or staff to the system.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">Name</Label>
                  <Input id="name" placeholder="e.g., Dr. Jane Smith" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                   <Label htmlFor="department" className="text-right">Department</Label>
                   <Select>
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Select a department" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map((dept) => (
                            <SelectItem key={dept.id} value={dept.name}>
                              {dept.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="role" className="text-right">Role</Label>
                    <Select>
                        <SelectTrigger id="role" className="col-span-3">
                            <SelectValue placeholder="Select a role" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="staff">Staff</SelectItem>
                            <SelectItem value="hod">HOD (Head of Department)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="status" className="text-right">Status</Label>
                    <Select>
                        <SelectTrigger id="status" className="col-span-3">
                            <SelectValue placeholder="Select initial status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="In Office">In Office</SelectItem>
                            <SelectItem value="In Class">In Class</SelectItem>
                            <SelectItem value="Lab Duty">Lab Duty</SelectItem>
                            <SelectItem value="Unavailable">Unavailable</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="location" className="text-right">Location</Label>
                  <Input id="location" placeholder="e.g., Office 101" className="col-span-3" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button onClick={() => setDialogOpen(false)}>Add Staff</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Teacher</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Location</TableHead>
              {isAdmin && <TableHead className="text-right">Admin Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {teachers.map((teacher) => (
              <TableRow key={teacher.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={teacher.avatar} alt={teacher.name} data-ai-hint="person portrait" />
                      <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium flex items-center gap-2">
                        {teacher.name}
                        {hodIds.includes(teacher.id) && <Crown className="w-4 h-4 text-amber-500" title="Head of Department" />}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {teacher.subject}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant[teacher.status]}>{teacher.status}</Badge>
                </TableCell>
                <TableCell>{teacher.location}</TableCell>
                {isAdmin && (
                  <TableCell className="text-right">
                    {!hodIds.includes(teacher.id) && (
                       <Button variant="outline" size="sm">
                          <Crown className="w-4 h-4 mr-2" /> Set as HOD
                       </Button>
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
