
"use client";

import PageContainer from '@/components/shared/PageContainer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserPlus } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function RegisterPage() {
  return (
    <PageContainer>
      <div className="max-w-md mx-auto mt-10">
        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <UserPlus size={48} className="mx-auto text-primary mb-2" />
            <CardTitle className="font-headline text-3xl">Register</CardTitle>
            <CardDescription>Create your HamroKrishiBazzar account.</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="mb-4 text-muted-foreground">
              Farmer and Wholesaler registration will be available soon.
            </p>
            <p className="mb-6 text-muted-foreground">
              For now, you can simulate login as a farmer.
            </p>
            <Button asChild className="w-full max-w-xs">
              <Link href="/login">Go to Login</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
