"use client";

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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { materials, assignments, Assignment } from "@/lib/data";
import { BookOpen, Download, FileText, Upload, Video, ListTodo, Paperclip } from "lucide-react";

type LearningMaterialsWidgetProps = {
  role: "student" | "teacher" | "admin";
};

const fileIcons = {
  PDF: <FileText className="w-5 h-5 text-red-500" />,
  Video: <Video className="w-5 h-5 text-blue-500" />,
  Document: <Paperclip className="w-5 h-5 text-green-500" />,
};

const statusVariant: { [key in Assignment["status"]]: "outline" | "default" | "destructive" } = {
  "Not Submitted": "outline",
  "Submitted": "default",
  "Late": "destructive",
};


export function LearningMaterialsWidget({ role }: LearningMaterialsWidgetProps) {
  return (
    <Card id="materials">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <BookOpen className="w-6 h-6" /> Learning Hub
        </CardTitle>
        <CardDescription>
          Access course materials and track your assignments.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="materials">
          <div className="flex justify-between items-center mb-4">
            <TabsList>
              <TabsTrigger value="materials">
                <BookOpen className="w-4 h-4 mr-2" /> Materials
              </TabsTrigger>
              <TabsTrigger value="assignments">
                <ListTodo className="w-4 h-4 mr-2" /> Assignments
              </TabsTrigger>
            </TabsList>
            {role === "teacher" && (
                <Button size="sm"><Upload className="w-4 h-4 mr-2" /> Upload New</Button>
            )}
          </div>
          <TabsContent value="materials">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Uploaded By</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {materials.map((material) => (
                  <TableRow key={material.id}>
                    <TableCell className="flex items-center gap-2">
                      {fileIcons[material.type]}
                      <span className="font-medium">{material.title}</span>
                    </TableCell>
                    <TableCell>{material.type}</TableCell>
                    <TableCell>{material.uploadedBy}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" asChild>
                        <a href={material.fileUrl} download>
                          <Download className="w-4 h-4 mr-2" /> Download
                        </a>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="assignments">
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Assignment</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  {role === 'student' && <TableHead className="text-right">Action</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {assignments.map((assignment) => (
                  <TableRow key={assignment.id}>
                    <TableCell className="font-medium">{assignment.title}</TableCell>
                    <TableCell>{assignment.course}</TableCell>
                    <TableCell>{assignment.dueDate}</TableCell>
                    <TableCell><Badge variant={statusVariant[assignment.status]}>{assignment.status}</Badge></TableCell>
                    {role === 'student' && (
                        <TableCell className="text-right">
                            <Button variant="outline" size="sm" disabled={assignment.status === 'Submitted'}>
                                Submit
                            </Button>
                        </TableCell>
                    )}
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
