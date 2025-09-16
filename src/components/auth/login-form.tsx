
"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useSession } from "@/hooks/use-session";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { setRole } = useSession();
  const [selectedRole, setSelectedRole] = React.useState<'student' | 'teacher' | 'admin'>("student");
  const [isLoading, setIsLoading] = React.useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock login behavior
    setTimeout(() => {
        if (selectedRole) {
            setRole(selectedRole);
            const route = `/${selectedRole}`;
            router.push(route);
            // We refresh the page to ensure all server components are re-rendered with the new role.
            router.refresh(); 
        } else {
             toast({
                variant: "destructive",
                title: "Login Failed",
                description: "Please select a role to continue.",
            });
        }
        setIsLoading(false);
    }, 500);
  };

  return (
    <form onSubmit={handleLogin} className="grid gap-6">
        <RadioGroup defaultValue="student" onValueChange={(value) => setSelectedRole(value as any)} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
                <RadioGroupItem value="student" id="student" className="peer sr-only" />
                <Label
                htmlFor="student"
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                Student
                </Label>
            </div>
             <div>
                <RadioGroupItem value="teacher" id="teacher" className="peer sr-only" />
                <Label
                htmlFor="teacher"
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                Teacher
                </Label>
            </div>
             <div>
                <RadioGroupItem value="admin" id="admin" className="peer sr-only" />
                <Label
                htmlFor="admin"
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                Admin
                </Label>
            </div>
        </RadioGroup>

        <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading && <Loader2 className="animate-spin mr-2" />}
            Sign In as {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}
        </Button>
    </form>
  );
}
