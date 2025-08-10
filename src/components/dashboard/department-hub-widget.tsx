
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
import { Building2, Send, Bot, User } from "lucide-react";
import { studentDetails, teachers } from "@/lib/data";
import { departmentAssistantAction } from "@/app/actions";

type DepartmentHubWidgetProps = {
  role: "student" | "teacher";
};

type Message = {
  id: string;
  sender: "user" | "bot";
  text: string | React.ReactNode;
};

export function DepartmentHubWidget({ role }: DepartmentHubWidgetProps) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const departmentName = role === 'student' 
        ? studentDetails.department 
        : teachers.find(t => t.id === 't2')?.subject + ' Department'; // Mocking teacher's department

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim() === '' || isLoading) return;

        const newMessages: Message[] = [...messages, { id: `user-${Date.now()}`, sender: 'user', text: input }];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        try {
            const {response} = await departmentAssistantAction({
                role,
                prompt: input,
                departmentName: departmentName || 'Computer Science & Engineering',
            });

            const botResponse = response || "I'm sorry, I couldn't process that request.";

            setMessages([...newMessages, { id: `bot-${Date.now()}`, sender: 'bot', text: botResponse }]);
        } catch (error) {
             setMessages([...newMessages, { id: `bot-${Date.now()}`, sender: 'bot', text: "Sorry, something went wrong." }]);
        } finally {
            setIsLoading(false);
        }
    }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary p-2 rounded-full">
            <Bot className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <CardTitle className="font-headline text-xl">AI Department Assistant</CardTitle>
            <CardDescription>
              Ask questions or request help for the {departmentName}.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <ScrollArea className="h-72 w-full rounded-md border p-4">
            <div className="space-y-4">
                 {messages.length === 0 && (
                    <div className="text-center text-muted-foreground py-8">
                        <p>Ask me anything!</p>
                        <p className="text-sm">e.g., "When is my next assignment due?" or "Create a quiz about data structures."</p>
                    </div>
                 )}
                {messages.map((msg) => (
                    <div key={msg.id} className="flex items-start gap-3">
                        <Avatar className={msg.sender === 'bot' ? 'bg-primary text-primary-foreground' : ''}>
                            {msg.sender === 'bot' ? <Bot className="m-2" /> : <User className="m-2" />}
                        </Avatar>
                        <div className="flex-1">
                            <p className="font-semibold">{msg.sender === 'bot' ? 'AI Assistant' : 'You'}</p>
                            <div className="text-sm text-muted-foreground whitespace-pre-wrap">{msg.text}</div>
                        </div>
                    </div>
                ))}
                 {isLoading && (
                    <div className="flex items-start gap-3">
                         <Avatar className="bg-primary text-primary-foreground">
                            <Bot className="m-2" />
                        </Avatar>
                         <div className="flex-1">
                             <p className="font-semibold">AI Assistant</p>
                             <div className="text-sm text-muted-foreground">Thinking...</div>
                        </div>
                    </div>
                )}
            </div>
        </ScrollArea>
        <form onSubmit={handleSubmit} className="flex w-full items-center gap-2">
            <Textarea 
                placeholder="Type your message here..." 
                className="resize-none" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading || input.trim() === ''}>
                <Send className="w-4 h-4 mr-2" /> Send
            </Button>
        </form>
      </CardContent>
    </Card>
  );
}
