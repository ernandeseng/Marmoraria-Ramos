'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Layers, Waves, DraftingCompass, CookingPot, Bath, DoorOpen } from 'lucide-react';
import AnimateWrapper from '@/components/animate-wrapper';

const services = [
  {
    icon: <Bath className="h-10 w-10 text-accent" />,
    title: 'Pias e Lavatórios',
    description: 'Fabricamos pias e lavatórios sob medida, combinando funcionalidade e design para cozinhas e banheiros.',
  },
  {
    icon: <CookingPot className="h-10 w-10 text-accent" />,
    title: 'Ilhas e Balcões',
    description: 'Criamos ilhas e balcões que se tornam o centro das atenções em cozinhas e áreas gourmet.',
  },
  {
    icon: <Waves className="h-10 w-10 text-accent" />,
    title: 'Bordas de Piscinas',
    description: 'Desenvolvemos bordas de piscinas seguras, elegantes e resistentes às condições climáticas.',
  },
  {
    icon: <DoorOpen className="h-10 w-10 text-accent" />,
    title: 'Soleiras e Pingadeiras',
    description: 'Acabamentos essenciais como soleiras e pingadeiras que protegem e embelezam portas e janelas.',
  },
  {
    icon: <Layers className="h-10 w-10 text-accent" />,
    title: 'Revestimentos',
    description: 'Oferecemos revestimentos de mármore e granito para pisos e paredes, trazendo luxo para qualquer ambiente.',
  },
  {
    icon: <DraftingCompass className="h-10 w-10 text-accent" />,
    title: 'Projetos Especiais',
    description: 'Realizamos qualquer projeto que envolva a beleza e a versatilidade dos mármores e granitos.',
  },
];

export default function ServicesSection() {
  return (
    <section id="servicos" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <AnimateWrapper className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary">
            Nossos Serviços
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            Oferecemos soluções completas em mármore e granito, desde a fabricação até a instalação. Cuidamos de cada detalhe para garantir um resultado impecável em seu projeto.
          </p>
        </AnimateWrapper>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimateWrapper key={service.title} delay={`${index * 100}ms`}>
              <Card className="text-center h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-card">
                <CardHeader className="flex flex-col items-center">
                  <div className="mb-4 p-4 bg-accent/10 rounded-full">
                    {service.icon}
                  </div>
                  <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            </AnimateWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
