import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';

export const Header: React.FC = () => {
  return (
    <header className="h-14 border-b border-border bg-surface px-6 flex items-center justify-between sticky top-0 z-40">
      <Link href="/" className="hover:opacity-90 transition-opacity">
        <Logo />
      </Link>
      <nav className="flex items-center space-x-6 text-sm font-medium">
        <Link href="/certifications" className="text-muted-foreground hover:text-foreground">
          Certifications
        </Link>
        <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">
          Dashboard
        </Link>
        <Link href="/settings" className="text-muted-foreground hover:text-foreground">
          Settings
        </Link>
      </nav>
    </header>
  );
};