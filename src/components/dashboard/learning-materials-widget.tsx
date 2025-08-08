
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { materials, assignments, Assignment } from "@/lib/data";
import { BookOpen, Download, FileText, Upload, Video, ListTodo, Paperclip, FileQuestion } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type LearningMaterialsWidgetProps = {
  role: "student" | "teacher" | "admin";
};

const statusVariant: { [key in Assignment["status"]]: "outline" | "default" | "destructive" } = {
  "Not Submitted": "outline",
  "Submitted": "default",
  "Late": "destructive",
};

// Combine and sort materials and assignments into a single stream
const learningStream = [
  ...assignments.map(item => ({ ...item, type: 'assignment' as const })),
  ...materials.map(item => ({ ...item, type: 'material' as const }))
]
// In a real app, you'd sort by a 'postedDate' field.
// For this mock, we will just interleave them as is.

const MaterialIcon = ({ type }: { type: "PDF" | "Video" | "Document" }) => {
    switch(type) {
        case 'PDF': return <FileText className="w-5 h-5" />;
        case 'Video': return <Video className="w-5 h-5" />;
        case 'Document': return <Paperclip className="w-5 h-5" />;
        default: return <FileText className="w-5 h-5" />;
    }
}


export function LearningMaterialsWidget({ role }: LearningMaterialsWidgetProps) {
  return (
    <Card id="materials" className="w-full">
      <CardHeader className="flex flex-row justify-between items-center">
        <div>
          <CardTitle className="flex items-center gap-2 font-headline">
            <BookOpen className="w-6 h-6" /> Learning Hub
          </CardTitle>
          <CardDescription>
            Access course materials and track your assignments.
          </CardDescription>
        </div>
         {role === "teacher" && (
            <Button size="sm"><Upload className="w-4 h-4 mr-2" /> Upload New</Button>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {learningStream.map((item) => (
            <Card key={item.id} className="w-full hover:bg-secondary/50 transition-colors">
                <CardContent className="p-4 flex items-center gap-4">
                    <Avatar className="bg-primary text-primary-foreground">
                        <AvatarFallback>
                            {item.type === 'assignment' 
                                ? <FileQuestion className="w-6 h-6" />
                                : <MaterialIcon type={item.type === 'material' ? item.title.endsWith('.pdf') ? 'PDF' : item.title.endsWith('.mp4') ? 'Video' : 'Document' : 'Document'} />
                            }
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                         <p className="font-semibold">{item.title}</p>
                         {item.type === 'assignment' ? (
                            <p className="text-sm text-muted-foreground">Assignment | Due: {item.dueDate}</p>
                         ) : (
                            <p className="text-sm text-muted-foreground">Material posted by {item.uploadedBy}</p>
                         )}
                    </div>
                    <div className="flex items-center gap-4">
                        {item.type === 'assignment' && role === 'student' && (
                             <div className="flex flex-col items-end">
                                <Badge variant={statusVariant[item.status]}>{item.status}</Badge>
                                 <Button variant="link" size="sm" className="mt-1" disabled={item.status === 'Submitted'}>
                                    Submit Work
                                </Button>
                             </div>
                        )}
                        {item.type === 'material' && (
                             <Button variant="outline" size="sm" asChild>
                                <a href={item.fileUrl} download>
                                <Download className="w-4 h-4 mr-2" /> Download
                                </a>
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
