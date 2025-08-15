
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
  ShieldCheck,
  ClipboardList,
  CalendarDays,
  Megaphone,
  CalendarClock,
  Bell,
} from "lucide-react";

const studentNav = [
  { href: "/student", label: "Dashboard", icon: LayoutDashboard },
  { href: "/staff", label: "Staff", icon: Users },
  { href: "/learning", label: "Learning", icon: BookOpen },
  { href: "/events", label: "Events", icon: Megaphone },
];

const teacherNav = [
  { href: "/teacher", label: "Dashboard", icon: LayoutDashboard },
  { href: "/staff", label: "Staff", icon: Users },
  { href: "/learning", label: "My Materials", icon: BookOpen },
  { href: "/events", label: "Events", icon: Megaphone },
  { href: "/notifications", label: "Notifications", icon: Bell}
];

const adminNav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/staff", label: "All Staff", icon: Users },
  { href: "/class-management", label: "Classes", icon: ClipboardList },
  { href: "/timetable", label: "Timetable", icon: CalendarClock },
  { href: "/calendar", label: "Set Calendar", icon: CalendarDays },
  { href: "/events", label: "Events", icon: Megaphone },
  { href: "#settings", label: "System Settings", icon: Settings },
];

export function DashboardNav() {
  const pathname = usePathname();
  const role = pathname.split("/")[1];

  let navItems;
  switch (role) {
    case "student":
      navItems = studentNav;
      break;
    case "teacher":
      navItems = teacherNav;
      break;
    case "admin":
      navItems = adminNav;
      break;
    default:
      navItems = [];
  }

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.label}>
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
