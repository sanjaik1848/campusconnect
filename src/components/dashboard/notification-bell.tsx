
"use client";

import { Bell } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { notifications } from "@/lib/data";
import { formatDistanceToNow } from "date-fns";

export function NotificationBell() {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
              {unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <div className="flex items-center justify-between p-2 border-b">
          <h3 className="font-semibold">Notifications</h3>
          <Button variant="link" size="sm" className="text-xs">
            Mark all as read
          </Button>
        </div>
        <div className="space-y-2 mt-2 max-h-80 overflow-y-auto">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-2 rounded-md ${!notif.read ? "bg-blue-50" : ""}`}
            >
              <p className="text-sm">{notif.message}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {formatDistanceToNow(new Date(notif.timestamp), { addSuffix: true })}
              </p>
            </div>
          ))}
           {notifications.length === 0 && (
            <p className="text-center text-sm text-muted-foreground p-4">No new notifications.</p>
           )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
