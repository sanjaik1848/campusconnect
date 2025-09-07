
"use client";

import { SemesterCalendarWidget } from "@/components/dashboard/admin/semester-calendar-widget";
import { useSession } from "@/hooks/use-session";
import { Skeleton } from "@/components/ui/skeleton";

export default function CalendarPage() {
    const { role, isLoading } = useSession();

    if (isLoading) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-10 w-1/3" />
                <Skeleton className="h-8 w-2/3" />
                <Skeleton className="h-96 w-full" />
            </div>
        );
    }
    
    // Fallback to a default role if none is found, but ensure admin sees the correct view.
    const userRole = role || 'student';

    return <SemesterCalendarWidget role={userRole} />
}
