
"use client";

import { useEffect, useState } from 'react';
import LoginForm from '@/components/auth/login-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CampusConnectLogo } from '@/components/icons/campus-connect-logo';

function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="mt-8 text-center text-sm text-muted-foreground">
      © {year} CampusConnect. All rights reserved.
    </footer>
  );
}


export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <CampusConnectLogo className="h-16 w-16 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">CampusConnect</CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          {isClient ? <LoginForm /> : null}
        </CardContent>
      </Card>
      <Footer />
    </main>
  );
}
