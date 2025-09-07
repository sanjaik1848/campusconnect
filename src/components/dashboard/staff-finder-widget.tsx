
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
import { MapPin, UserPlus, Crown, ArrowLeft } from "lucide-react";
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
import { useState } from 'react';
import { useStaffLocation } from '@/hooks/use-staff-location';
import { DynamicMap } from './dynamic-map';

const statusVariant: { [key in Teacher["status"]]: "default" | "secondary" | "destructive" | "outline" } = {
  "In Class": "default",
  "In Office": "secondary",
  "Lab Duty": "outline",
  "Unavailable": "destructive",
};


const StaffDetailsView = ({ teacher, onBack }: { teacher: Teacher, onBack: () => void }) => {
    return (
        <div className="space-y-4">
             <Button variant="ghost" onClick={onBack}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Staff List
            </Button>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-4">
                    <Card>
                        <CardHeader>
                            <div className="flex flex-col items-center sm:flex-row sm:items-start gap-4">
                                <Avatar className="w-16 h-16">
                                    <AvatarImage src={teacher.avatar} alt={teacher.name} data-ai-hint="person portrait" />
                                    <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="text-center sm:text-left">
                                    <CardTitle className="text-xl">{teacher.name}</CardTitle>
                                    <CardDescription>{teacher.subject}</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-2 text-center sm:text-left">
                             <div>
                                <p className="text-sm font-medium">Status</p>
                                <Badge variant={statusVariant[teacher.status]}>{teacher.status}</Badge>
                             </div>
                             <div>
                                <p className="text-sm font-medium">Current Location</p>
                                <p className="text-muted-foreground">{teacher.location}</p>
                             </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-2 min-h-[400px]">
                    <Card className="h-full">
                        <CardContent className="p-2 h-full">
                            <DynamicMap 
                                key={teacher.id} 
                                coordinates={teacher.coordinates} 
                                zoom={18} 
                                markerLabel={teacher.name} 
                            />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export function StaffFinderWidget() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const teachers = useStaffLocation(initialTeachers, classrooms);

  const hodIds = departments.map(d => d.hodId);

  if (selectedTeacher) {
    return <StaffDetailsView teacher={selectedTeacher} onBack={() => setSelectedTeacher(null)} />
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2 font-headline">
            <MapPin className="w-6 h-6" /> Staff Locations
          </CardTitle>
          <CardDescription>Real-time status of faculty on campus. Click a staff member to see their location.</CardDescription>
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
              <TableHead className="hidden sm:table-cell">Location</TableHead>
              {isAdmin && <TableHead className="text-right">Admin Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {teachers.map((teacher) => (
              <TableRow key={teacher.id} onClick={() => setSelectedTeacher(teacher)} className="cursor-pointer">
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
                <TableCell className="hidden sm:table-cell">{teacher.location}</TableCell>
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
