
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

// A single, unified list of all possible navigation items.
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

// We use a Map to ensure all hrefs are unique, preventing duplicate keys.
const uniqueNavItems = new Map(allNavItems.map(item => [item.href, item])).values();


export function DashboardNav() {
  const pathname = usePathname();
  const role = pathname.split("/")[1] || "student";

  const dashboardLink = {
      href: `/${role}`,
      label: "Dashboard",
      icon: LayoutDashboard,
  }

  const navItems = [dashboardLink, ...Array.from(uniqueNavItems)];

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
