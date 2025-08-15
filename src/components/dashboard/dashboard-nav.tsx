
"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Calendar,
  Video,
  UserCheck,
  Settings,
  ClipboardList,
  CalendarDays,
  Megaphone,
  UserCog,
  FileClock,
} from "lucide-react";

const allNavItems = [
    // Common
    { href: "/staff", label: "Find Staff", icon: Users },
    { href: "/events", label: "Events", icon: Megaphone },
    { href: "/appointments", label: "Appointments", icon: Calendar },
    { href: "/meetings", label: "Meetings", icon: Video },
    
    // Student specific
    { href: "/attendance", label: "Attendance", icon: UserCheck },
    { href: "/learning", label: "Learning", icon: BookOpen },

    // Teacher specific
    { href: "/status", label: "Update Status", icon: UserCog },
    { href: "/attendance-log", label: "Attendance Log", icon: FileClock },

    // Admin specific
    { href: "/class-management", label: "Classes", icon: ClipboardList },
    { href: "/calendar", label: "Semester Calendar", icon: CalendarDays },
    { href: "/timetable", label: "Timetable", icon: Calendar },
    { href: "#settings", label: "System Settings", icon: Settings },
];

export function DashboardNav() {
  const pathname = usePathname();
  const role = pathname.split("/")[1] || "student";

  const dashboardLink = {
      href: `/${role}`,
      label: "Dashboard",
      icon: LayoutDashboard,
  }

  const navItems = [dashboardLink, ...allNavItems];

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href} className="w-full">
            <SidebarMenuButton
              isActive={pathname === item.href}
              tooltip={item.label}
            >
              <item.icon />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
