import { achievementsData } from '@/lib/data';
import { Trophy } from 'lucide-react';

export function Achievements() {
  return (
    <section id="achievements" className="bg-card py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            {achievementsData.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Milestones and recognitions from my journey.
          </p>
        </div>

        <div className="mt-16 flow-root">
          <div className="-my-8 divide-y divide-border">
            {achievementsData.achievements.map((achievement) => (
              <div key={achievement.title} className="py-8">
                <div className="group flex cursor-pointer items-start gap-x-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 transition-all duration-300 ease-in-out group-hover:scale-110 group-hover:bg-accent">
                    <achievement.icon
                      className="h-6 w-6 text-primary transition-colors duration-300 group-hover:text-accent-foreground"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold leading-6 text-primary transition-colors duration-300 group-hover:text-accent">
                      {achievement.title}
                    </h3>
                    <p className="mt-1 text-base text-muted-foreground">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
