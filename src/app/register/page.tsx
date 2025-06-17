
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
            <CardTitle className="font-headline text-3xl">दर्ता गर्नुहोस्</CardTitle>
            <CardDescription>आफ्नो हाम्रोकृषिबजार खाता सिर्जना गर्नुहोस्।</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="mb-4 text-muted-foreground">
              किसान र थोक बिक्रेता दर्ता चाँडै उपलब्ध हुनेछ।
            </p>
            <p className="mb-6 text-muted-foreground">
              अहिलेको लागि, तपाईं किसानको रूपमा लगइन गर्न सक्नुहुन्छ।
            </p>
            <Button asChild className="w-full max-w-xs">
              <Link href="/login">लगइनमा जानुहोस्</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
