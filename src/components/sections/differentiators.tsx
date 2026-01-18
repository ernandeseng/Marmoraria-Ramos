'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gem, Palette, Scaling } from 'lucide-react';
import AnimateWrapper from '@/components/animate-wrapper';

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
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {differentiators.map((item, index) => (
            <AnimateWrapper key={item.title} delay={`${index * 50}ms`}>
              <Card className="text-center h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-card/60 backdrop-blur-sm border-white/10 hover:border-accent/30">
                <CardHeader className="flex flex-col items-center">
                  <div className="mb-4">{item.icon}</div>
                  <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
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
