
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
  LineChart,
  Bot,
} from "lucide-react";
import { useSession } from "@/hooks/use-session";

const studentNavItems = [
    { href: "/student", label: "Dashboard", icon: LayoutDashboard },
    { href: "/staff", label: "Find Staff", icon: Users },
    { href: "/events", label: "Events", icon: Megaphone },
    { href: "/assistant", label: "AI Assistant", icon: Bot },
    { href: "/student/analytics", label: "Analytics", icon: LineChart },
    { href: "/appointments", label: "Appointments", icon: Calendar },
    { href: "/meetings", label: "Meetings", icon: Video },
    { href: "/attendance", label: "Attendance", icon: UserCheck },
    { href: "/learning", label: "Learning", icon: BookOpen },
    { href: "/calendar", label: "Semester Calendar", icon: CalendarDays },
];

const teacherNavItems = [
    { href: "/teacher", label: "Dashboard", icon: LayoutDashboard },
    { href: "/attendance-log", label: "Attendance Log", icon: FileClock },
    { href: "/student-performance", label: "Performance", icon: LineChart },
    { href: "/assistant", label: "AI Assistant", icon: Bot },
    { href: "/events", label: "Events", icon: Megaphone },
    { href: "/appointments", label: "Appointments", icon: Calendar },
    { href: "/meetings", label: "Meetings", icon: Video },
    { href: "/learning", label: "Learning", icon: BookOpen },
    { href: "/calendar", label: "Semester Calendar", icon: CalendarDays },
    { href: "/status", label: "Update Status", icon: UserCog },
];

const adminNavItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/staff", label: "Find Staff", icon: Users },
    { href: "/events", label: "Events", icon: Megaphone },
    { href: "/student-performance", label: "Performance", icon: LineChart },
    { href: "/class-management", label: "Classes", icon: ClipboardList },
    { href: "/calendar", label: "Semester Calendar", icon: CalendarDays },
    { href: "/timetable", label: "Timetable", icon: Calendar },
    { href: "#settings", label: "System Settings", icon: Settings },
];

export function DashboardNav() {
  const pathname = usePathname();
  const { role } = useSession();

  let navItems = studentNavItems;
  if (role === 'teacher') {
    navItems = teacherNavItems;
  } else if (role === 'admin') {
    navItems = adminNavItems;
  }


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
