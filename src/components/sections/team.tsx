'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AnimateWrapper from '@/components/animate-wrapper';

export default function TeamSection() {
  const teamImage = PlaceHolderImages.find(img => img.id === 'team-image');

  return (
    <section id="equipe" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimateWrapper>
            <div className="relative aspect-square lg:aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
              {teamImage && (
                <Image
                  src={teamImage.imageUrl}
                  alt={teamImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={teamImage.imageHint}
                />
              )}
            </div>
          </AnimateWrapper>
          <AnimateWrapper delay="100ms">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary">
                Nossa Equipe
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Contamos com equipe multidisciplinar com muita experiência e com equipamentos de ponta. Nosso time é dedicado a transformar seu projeto em realidade com a máxima qualidade e precisão, garantindo um acabamento impecável em cada detalhe.
              </p>
            </div>
          </AnimateWrapper>
        </div>
      </div>
    </section>
  );
}
