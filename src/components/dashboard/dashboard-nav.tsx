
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
  MapPin,
  Calendar,
  Video,
  ClipboardCheck,
  UserCheck,
  Settings,
  ShieldCheck,
  Globe,
  ClipboardList,
  CalendarDays,
  Megaphone,
  CalendarClock,
} from "lucide-react";

const studentNav = [
  { href: "/student", label: "Dashboard", icon: LayoutDashboard },
  { href: "/staff", label: "Find Staff", icon: Users },
  { href: "#campus-map", label: "Campus Map", icon: Globe },
  { href: "#semester-calendar", label: "Calendar", icon: CalendarDays },
  { href: "#attendance", label: "Attendance", icon: UserCheck },
  { href: "/learning", label: "Learning", icon: BookOpen },
  { href: "#appointments", label: "Appointments", icon: Calendar },
  { href: "#meetings", label: "Meetings", icon: Video },
  { href: "/events", label: "Events", icon: Megaphone },
];

const teacherNav = [
  { href: "/teacher", label: "Dashboard", icon: LayoutDashboard },
  { href: "#status", label: "My Status", icon: MapPin },
  { href: "/staff", label: "Find Staff", icon: Users },
  { href: "#attendance-log", label: "Attendance Log", icon: ClipboardCheck },
  { href: "#semester-calendar", label: "Calendar", icon: CalendarDays },
  { href: "/learning", label: "My Materials", icon: BookOpen },
  { href: "#appointments", label: "Appointments", icon: Calendar },
  { href: "#meetings", label: "My Meetings", icon: Video },
  { href: "/events", label: "Events", icon: Megaphone },
];

const adminNav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/staff", label: "All Staff", icon: Users },
  { href: "#class-management", label: "Classes", icon: ClipboardList },
  { href: "#timetable-generator", label: "Timetable", icon: CalendarClock },
  { href: "#semester-calendar", label: "Set Calendar", icon: CalendarDays },
  { href: "#attendance", label: "All Attendance", icon: ShieldCheck },
  { href: "#settings", label: "System Settings", icon: Settings },
  { href: "/events", label: "Events", icon: Megaphone },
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
