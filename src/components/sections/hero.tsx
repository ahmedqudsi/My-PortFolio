import Link from 'next/link';
import { heroData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { BrainCircuit } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="hero"
      className="bg-card py-20 sm:py-28"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary sm:text-6xl">
            {heroData.name}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground sm:text-xl">
            {heroData.title}
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-base text-foreground/80 sm:text-lg">
            {heroData.bio}
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button asChild size="lg">
              <Link href={heroData.cta.href}>
                <BrainCircuit className="-ml-1 mr-2 h-5 w-5" />
                {heroData.cta.text}
              </Link>
            </Button>
            <div className="flex gap-x-4">
              {heroData.socials.map((social) => (
                <Button
                  key={social.name}
                  asChild
                  variant="ghost"
                  size="icon"
                  aria-label={social.name}
                >
                  <Link href={social.url} target="_blank" rel="noopener noreferrer">
                    <social.icon className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
