'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gem, Palette, Scaling } from 'lucide-react';
import AnimateWrapper from '@/components/animate-wrapper';
import React from 'react';
import { GlowEffect } from '@/components/ui/glow-effect';

const differentiators = [
  {
    icon: <Gem className="h-12 w-12 text-accent" />,
    title: 'Materiais de Alta Qualidade',
    description: 'Trabalhamos com uma seleção premium de pedras nacionais e importadas, garantindo durabilidade e acabamento impecável.',
  },
  {
    icon: <Scaling className="h-12 w-12 text-accent" />,
    title: 'Soluções Personalizadas',
    description: 'Desenvolvemos projetos sob medida para atender às suas necessidades, transformando suas ideias em realidade com precisão.',
  },
  {
    icon: <Palette className="h-12 w-12 text-accent" />,
    title: 'Grande Variedade',
    description: 'Oferecemos um amplo catálogo de mármores, granitos e quartzos em diversas cores e padrões para todos os estilos de ambiente.',
  },
];

export default function DifferentiatorsSection() {
  return (
    <section className="relative py-20 lg:py-32 bg-secondary overflow-hidden">
      <div className="container mx-auto px-4">
        <AnimateWrapper className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary">
            Nossos Diferenciais
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Estes são os pilares que sustentam a qualidade e a confiança em nosso trabalho, garantindo a sua satisfação.
          </p>
        </AnimateWrapper>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {differentiators.map((item, index) => (
            <AnimateWrapper key={item.title} delay={`${index * 30}ms`} className="relative group overflow-hidden rounded-lg">
               <GlowEffect
                colors={['hsl(var(--accent))', 'hsl(var(--primary))']}
                blur="stronger"
                scale={1.2}
                className="group-hover:scale-110 transition-transform duration-300"
                mode="rotate"
                duration={10}
              />
              <Card className="relative z-10 text-center h-full bg-card px-5 py-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <CardHeader className="flex flex-col items-center p-0">
                  <div className="mb-4">{item.icon}</div>
                  <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-4">
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            </AnimateWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
