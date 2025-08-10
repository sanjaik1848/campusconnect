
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { courses, departments, classrooms, campusZones, Classroom } from "@/lib/data";
import { ClipboardList, PlusCircle, Building, BookOpen, Map } from "lucide-react";

export function ClassManagementWidget() {
  const [isCourseDialogOpen, setCourseDialogOpen] = useState(false);
  const [isClassroomDialogOpen, setClassroomDialogOpen] = useState(false);
  const [isZoneDialogOpen, setZoneDialogOpen] = useState(false);

  return (
    <Card id="class-management">
      <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <ClipboardList className="w-6 h-6" /> Class & Zone Management
          </CardTitle>
          <CardDescription>Manage courses, classrooms, and other geofenced campus zones.</CardDescription>
      </CardHeader>
      <CardContent>
         <Tabs defaultValue="courses">
          <div className="flex justify-between items-center mb-4">
            <TabsList className="grid grid-cols-3 w-full md:w-auto">
              <TabsTrigger value="courses"><BookOpen className="w-4 h-4 mr-2" />Courses</TabsTrigger>
              <TabsTrigger value="classrooms"><Building className="w-4 h-4 mr-2" />Classrooms</TabsTrigger>
              <TabsTrigger value="zones"><Map className="w-4 h-4 mr-2" />Campus Zones</TabsTrigger>
            </TabsList>
            
          </div>
          <TabsContent value="courses">
            <div className="flex justify-end mb-4">
               <Dialog open={isCourseDialogOpen} onOpenChange={setCourseDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <PlusCircle className="w-4 h-4 mr-2" /> Create Course
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[480px]">
                  <DialogHeader>
                    <DialogTitle>Create a New Course</DialogTitle>
                    <DialogDescription>
                      Fill in the details to create a new course and assign it to a classroom.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="name" className="text-right">
                        Course Name
                      </Label>
                      <Input id="name" placeholder="e.g., Intro to Programming" className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="course-code" className="text-right">
                        Course Code
                      </Label>
                      <Input id="course-code" placeholder="e.g., CS101" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="department" className="text-right">
                        Department
                      </Label>
                      <Select>
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Select a department" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map((dept) => (
                            <SelectItem key={dept.id} value={dept.id}>
                              {dept.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="year" className="text-right">
                        Year
                      </Label>
                      <Select>
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Select a year" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1st Year</SelectItem>
                          <SelectItem value="2">2nd Year</SelectItem>
                          <SelectItem value="3">3rd Year</SelectItem>
                          <SelectItem value="4">4th Year</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="section" className="text-right">
                        Section
                      </Label>
                      <Input id="section" placeholder="e.g., A" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="classroom" className="text-right">
                        Classroom
                      </Label>
                       <Select>
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Select a classroom" />
                        </SelectTrigger>
                        <SelectContent>
                           {classrooms.map((room) => (
                            <SelectItem key={room.id} value={room.id}>
                              {room.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setCourseDialogOpen(false)}>Cancel</Button>
                    <Button onClick={() => setCourseDialogOpen(false)}>Create Course</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Classroom</TableHead>
                   <TableHead>IP Address</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell>
                      <div className="font-medium">{c.name}</div>
                      <div className="text-sm text-muted-foreground">{c.courseCode} - {c.year} Year, Section {c.section}</div>
                    </TableCell>
                    <TableCell>{c.department}</TableCell>
                    <TableCell>{c.classroomName}</TableCell>
                    <TableCell className="font-mono text-xs">{c.ipAddress}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
           <TabsContent value="classrooms">
              <div className="flex justify-end mb-4">
                <Dialog open={isClassroomDialogOpen} onOpenChange={setClassroomDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <PlusCircle className="w-4 h-4 mr-2" /> Create Classroom
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[480px]">
                    <DialogHeader>
                      <DialogTitle>Create a New Classroom</DialogTitle>
                      <DialogDescription>
                        Define a physical classroom and its network details for attendance verification.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="classroom-name" className="text-right">
                          Name
                        </Label>
                        <Input id="classroom-name" placeholder="e.g., Room 301, Science Hall" className="col-span-3" />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="ip-address" className="text-right">
                          IP Address
                        </Label>
                        <Input id="ip-address" placeholder="e.g., 172.16.58.100" className="col-span-3" />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="geofence" className="text-right">
                          Geofence
                        </Label>
                        <Input id="geofence" placeholder="e.g., 10.939,76.936,20 (Lat,Lon,Radius M)" className="col-span-3" />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setClassroomDialogOpen(false)}>Cancel</Button>
                      <Button onClick={() => setClassroomDialogOpen(false)}>Create Classroom</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
               <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Classroom Name</TableHead>
                    <TableHead>IP Address</TableHead>
                    <TableHead>Geofence (Lat,Lon,Radius)</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {classrooms.map((room) => (
                    <TableRow key={room.id}>
                        <TableCell className="font-medium">{room.name}</TableCell>
                        <TableCell className="font-mono text-xs">{room.ipAddress}</TableCell>
                        <TableCell className="font-mono text-xs">{room.geofence || 'Not Set'}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
          </TabsContent>
          <TabsContent value="zones">
              <div className="flex justify-end mb-4">
                <Dialog open={isZoneDialogOpen} onOpenChange={setZoneDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <PlusCircle className="w-4 h-4 mr-2" /> Create Zone
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[480px]">
                    <DialogHeader>
                      <DialogTitle>Create a New Campus Zone</DialogTitle>
                      <DialogDescription>
                        Define geofenced areas like canteens, food courts, or libraries.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="zone-name" className="text-right">
                          Zone Name
                        </Label>
                        <Input id="zone-name" placeholder="e.g., Canteen" className="col-span-3" />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="zone-geofence" className="text-right">
                          Geofence
                        </Label>
                        <Input id="zone-geofence" placeholder="e.g., 10.938,76.937,30 (Lat,Lon,Radius M)" className="col-span-3" />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setZoneDialogOpen(false)}>Cancel</Button>
                      <Button onClick={() => setZoneDialogOpen(false)}>Create Zone</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
               <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Zone Name</TableHead>
                    <TableHead>Geofence (Lat,Lon,Radius)</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {campusZones.map((zone) => (
                    <TableRow key={zone.id}>
                        <TableCell className="font-medium">{zone.name}</TableCell>
                        <TableCell className="font-mono text-xs">{zone.geofence}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
