
"use client";

import { DepartmentHubWidget } from "@/components/dashboard/department-hub-widget";
import { useSession } from "@/hooks/use-session";
import { Skeleton } from "@/components/ui/skeleton";

export default function AssistantPage() {
    const { role, isLoading } = useSession();

    if (isLoading || !role) {
         return (
            <div className="space-y-4">
                <Skeleton className="h-10 w-1/3" />
                <Skeleton className="h-8 w-2/3" />
                <Skeleton className="h-96 w-full" />
            </div>
        );
    }
    
    return <DepartmentHubWidget role={role} />;
}
