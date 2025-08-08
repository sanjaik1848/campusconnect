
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
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Building2, Send } from "lucide-react";
import { studentDetails, teachers } from "@/lib/data";
import { formatDistanceToNow } from "date-fns";

type DepartmentHubWidgetProps = {
  role: "student" | "teacher";
};

type Message = {
    id: string;
    sender: {
        name: string;
        avatar: string;
    };
    text: string;
    timestamp: Date;
}

const mockMessages: Message[] = [
    {
        id: 'msg1',
        sender: { name: 'Prof. Samuel Carter', avatar: 'https://placehold.co/100x100.png' },
        text: 'Reminder: Project proposals for CS101 are due this Friday. Please submit them via the portal.',
        timestamp: new Date(Date.now() - 3600000 * 2),
    },
    {
        id: 'msg2',
        sender: { name: 'Alex Johnson', avatar: 'https://placehold.co/100x100.png' },
        text: 'Does anyone have the notes from yesterday\'s lecture? I missed the last 10 minutes.',
        timestamp: new Date(Date.now() - 3600000),
    },
];


export function DepartmentHubWidget({ role }: DepartmentHubWidgetProps) {
    const [messages, setMessages] = useState<Message[]>(mockMessages);
    const [newMessage, setNewMessage] = useState('');

    const departmentName = role === 'student' 
        ? studentDetails.department 
        : teachers.find(t => t.id === 't2')?.subject + ' Department'; // Mocking teacher's department

    const currentUser = role === 'student' 
        ? { name: studentDetails.name, avatar: 'https://placehold.co/100x100.png' }
        : { name: teachers[1].name, avatar: teachers[1].avatar };

    const handleSendMessage = () => {
        if (newMessage.trim() === '') return;
        const msg: Message = {
            id: `msg${Date.now()}`,
            sender: currentUser,
            text: newMessage,
            timestamp: new Date(),
        };
        setMessages([...messages, msg]);
        setNewMessage('');
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Building2 className="w-6 h-6" /> Department Hub
        </CardTitle>
        <CardDescription>
          A shared space for the {departmentName}.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ScrollArea className="h-72 w-full rounded-md border p-4">
            <div className="space-y-4">
                {messages.map((msg) => (
                    <div key={msg.id} className="flex items-start gap-3">
                        <Avatar>
                            <AvatarImage src={msg.sender.avatar} data-ai-hint="person portrait" />
                            <AvatarFallback>{msg.sender.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <div className="flex items-baseline gap-2">
                                <p className="font-semibold">{msg.sender.name}</p>
                                <p className="text-xs text-muted-foreground">
                                    {formatDistanceToNow(msg.timestamp, { addSuffix: true })}
                                </p>
                            </div>
                            <p className="text-sm text-muted-foreground">{msg.text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </ScrollArea>
        <div className="flex w-full items-center gap-2">
            <Textarea 
                placeholder="Type your message here..." 
                className="resize-none" 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
            />
            <Button onClick={handleSendMessage}>
                <Send className="w-4 h-4 mr-2" /> Send
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
