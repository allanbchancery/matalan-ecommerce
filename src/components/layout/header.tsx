'use client';

import Link from 'next/link';
import { ShoppingBagIcon, UserIcon, SearchIcon, MenuIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-primary">Matalan</div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/women" className="text-sm font-medium hover:text-primary transition-colors">
              Women
            </Link>
            <Link href="/men" className="text-sm font-medium hover:text-primary transition-colors">
              Men
            </Link>
            <Link href="/kids" className="text-sm font-medium hover:text-primary transition-colors">
              Kids
            </Link>
            <Link href="/home" className="text-sm font-medium hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/beauty" className="text-sm font-medium hover:text-primary transition-colors">
              Beauty
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            {/* Search */}
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <SearchIcon className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>

            {/* Account */}
            <Button variant="ghost" size="icon">
              <UserIcon className="h-5 w-5" />
              <span className="sr-only">Account</span>
            </Button>

            {/* Basket */}
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingBagIcon className="h-5 w-5" />
              <span className="sr-only">Shopping basket</span>
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center">
                0
              </span>
            </Button>

            {/* Mobile menu */}
            <Button variant="ghost" size="icon" className="md:hidden">
              <MenuIcon className="h-5 w-5" />
              <span className="sr-only">Menu</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
