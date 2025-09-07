
"use client";

import { SemesterCalendarWidget } from "@/components/dashboard/admin/semester-calendar-widget";
import { useSession } from "@/hooks/use-session";

export default function CalendarPage() {
    const { role } = useSession();
    
    // Provide a default role if the session hasn't loaded yet
    const userRole = role || 'student';

    return <SemesterCalendarWidget role={userRole} />
}
