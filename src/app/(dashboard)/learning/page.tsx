
"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { materials, assignments, Assignment } from "@/lib/data";
import { BookOpen, Download, FileText, Upload, Video, ListTodo, Paperclip, FileQuestion } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type Role = "student" | "teacher" | "admin";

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

export default function LearningPage() {
  const pathname = usePathname();
  // A simple way to get the role. In a real app, you'd use auth context.
  // This is a bit of a hack since /learning isn't under /student or /teacher.
  // We'll default to student for now, as it's the most common view.
  // A better approach would involve session or context-based role management.
  const [role, setRole] = React.useState<Role>('student');


  return (
    <div className="space-y-6">
        <div className="flex flex-row justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2 font-headline text-3xl">
                <BookOpen className="w-8 h-8" /> Learning Hub
              </CardTitle>
              <CardDescription className="text-muted-foreground mt-1">
                Access course materials and track your assignments.
              </CardDescription>
            </div>
            {role === "teacher" && (
                <Button size="sm"><Upload className="w-4 h-4 mr-2" /> Upload New</Button>
            )}
        </div>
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
                         {item.type === 'assignment' && role === 'teacher' && (
                            <Button variant="outline" size="sm">
                                View Submissions
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>
          ))}
        </div>
    </div>
  );
}
