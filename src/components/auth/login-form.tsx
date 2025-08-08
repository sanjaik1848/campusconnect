"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

type Role = "student" | "teacher" | "admin";

export default function LoginForm() {
  const router = useRouter();
  const [role, setRole] = React.useState<Role>("student");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd handle Firebase authentication here.
    // For this scaffold, we'll just redirect based on the selected role.
    router.push(`/${role}`);
  };

  return (
    <form onSubmit={handleLogin} className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="name@example.com"
          defaultValue="test@campus.edu"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" defaultValue="password" required />
      </div>
      <div className="grid gap-2">
        <Label>Role</Label>
        <RadioGroup
          defaultValue="student"
          className="grid grid-cols-3 gap-4"
          onValueChange={(value: Role) => setRole(value)}
        >
          <div>
            <RadioGroupItem value="student" id="student" className="peer sr-only" />
            <Label
              htmlFor="student"
              className={cn(
                "flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground",
                "peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              )}
            >
              Student
            </Label>
          </div>
          <div>
            <RadioGroupItem value="teacher" id="teacher" className="peer sr-only" />
            <Label
              htmlFor="teacher"
              className={cn(
                "flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground",
                "peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              )}
            >
              Teacher
            </Label>
          </div>
          <div>
            <RadioGroupItem value="admin" id="admin" className="peer sr-only" />
            <Label
              htmlFor="admin"
              className={cn(
                "flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground",
                "peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              )}
            >
              Admin
            </Label>
          </div>
        </RadioGroup>
      </div>
      <Button type="submit" className="w-full">
        Sign In
      </Button>
    </form>
  );
}
