
"use client";

import { useEffect, useState } from 'react';
import LoginForm from '@/components/auth/login-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProjectLogo } from '@/components/icons/project-logo';

function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    // This hook ensures the year is only rendered on the client, preventing hydration mismatch.
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="mt-8 text-center text-sm text-muted-foreground">
      © {year} Campus Connect. All rights reserved.
    </footer>
  );
}


export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // This ensures that child components that cause hydration issues
    // are only rendered on the client.
    setIsClient(true);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <ProjectLogo className="h-16 w-16 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">Campus Connect</CardTitle>
          <CardDescription>Select your role to sign in</CardDescription>
        </CardHeader>
        <CardContent>
          {isClient && <LoginForm />}
        </CardContent>
      </Card>
      {isClient && <Footer />}
    </main>
  );
}
