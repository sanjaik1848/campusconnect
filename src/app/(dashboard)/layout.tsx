
"use client";

import { useState, useEffect } from 'react';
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
import { ProjectLogo } from "@/components/icons/project-logo";
import { Separator } from "@/components/ui/separator";
import { NotificationBell } from "@/components/dashboard/notification-bell";
import { useNotifications } from "@/hooks/use-notifications";
import { SessionProvider, useSession } from '@/hooks/use-session';
import { Skeleton } from '@/components/ui/skeleton';

function DashboardContent({ children }: { children: React.ReactNode }) {
  useNotifications();
  const { isLoading } = useSession();

  if (isLoading) {
    return (
      <div className="flex min-h-screen">
        <div className="hidden md:flex flex-col gap-4 p-2 border-r">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
        </div>
        <div className="flex-1 p-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-64 w-full mt-4" />
        </div>
      </div>
    );
  }
  
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <ProjectLogo className="w-8 h-8 text-primary" />
            <span className="font-headline text-xl truncate">Campus Connect</span>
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
            <>
              <NotificationBell />
              <UserNav />
            </>
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-6 relative">
          {children}
        </main>
      </div>
    </SidebarProvider>
  )
}


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <DashboardContent>{children}</DashboardContent>
    </SessionProvider>
  );
}
