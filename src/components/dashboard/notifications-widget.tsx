
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { notifications } from "@/lib/data";
import { Bell, Check, Trash2 } from "lucide-react";
import { format } from "date-fns";

type NotificationsWidgetProps = {
  role: "teacher" | "admin";
};

// In a real app, this would be based on the logged-in user's ID
const MOCK_USER_ID = {
  teacher: "t2", // Prof. Samuel Carter
  admin: "t2", // Let's pretend Prof. Carter is also an HOD/Admin
};


export function NotificationsWidget({ role }: NotificationsWidgetProps) {
  const userNotifications = notifications.filter(
    (n) => n.recipientId === MOCK_USER_ID[role]
  );

  return (
    <Card id="notifications">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary p-2 rounded-full">
            <Bell className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <CardTitle className="font-headline text-xl"> Notifications</CardTitle>
            <CardDescription>
              Important alerts and updates for you.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {userNotifications.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Message</TableHead>
                <TableHead>Received</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userNotifications.map((notif) => (
                <TableRow key={notif.id} className={!notif.read ? "bg-blue-50 dark:bg-blue-900/20" : ""}>
                  <TableCell>
                    {!notif.read && <Badge className="mr-2">New</Badge>}
                    {notif.message}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {format(new Date(notif.timestamp), "PPp")}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      {!notif.read && (
                        <Button variant="outline" size="icon" className="h-8 w-8">
                          <Check className="h-4 w-4" />
                          <span className="sr-only">Mark as Read</span>
                        </Button>
                      )}
                      <Button variant="outline" size="icon" className="h-8 w-8">
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete</span>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p>You're all caught up!</p>
            <p className="text-sm">No new notifications right now.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

