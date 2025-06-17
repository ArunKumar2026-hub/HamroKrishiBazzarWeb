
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
          <CardTitle className="font-headline text-3xl">Farmer Dashboard</CardTitle>
          <CardDescription>Manage your products and view your sales.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-center mb-6">Welcome, Farmer!</p>
          <div className="space-y-4">
            <Card className="bg-card/50">
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2">My Products</h3>
                <p className="text-sm text-muted-foreground mb-3">View, add, or edit your product listings.</p>
                <Button variant="outline" className="w-full" onClick={() => alert("Product management coming soon!")}>Manage Products</Button>
              </CardContent>
            </Card>
            <Card className="bg-card/50">
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2">My Orders</h3>
                <p className="text-sm text-muted-foreground mb-3">Track incoming orders and sales.</p>
                <Button variant="outline" className="w-full" onClick={() => alert("Order tracking coming soon!")}>View Orders</Button>
              </CardContent>
            </Card>
          </div>
          <Button onClick={handleLogout} variant="destructive" className="mt-8 w-full">
            Logout
          </Button>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
