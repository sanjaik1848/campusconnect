"use client";

import { SemesterCalendarWidget } from "@/components/dashboard/admin/semester-calendar-widget";
import { useSession } from "@/hooks/use-session";
import { Skeleton } from "@/components/ui/skeleton";

export default function CalendarPage() {
    const { role, isLoading } = useSession();
    
    // Display a loading skeleton while the session is being determined
    // This ensures the widget doesn't default to a non-admin view before the role is confirmed.
    if (isLoading || !role) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-10 w-1/3" />
                <Skeleton className="h-8 w-2/3" />
                <Skeleton className="h-96 w-full" />
            </div>
        );
    }

    return <SemesterCalendarWidget role={role} />
}
