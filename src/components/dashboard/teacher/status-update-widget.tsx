
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { teachers } from "@/lib/data";
import { MapPin, Save } from "lucide-react";

export function StatusUpdateWidget() {
  const currentTeacher = teachers[1]; // Mock: Prof. Samuel Carter

  return (
    <Card id="status">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary p-2 rounded-full">
            <MapPin className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <CardTitle className="font-headline text-xl">Update Your Status</CardTitle>
            <CardDescription>
              Let students know where you are and if you're available.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="status">Current Status</Label>
            <Select defaultValue={currentTeacher.status}>
              <SelectTrigger id="status">
                <SelectValue placeholder="Select your status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="In Class">In Class</SelectItem>
                <SelectItem value="In Office">In Office</SelectItem>
                <SelectItem value="Lab Duty">Lab Duty</SelectItem>
                <SelectItem value="Unavailable">Unavailable</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input id="location" defaultValue={currentTeacher.location} />
          </div>
          <Button className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Update Status
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
