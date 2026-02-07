import { experienceData } from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            {experienceData.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            My professional journey and key contributions.
          </p>
        </div>

        <div className="mt-12">
          <Card className="mx-auto max-w-3xl overflow-hidden shadow-lg transition-shadow duration-300 hover:shadow-xl">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl font-bold text-primary">
                    {experienceData.role}
                  </CardTitle>
                  <CardDescription className="mt-1 text-base">
                    at {experienceData.company}
                  </CardDescription>
                </div>
                <div className="flex-shrink-0 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  {experienceData.duration}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-foreground/80">{experienceData.description}</p>
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">
                  Key Contributions:
                </h4>
                <ul className="space-y-2">
                  {experienceData.contributions.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
