'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gem, Palette, Scaling } from 'lucide-react';
import AnimateWrapper from '@/components/animate-wrapper';
import React from 'react';

const differentiators = [
  {
    icon: <Gem className="h-10 w-10 text-accent" />,
    title: 'Materiais de Alta Qualidade',
    description: 'Trabalhamos com uma seleção premium de pedras nacionais e importadas, garantindo durabilidade e acabamento impecável.',
  },
  {
    icon: <Scaling className="h-10 w-10 text-accent" />,
    title: 'Soluções Personalizadas',
    description: 'Desenvolvemos projetos sob medida para atender às suas necessidades, transformando suas ideias em realidade com precisão.',
  },
  {
    icon: <Palette className="h-10 w-10 text-accent" />,
    title: 'Grande Variedade',
    description: 'Oferecemos um amplo catálogo de mármores, granitos e quartzos em diversas cores e padrões para todos os estilos de ambiente.',
  },
];

export default function DifferentiatorsSection() {
  return (
    <section className="relative py-20 lg:py-32 bg-secondary overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {differentiators.map((item, index) => (
            <AnimateWrapper key={item.title} delay={`${index * 50}ms`}>
              <Card
                onMouseMove={(e: React.MouseEvent<HTMLDivElement>) => {
                  const card = e.currentTarget;
                  const rect = card.getBoundingClientRect();
                  card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                  card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
                }}
                className="group relative text-center h-full transition-all duration-300 bg-card/80 backdrop-blur-sm border border-transparent hover:border-accent/20 hover:shadow-xl hover:-translate-y-1"
              >
                <div 
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: 'radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), rgba(212, 175, 55, 0.15), transparent 80%)'
                  }}
                />
                <div className="relative h-full">
                  <CardHeader className="flex flex-col items-center">
                    <div className="mb-4">{item.icon}</div>
                    <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </div>
              </Card>
            </AnimateWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
