
"use client";

import { AppointmentsWidget } from "@/components/dashboard/appointments-widget";
import { usePathname } from "next/navigation";

export default function AppointmentsPage() {
    // A simple way to infer role from the URL, you might have a more robust system
    const pathname = usePathname();
    const role = pathname.includes('student') ? 'student' : pathname.includes('teacher') ? 'teacher' : 'admin';

    return <AppointmentsWidget role={role} />
}
