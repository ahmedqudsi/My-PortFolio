'use client';

import { contactData, heroData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Github, Linkedin } from 'lucide-react';
import Link from 'next/link';

export function Contact() {
  const linkedinProfile = heroData.socials.find(
    (social) => social.name === 'LinkedIn'
  );
  const githubProfile = heroData.socials.find(
    (social) => social.name === 'GitHub'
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
          <div className="mt-10 flex flex-wrap justify-center gap-4">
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
            {githubProfile && (
              <Button asChild size="lg" variant="outline">
                <Link
                  href={githubProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-2 h-5 w-5" />
                  Follow on GitHub
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
