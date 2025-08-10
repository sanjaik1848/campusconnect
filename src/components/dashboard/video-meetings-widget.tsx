import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { meetings } from "@/lib/data";
import { Video, PlusCircle, LogIn } from "lucide-react";
import Link from 'next/link';

type VideoMeetingsWidgetProps = {
  role: "student" | "teacher" | "admin";
};

export function VideoMeetingsWidget({ role }: VideoMeetingsWidgetProps) {
  return (
    <Card id="meetings">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 text-primary p-2 rounded-full">
              <Video className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <CardTitle className="font-headline text-xl">Video Meetings</CardTitle>
              <CardDescription>
                Join live classes and scheduled meetings.
              </CardDescription>
            </div>
          </div>
          {role === "teacher" && (
            <Button size="sm">
              <PlusCircle className="w-4 h-4 mr-2" /> New
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {meetings.map((meeting) => (
            <div key={meeting.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
              <div>
                <p className="font-semibold">{meeting.title}</p>
                <p className="text-sm text-muted-foreground">Hosted by {meeting.host} - {meeting.time}</p>
              </div>
              <Button asChild>
                <Link href={meeting.url} target="_blank">
                  <LogIn className="w-4 h-4 mr-2" /> Join
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
