"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Leaf } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Products' },
  { href: '/price-suggestion', label: 'Price Suggestion' },
  { href: '/trending-products', label: 'Trending' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-primary shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2 text-primary-foreground hover:opacity-90 transition-opacity">
            <Leaf size={28} />
            <h1 className="text-2xl font-headline font-bold">HamroKrishiBazzar</h1>
          </Link>
          <nav className="flex space-x-2">
            {navItems.map((item) => (
              <Button key={item.label} variant="ghost" asChild
                className={cn(
                  "text-primary-foreground hover:bg-primary-foreground/10 focus:bg-primary-foreground/10",
                  pathname === item.href ? "bg-primary-foreground/20 font-semibold" : ""
                )}
              >
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
