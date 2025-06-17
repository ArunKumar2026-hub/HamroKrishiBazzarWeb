
"use client";

import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import PageContainer from '@/components/shared/PageContainer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LayoutDashboard } from 'lucide-react';

export default function DashboardPage() {
  const { isFarmerLoggedIn, logoutFarmer } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isFarmerLoggedIn) {
      router.push('/login');
    }
  }, [isFarmerLoggedIn, router]);

  if (!isFarmerLoggedIn) {
    return null; 
  }

  const handleLogout = () => {
    logoutFarmer();
    router.push('/'); 
  };

  return (
    <PageContainer>
      <Card className="max-w-lg mx-auto mt-10 shadow-xl">
        <CardHeader className="text-center">
          <LayoutDashboard size={48} className="mx-auto text-primary mb-2" />
          <CardTitle className="font-headline text-3xl">किसान ड्यासबोर्ड</CardTitle>
          <CardDescription>आफ्ना उत्पादनहरू व्यवस्थापन गर्नुहोस् र आफ्नो बिक्री हेर्नुहोस्।</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-center mb-6">स्वागत छ, किसान!</p>
          <div className="space-y-4">
            <Card className="bg-card/50">
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2">मेरा उत्पादनहरू</h3>
                <p className="text-sm text-muted-foreground mb-3">आफ्ना उत्पादन सूचीहरू हेर्नुहोस्, थप्नुहोस्, वा सम्पादन गर्नुहोस्।</p>
                <Button variant="outline" className="w-full" onClick={() => alert("उत्पादन व्यवस्थापन चाँडै आउँदैछ!")}>उत्पादनहरू व्यवस्थापन गर्नुहोस्</Button>
              </CardContent>
            </Card>
            <Card className="bg-card/50">
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2">मेरा अर्डरहरू</h3>
                <p className="text-sm text-muted-foreground mb-3">आगमन अर्डर र बिक्री ट्र्याक गर्नुहोस्।</p>
                <Button variant="outline" className="w-full" onClick={() => alert("अर्डर ट्र्याकिङ चाँडै आउँदैछ!")}>अर्डरहरू हेर्नुहोस्</Button>
              </CardContent>
            </Card>
          </div>
          <Button onClick={handleLogout} variant="destructive" className="mt-8 w-full">
            लगआउट
          </Button>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
