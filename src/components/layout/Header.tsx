
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Leaf, LogOut } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';

export default function Header() {
  const pathname = usePathname();
  const { isFarmerLoggedIn, logoutFarmer } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logoutFarmer();
    router.push('/'); 
  };

  const baseNavItems = [
    { href: '/', label: 'उत्पादनहरू' },
    { href: '/trending-products', label: 'ट्रेन्डिङ' },
  ];

  const farmerNavItems = [
    { href: '/dashboard', label: 'ड्यासबोर्ड' },
    { href: '/price-suggestion', label: 'मूल्य सुझाव' },
  ];
  
  const guestNavItems = [
    { href: '/price-suggestion', label: 'मूल्य सुझाव' }, 
    { href: '/login', label: 'लगइन' },
    { href: '/register', label: 'दर्ता' },
  ];

  let navItems = [...baseNavItems];
  if (isFarmerLoggedIn) {
    navItems.push(...farmerNavItems);
  } else {
    navItems.push(...guestNavItems);
  }

  return (
    <header className="bg-primary shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2 text-primary-foreground hover:opacity-90 transition-opacity">
            <Leaf size={28} />
            <h1 className="text-2xl font-headline font-bold">हाम्रोकृषिबजार</h1>
          </Link>
          <nav className="flex items-center space-x-1 sm:space-x-2">
            {navItems.map((item) => (
              <Button key={item.label} variant="ghost" asChild
                className={cn(
                  "text-primary-foreground hover:bg-primary-foreground/10 focus:bg-primary-foreground/10 px-2 sm:px-3 py-1 text-sm sm:text-base",
                  pathname === item.href ? "bg-primary-foreground/20 font-semibold" : ""
                )}
              >
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}
            {isFarmerLoggedIn && (
              <Button 
                onClick={handleLogout} 
                variant="ghost" 
                className="text-primary-foreground hover:bg-primary-foreground/10 focus:bg-primary-foreground/10 px-2 sm:px-3 py-1 text-sm sm:text-base"
                aria-label="लगआउट"
              >
                <LogOut size={18} className="mr-1 sm:mr-2" />
                <span className="hidden sm:inline">लगआउट</span>
              </Button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
