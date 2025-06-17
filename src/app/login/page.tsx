
"use client";

import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import PageContainer from '@/components/shared/PageContainer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LogIn } from 'lucide-react';

export default function LoginPage() {
  const { loginAsFarmer, isFarmerLoggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isFarmerLoggedIn) {
      router.push('/dashboard'); 
    }
  }, [isFarmerLoggedIn, router]);

  const handleLogin = () => {
    loginAsFarmer();
    router.push('/dashboard');
  };

  if (isFarmerLoggedIn) {
      return null; // Avoid rendering login page if already logged in and redirecting
  }

  return (
    <PageContainer>
      <div className="max-w-md mx-auto mt-10">
        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <LogIn size={48} className="mx-auto text-primary mb-2" />
            <CardTitle className="font-headline text-3xl">Farmer Login</CardTitle>
            <CardDescription>Access your farmer dashboard.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <p className="mb-6 text-center text-muted-foreground">
              For demonstration purposes, click below to log in as a farmer.
            </p>
            <Button onClick={handleLogin} className="w-full max-w-xs">
              Login as Farmer
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
