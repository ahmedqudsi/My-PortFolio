'use client';

import { skillsData } from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const SkillCircle = ({ name, level }: { name: string; level: number }) => (
  <div className="group flex cursor-pointer flex-col items-center gap-4 text-center">
    <div
      className="relative flex h-32 w-32 items-center justify-center rounded-full transition-all duration-300 ease-in-out group-hover:scale-105 group-hover:shadow-[0_0_25px_0px] group-hover:shadow-accent/50"
      style={{
        background: `conic-gradient(hsl(var(--accent)) ${
          level * 3.6
        }deg, hsl(var(--muted)) ${level * 3.6}deg)`,
      }}
    >
      <div className="absolute flex h-[110px] w-[110px] items-center justify-center rounded-full bg-card">
        <span className="text-2xl font-bold text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {level}%
        </span>
      </div>
    </div>
    <p className="font-semibold text-foreground transition-colors duration-300 group-hover:text-accent">{name}</p>
  </div>
);

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            {skillsData.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            My technical toolbox and areas of expertise.
          </p>
        </div>

        <div className="mt-16 space-y-12">
          {skillsData.categories.map((category) => (
            <Card key={category.name} className="overflow-hidden bg-card/50">
              <CardHeader>
                <CardTitle className="text-center text-xl font-semibold text-primary sm:text-2xl">
                  {category.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 justify-items-center gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4">
                  {category.skills.map((skill) => (
                    <SkillCircle
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
