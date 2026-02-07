'use client';

import { contactData, heroData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Linkedin } from 'lucide-react';
import Link from 'next/link';

export function Contact() {
  const linkedinProfile = heroData.socials.find(
    (social) => social.name === 'LinkedIn'
  );

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            {contactData.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {contactData.description}
          </p>
          <div className="mt-10 flex justify-center">
            {linkedinProfile && (
              <Button asChild size="lg">
                <Link
                  href={linkedinProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="mr-2 h-5 w-5" />
                  Connect on LinkedIn
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
