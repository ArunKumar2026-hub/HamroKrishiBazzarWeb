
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
      return null; 
  }

  return (
    <PageContainer>
      <div className="max-w-md mx-auto mt-10">
        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <LogIn size={48} className="mx-auto text-primary mb-2" />
            <CardTitle className="font-headline text-3xl">किसान लगइन</CardTitle>
            <CardDescription>आफ्नो किसान ड्यासबोर्ड पहुँच गर्नुहोस्।</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <p className="mb-6 text-center text-muted-foreground">
              प्रदर्शन उद्देश्यका लागि, किसानको रूपमा लग इन गर्न तल क्लिक गर्नुहोस्।
            </p>
            <Button onClick={handleLogin} className="w-full max-w-xs">
              किसानको रूपमा लगइन गर्नुहोस्
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
