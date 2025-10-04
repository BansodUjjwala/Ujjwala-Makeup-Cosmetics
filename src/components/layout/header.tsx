"use client";

import Link from 'next/link';
import { Badge, Heart, Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const mainNavLinks = [
  { href: '/products', label: 'Shop All' },
  { href: '/products?category=Makeup', label: 'Makeup' },
  { href: '/products?category=Skincare', label: 'Skincare' },
  { href: '/products?category=Haircare', label: 'Haircare' },
  { href: '/products?category=Perfumes', label: 'Perfumes' },
];

export default function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-sm bg-card p-0">
                <div className="flex h-full flex-col">
                    <div className="flex items-center justify-between p-4 border-b">
                        <Link href="/" className="text-2xl font-headline" onClick={() => setIsSheetOpen(false)}>
                            UMC
                        </Link>
                        <SheetClose asChild>
                            <Button variant="ghost" size="icon">
                                <X className="h-6 w-6" />
                                <span className="sr-only">Close menu</span>
                            </Button>
                        </SheetClose>
                    </div>
                    <div className="p-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input placeholder="Search products..." className="pl-10" />
                      </div>
                    </div>
                    <nav className="flex flex-col gap-2 p-4">
                      {mainNavLinks.map(({ href, label }) => (
                        <SheetClose key={href} asChild>
                          <Link
                            href={href}
                            className={cn(
                              'text-lg font-medium text-foreground/80 transition-colors hover:text-primary p-2 rounded-md',
                              pathname === href && 'text-primary bg-primary/10'
                            )}
                          >
                            {label}
                          </Link>
                        </SheetClose>
                      ))}
                    </nav>
                </div>
            </SheetContent>
          </Sheet>

          <Link href="/" className="hidden md:block text-2xl font-headline">
            Ujjwala MakeUp & Cosmetics
          </Link>
           <Link href="/" className="md:hidden text-2xl font-headline">
            UMC
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {mainNavLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'text-sm font-medium text-foreground/60 transition-colors hover:text-primary',
                pathname === href && 'text-primary'
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden md:block w-48 lg:w-64">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-10 h-9" />
              </div>
          </div>
          <Button variant="ghost" size="icon" className="relative md:hidden">
            <Search className="h-6 w-6" />
            <span className="sr-only">Search</span>
          </Button>

          <Button variant="ghost" size="icon" asChild className="relative">
            <Link href="/profile/wishlist">
              <Heart className="h-6 w-6" />
              <span className="sr-only">Wishlist</span>
              <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">2</div>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild className="relative">
            <Link href="/cart">
              <ShoppingCart className="h-6 w-6" />
              <span className="sr-only">Cart</span>
              <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">3</div>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/login">
              <User className="h-6 w-6" />
              <span className="sr-only">Login</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
