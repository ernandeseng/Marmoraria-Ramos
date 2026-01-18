'use client';

import { Briefcase, CalendarDays, Layers } from 'lucide-react';
import AnimateWrapper from '@/components/animate-wrapper';
import AnimatedCounter from '@/components/animated-counter';

const stats = [
  {
    icon: <CalendarDays className="h-10 w-10 text-accent" />,
    value: 15,
    label: 'Anos de Experiência',
  },
  {
    icon: <Briefcase className="h-10 w-10 text-accent" />,
    value: 1200,
    label: 'Projetos Executados',
  },
  {
    icon: <Layers className="h-10 w-10 text-accent" />,
    value: 8500,
    label: 'm² de Materiais Instalados',
  },
];

export default function StatsSection() {
  return (
    <section className="py-20 lg:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 text-center">
          {stats.map((stat, index) => (
            <AnimateWrapper key={stat.label} delay={`${index * 50}ms`}>
              <div className="flex flex-col items-center">
                {stat.icon}
                <div className="mt-4 font-headline text-5xl font-bold text-white">
                  <AnimatedCounter to={stat.value} />+
                </div>
                <p className="mt-2 text-sm uppercase tracking-wider text-primary-foreground/70">{stat.label}</p>
              </div>
            </AnimateWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
