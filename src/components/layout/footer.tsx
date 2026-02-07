import React from 'react';
import { heroData } from '@/lib/data';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto max-w-7xl px-4 py-6 text-center text-sm text-muted-foreground sm:px-6 lg:px-8">
        <p>
          &copy; {new Date().getFullYear()} {heroData.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
