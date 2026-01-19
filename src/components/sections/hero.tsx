'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Header from '@/components/layout/header';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center text-center text-white overflow-hidden">
      <Header />
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex flex-col items-center p-5 pt-24 md:pt-5">
        <div className="mb-6 animate-logo-fade-in">
          <div className="animate-logo-float">
            <div className="relative w-[150px] h-[150px] md:w-[250px] md:h-[250px] overflow-hidden drop-shadow-[0_8px_24px_rgba(0,0,0,0.4)] rounded-xl">
                <Image
                    src="https://i.imgur.com/fVIabBa.jpeg"
                    alt="Marmoraria Ramos Logo"
                    fill
                    priority
                    className="object-cover"
                />
            </div>
          </div>
        </div>
        <div className="overflow-hidden">
          <h1 className="font-headline text-[36px] sm:text-[42px] md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight animate-fade-in-up [animation-delay:0.1s]">
            Elegância e Qualidade
          </h1>
        </div>
        <div className="overflow-hidden">
          <h1 className="font-headline text-[36px] sm:text-[42px] md:text-6xl lg:text-7xl font-light tracking-tight leading-tight animate-fade-in-up [animation-delay:0.2s]">
            em Mármore e Granito
          </h1>
        </div>
        <div className="overflow-hidden mt-4">
          <p className="max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-neutral-200 animate-fade-in-up [animation-delay:0.3s]">
            Ampla variedade de materiais naturais e industrializados para transformar seus ambientes. Na Marmoraria Ramos, nosso compromisso é com a sua satisfação.
          </p>
        </div>
        <div className="mt-8 w-full flex justify-center animate-fade-in-up [animation-delay:0.4s]">
          <Button size="lg" asChild className="w-full max-w-[300px] h-[50px] text-base bg-accent text-accent-foreground hover:bg-accent/90 transform hover:scale-105 transition-transform duration-300">
            <a href="#contato">SOLICITAR ORÇAMENTO</a>
          </Button>
        </div>
      </div>
       <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.3s ease-out forwards;
          opacity: 0;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-logo-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
          opacity: 0;
        }

        @keyframes logo-float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-12px);
          }
        }
        .animate-logo-float {
          animation: logo-float 5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
