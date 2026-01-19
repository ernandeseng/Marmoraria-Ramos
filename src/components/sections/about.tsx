'use client';

import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import AnimateWrapper from '@/components/animate-wrapper';
import { Carousel } from '@/components/media-carousel';

const strengths = [
  "Atendimento Personalizado",
  "Entrega no Prazo",
  "Garantia de Qualidade",
];

const slides = [
  <div key={1} className="relative aspect-[4/3] w-full h-full overflow-hidden rounded-md">
      <Image src="https://i.imgur.com/g3UM07l.jpeg" alt="Inauguração 1" fill className="object-cover" />
  </div>,
  <div key={2} className="relative aspect-[4/3] w-full h-full overflow-hidden rounded-md bg-black">
      <video src="https://i.imgur.com/KKAq6tx.mp4" controls playsInline className="w-full h-full object-contain" />
  </div>,
  <div key={3} className="relative aspect-[4/3] w-full h-full overflow-hidden rounded-md">
      <Image src="https://i.imgur.com/fM3tnqH.jpeg" alt="Fachada" fill className="object-cover" />
  </div>,
  <div key={4} className="relative aspect-[4/3] w-full h-full overflow-hidden rounded-md">
      <Image src="https://i.imgur.com/mKLKUkR.jpeg" alt="Equipe Marmoraria" fill className="object-cover" />
  </div>,
  <div key={5} className="relative aspect-[4/3] w-full h-full overflow-hidden rounded-md">
      <Image src="https://i.ibb.co/0R2pkmS4/Whats-App-Image-2026-01-19-at-10-01-46.jpg" alt="Detalhe de acabamento" fill className="object-cover" />
  </div>,
  <div key={6} className="relative aspect-[4/3] w-full h-full overflow-hidden rounded-md">
      <Image src="https://i.ibb.co/My4j789T/Whats-App-Image-2026-01-19-at-10-01-42.jpg" alt="Instalação de bancada" fill className="object-cover" />
  </div>,
  <div key={7} className="relative aspect-[4/3] w-full h-full overflow-hidden rounded-md">
      <Image src="https://i.ibb.co/nqwB8yHh/Whats-App-Image-2026-01-19-at-10-01-54.jpg" alt="Pedra sendo cortada" fill className="object-cover" />
  </div>,
  <div key={8} className="relative aspect-[4/3] w-full h-full overflow-hidden rounded-md bg-black">
      <video src="https://i.imgur.com/qKOBhHW.mp4" controls playsInline className="w-full h-full object-contain" />
  </div>,
];


export default function AboutSection() {
  return (
    <section id="sobre" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimateWrapper delay="100ms">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary">
                Quem Somos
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
          <AnimateWrapper>
             <Carousel slides={slides} options={{ loop: true }} />
          </AnimateWrapper>
        </div>
      </div>
    </section>
  );
}
