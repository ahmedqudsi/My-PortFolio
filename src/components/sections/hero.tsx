import Link from 'next/link';
import Image from 'next/image';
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
          {heroData.profileImage && (
            <div className="mb-8 flex justify-center">
              <Image
                src={heroData.profileImage.imageUrl}
                alt={heroData.profileImage.description}
                width={128}
                height={128}
                className="h-32 w-32 rounded-full border-4 border-primary object-cover shadow-lg"
                data-ai-hint={heroData.profileImage.imageHint}
                priority
              />
            </div>
          )}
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
