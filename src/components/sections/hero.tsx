import Link from 'next/link';
import Image from 'next/image';
import { heroData } from '@/lib/data';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section id="hero" className="bg-card py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 md:grid-cols-3">
          {heroData.profileImage && (
            <div className="flex justify-center md:col-span-1">
              <Image
                src={heroData.profileImage.imageUrl}
                alt={heroData.profileImage.description}
                width={256}
                height={256}
                className="h-48 w-48 rounded-full border-4 border-primary object-cover shadow-lg md:h-64 md:w-64"
                data-ai-hint={heroData.profileImage.imageHint}
                priority
              />
            </div>
          )}
          <div className="text-center md:col-span-2 md:text-left">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl">
              {heroData.name}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground sm:text-xl">
              {heroData.title}
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-base text-foreground/80 sm:text-lg md:mx-0">
              {heroData.bio}
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-4 md:justify-start">
              {heroData.socials.map((social) => (
                <Button
                  key={social.name}
                  asChild
                  variant="ghost"
                  size="icon"
                  aria-label={social.name}
                >
                  <Link
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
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
