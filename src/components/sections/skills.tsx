'use client';

import { skillsData } from '@/lib/data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';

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
      <div className="absolute flex h-[110px] w-[110px] items-center justify-center rounded-full bg-card transition-colors duration-300 group-hover:bg-card/80">
        <div className="absolute flex h-full w-full items-center justify-center rounded-full opacity-100 transition-opacity duration-300 group-hover:opacity-0">
          <span className="max-w-[100px] px-2 font-semibold text-foreground">
            {name}
          </span>
        </div>
        <div className="absolute flex h-full w-full items-center justify-center rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="text-3xl font-bold text-primary">{level}%</span>
        </div>
      </div>
    </div>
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

        <div className="mt-16 flex justify-center">
          <Tabs
            defaultValue={skillsData.categories[0].name}
            className="w-full max-w-5xl"
          >
            <div className="flex justify-center">
              <TabsList className="grid w-full max-w-3xl grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
                {skillsData.categories.map((category) => (
                  <TabsTrigger
                    key={category.name}
                    value={category.name}
                    className="text-xs sm:text-sm"
                  >
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            {skillsData.categories.map((category) => (
              <TabsContent key={category.name} value={category.name}>
                <Card className="mt-6 border-none bg-transparent shadow-none">
                  <CardContent className="p-2 sm:p-6">
                    <div className="grid grid-cols-2 justify-items-center gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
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
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
