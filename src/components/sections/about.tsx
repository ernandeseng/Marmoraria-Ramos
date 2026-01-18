'use client';

import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AnimateWrapper from '@/components/animate-wrapper';

const strengths = [
  "Atendimento Personalizado",
  "Entrega no Prazo",
  "Garantia de Qualidade",
];

export default function AboutSection() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-image');

  return (
    <section id="sobre" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimateWrapper>
            <div className="relative aspect-square lg:aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
              {aboutImage && (
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={aboutImage.imageHint}
                />
              )}
            </div>
          </AnimateWrapper>
          <AnimateWrapper delay="200ms">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary">
                Transforme Seus Ambientes com Qualidade e Sofisticação
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Na Marmoraria Ramos, unimos tradição e inovação para criar peças únicas em mármore, granito e quartzo. Com anos de experiência, nossa equipe é dedicada a oferecer o melhor acabamento, cumprir rigorosamente os prazos e garantir a total satisfação após a instalação.
              </p>
              <ul className="mt-6 space-y-3">
                {strengths.map((strength) => (
                  <li key={strength} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                    <span className="font-medium">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateWrapper>
        </div>
      </div>
    </section>
  );
}
