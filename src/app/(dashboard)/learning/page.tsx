
"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { posts, assignments, students, teachers as allTeachers, Post, Assignment } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Users, ClipboardList, Send, Paperclip, FileUp, MoreVertical, MessageSquare } from "lucide-react";

type Role = "student" | "teacher";

const statusVariant: { [key in Assignment["status"]]: "default" | "destructive" | "secondary" } = {
  "Pending": "secondary",
  "Submitted": "default",
  "Graded": "destructive",
};

const PostCard = ({ post, role }: { post: Post, role: Role }) => {
    return (
        <Card className="w-full">
            <CardHeader className="flex flex-row items-start gap-4 space-y-0 p-4">
                <Avatar>
                    <AvatarImage src={post.author.avatar} data-ai-hint="person portrait" />
                    <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <p className="font-semibold">{post.author.name}</p>
                    <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                </div>
                 <Button variant="ghost" size="icon">
                    <MoreVertical className="w-4 h-4" />
                </Button>
            </CardHeader>
            <CardContent className="p-4 pt-0">
                <p className="whitespace-pre-wrap">{post.content}</p>
                {post.attachments && post.attachments.length > 0 && (
                     <div className="mt-4">
                        {post.attachments.map(file => (
                            <Button variant="outline" asChild key={file.name}>
                                <a href={file.url} target="_blank" rel="noopener noreferrer">
                                    <Paperclip className="w-4 h-4 mr-2" />
                                    {file.name}
                                </a>
                            </Button>
                        ))}
                    </div>
                )}
                {post.type === 'assignment' && role === 'student' && (
                    <div className="mt-4 border-t pt-4 flex justify-between items-center">
                        <p className="text-sm font-medium">Due: {post.dueDate}</p>
                        <Button>
                            <FileUp className="w-4 h-4 mr-2" />
                            Submit Work
                        </Button>
                    </div>
                )}
            </CardContent>
            <div className="p-4 border-t">
                <h4 className="text-sm font-semibold mb-2">{post.comments.length} class comments</h4>
                {post.comments.map(comment => (
                     <div key={comment.id} className="flex items-start gap-3 mb-3">
                         <Avatar className="w-8 h-8">
                            <AvatarImage src={comment.author.avatar} data-ai-hint="person portrait" />
                            <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                             <p className="text-sm font-semibold">{comment.author.name} <span className="text-xs text-muted-foreground font-normal ml-2">{comment.timestamp}</span></p>
                             <p className="text-sm text-muted-foreground">{comment.content}</p>
                        </div>
                    </div>
                ))}
                <div className="flex gap-3 mt-4">
                     <Avatar className="w-8 h-8">
                        <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="person portrait" />
                        <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                    <Textarea placeholder="Add class comment..." className="resize-none" />
                    <Button variant="ghost" size="icon"><Send className="w-5 h-5" /></Button>
                </div>
            </div>
        </Card>
    )
}

const CreatePostWidget = () => (
    <Card>
        <CardContent className="p-4">
             <Textarea placeholder="Announce something to your class" />
             <div className="flex justify-between items-center mt-2">
                <Button variant="outline"><Paperclip className="w-4 h-4 mr-2" /> Attach</Button>
                <Button>Post</Button>
             </div>
        </CardContent>
    </Card>
)

export default function LearningPage() {
  const [role, setRole] = React.useState<Role>('teacher');

  return (
    <div className="space-y-6">
        <div>
            <CardTitle className="flex items-center gap-2 font-headline text-3xl">
                <BookOpen className="w-8 h-8" /> Introduction to Computer Science
            </CardTitle>
            <CardDescription className="text-muted-foreground mt-1">
                Course Code: CS101 | Section: A
            </CardDescription>
        </div>

        <Tabs defaultValue="stream">
            <TabsList className="w-full justify-start rounded-none bg-transparent border-b p-0 m-0">
                <TabsTrigger value="stream">Stream</TabsTrigger>
                <TabsTrigger value="classwork">Classwork</TabsTrigger>
                <TabsTrigger value="people">People</TabsTrigger>
            </TabsList>
            <TabsContent value="stream" className="mt-6 space-y-6">
                {role === 'teacher' && <CreatePostWidget />}
                {posts.map(post => <PostCard key={post.id} post={post} role={role} />)}
            </TabsContent>
            <TabsContent value="classwork" className="mt-6">
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><ClipboardList className="w-5 h-5" /> All Assignments</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {assignments.map(assignment => (
                            <div key={assignment.id} className="flex items-center justify-between p-3 hover:bg-secondary rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary/10 text-primary rounded-full">
                                        <Paperclip className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">{assignment.title}</p>
                                        <p className="text-sm text-muted-foreground">Due: {assignment.dueDate}</p>
                                    </div>
                                </div>
                                <Badge variant={statusVariant[assignment.status]}>{assignment.status}</Badge>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="people" className="mt-6">
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-xl text-primary">Teachers</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {allTeachers.slice(0, 2).map(teacher => (
                             <div key={teacher.id} className="flex items-center gap-4">
                                <Avatar className="w-10 h-10">
                                    <AvatarImage src={teacher.avatar} data-ai-hint="person portrait"/>
                                    <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <p className="font-medium">{teacher.name}</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                 <Card className="mt-6">
                    <CardHeader className="flex flex-row justify-between items-center">
                        <CardTitle className="font-headline text-xl text-primary">Students</CardTitle>
                        <p className="text-sm text-muted-foreground">{students.length} students</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         {students.map(student => (
                             <div key={student.id} className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <Avatar className="w-10 h-10">
                                        <AvatarImage src={student.avatar} data-ai-hint="person portrait" />
                                        <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <p className="font-medium">{student.name}</p>
                                </div>
                                {role === 'teacher' && <Button variant="ghost" size="icon"><MoreVertical className="w-4 h-4" /></Button>}
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    </div>
  );
}
