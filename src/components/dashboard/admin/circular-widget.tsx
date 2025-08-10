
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Send, Paperclip, Users, Building, User } from "lucide-react";
import { departments } from "@/lib/data";

export function CircularWidget() {
  const [audience, setAudience] = useState("all-staff");

  return (
    <Card id="circular">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary p-2 rounded-full">
            <Send className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <CardTitle className="font-headline text-xl"> Send Circular</CardTitle>
            <CardDescription>
              Broadcast announcements to specific groups on campus.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <Label htmlFor="circular-message">Message</Label>
            <Textarea
              id="circular-message"
              placeholder="Type your announcement here..."
              className="mt-1"
              rows={4}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="audience">Target Audience</Label>
              <Select value={audience} onValueChange={setAudience}>
                <SelectTrigger id="audience" className="mt-1">
                  <SelectValue placeholder="Select an audience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-hods">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" /> All HODs
                    </div>
                  </SelectItem>
                  <SelectItem value="all-staff">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" /> All Staff
                    </div>
                  </SelectItem>
                  <SelectItem value="department">
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4" /> Specific Department
                    </div>
                  </SelectItem>
                  <SelectItem value="individual">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" /> Specific Individual
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            {audience === "department" && (
              <div>
                <Label htmlFor="department-select">Select Department</Label>
                 <Select>
                    <SelectTrigger id="department-select" className="mt-1">
                        <SelectValue placeholder="Choose a department" />
                    </SelectTrigger>
                    <SelectContent>
                        {departments.map((dept) => (
                            <SelectItem key={dept.id} value={dept.id}>{dept.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
              </div>
            )}
             {audience === "individual" && (
                <div>
                    <Label htmlFor="individual-input">Student/Staff Name or ID</Label>
                    <Input id="individual-input" placeholder="e.g., Alex Johnson or t2" className="mt-1" />
                </div>
            )}
          </div>
          
          <div>
            <Label htmlFor="attachment">Attachment (Optional)</Label>
            <div className="flex items-center gap-2 mt-1">
               <Input id="attachment" type="file" className="flex-grow"/>
               <Paperclip className="w-5 h-5 text-muted-foreground" />
            </div>
             <p className="text-xs text-muted-foreground mt-1">You can attach an image or PDF file.</p>
          </div>

          <Button className="w-full md:w-auto">
            <Send className="w-4 h-4 mr-2" />
            Send Circular
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
