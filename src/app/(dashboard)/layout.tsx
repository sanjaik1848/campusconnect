
"use client";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { UserNav } from "@/components/dashboard/user-nav";
import { CampusConnectLogo } from "@/components/icons/campus-connect-logo";
import { Separator } from "@/components/ui/separator";
import { NotificationBell } from "@/components/dashboard/notification-bell";
import { useNotifications } from "@/hooks/use-notifications";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useNotifications();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <CampusConnectLogo className="w-8 h-8 text-primary" />
            <span className="font-headline text-xl">CampusConnect</span>
          </div>
          <Separator />
        </SidebarHeader>
        <SidebarContent>
          <DashboardNav />
        </SidebarContent>
        <SidebarFooter>
          {/* Can add footer items here if needed */}
        </SidebarFooter>
      </Sidebar>
      <div className="flex flex-col w-full">
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 sm:px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="flex-1">
            {/* Breadcrumbs or page title could go here */}
          </div>
          <NotificationBell />
          <UserNav />
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-6 relative">{children}</main>
      </div>
    </SidebarProvider>
  );
}
