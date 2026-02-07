'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { navLinks, heroData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { BrainCircuit, Menu, X } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

export function Header() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState(false);
  const sectionsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    sectionsRef.current = Array.from(
      document.querySelectorAll('section[id]')
    );

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      let currentSection = '';
      sectionsRef.current.forEach((section) => {
        if (section.offsetTop <= window.scrollY + 100) {
          currentSection = section.id;
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = (
    <>
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
              activeSection === link.href.substring(1)
                ? 'bg-accent text-accent-foreground'
                : 'text-muted-foreground'
            )}
          >
            {link.name}
          </Link>
        </li>
      ))}
    </>
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled ? 'border-b bg-background/80 backdrop-blur-sm' : 'bg-background'
      )}
    >
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <BrainCircuit className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold text-primary">Ahmed Qudsi</span>
        </Link>

        <nav className="hidden md:block">
          <ul className="flex items-center space-x-2">{navItems}</ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild>
            <Link href={heroData.cta.href}>
              {heroData.cta.text}
              <BrainCircuit className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex h-full flex-col">
                  <div className="flex items-center justify-between border-b pb-4">
                     <Link href="/" className="flex items-center gap-2">
                      <BrainCircuit className="h-6 w-6 text-primary" />
                      <span className="text-lg font-bold text-primary">Ahmed Qudsi</span>
                    </Link>
                    <SheetClose asChild>
                       <Button variant="ghost" size="icon">
                        <X className="h-5 w-5" />
                         <span className="sr-only">Close menu</span>
                       </Button>
                    </SheetClose>
                  </div>
                  <ul className="mt-8 flex flex-col space-y-4">
                    {navLinks.map((link) => (
                       <li key={link.href}>
                         <SheetClose asChild>
                          <Link
                            href={link.href}
                            className={cn(
                              'block rounded-md px-3 py-2 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
                              activeSection === link.href.substring(1)
                                ? 'bg-accent text-accent-foreground'
                                : 'text-muted-foreground'
                            )}
                          >
                            {link.name}
                          </Link>
                         </SheetClose>
                       </li>
                    ))}
                  </ul>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
