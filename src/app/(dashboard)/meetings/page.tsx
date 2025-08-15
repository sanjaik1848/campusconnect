
"use client";

import { VideoMeetingsWidget } from "@/components/dashboard/video-meetings-widget";
import { usePathname } from "next/navigation";

export default function MeetingsPage() {
    const pathname = usePathname();
    const role = pathname.includes('student') ? 'student' : pathname.includes('teacher') ? 'teacher' : 'admin';
    
    return <VideoMeetingsWidget role={role} />
}
