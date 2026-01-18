'use client';

import { LogoCloud } from "@/components/ui/logo-cloud-4";
import AnimateWrapper from '@/components/animate-wrapper';

const logos = [
  {
    src: "https://i.imgur.com/IoO1XWC.jpeg",
    alt: "Basso",
  },
  {
    src: "https://i.imgur.com/gYxs9wc.jpeg",
    alt: "LVS",
  },
  {
    src: "https://i.imgur.com/ORMotKq.jpeg",
    alt: "Perez",
  },
  {
    src: "https://i.imgur.com/NEsO0SS.jpeg",
    alt: "Construmat",
  },
  {
    src: "https://i.imgur.com/23sD7ft.jpeg",
    alt: "Technistone",
  },
];

export default function BrandsSlider() {
  return (
    <section id="clientes" className="py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 text-center">
        <AnimateWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary">
            Clientes que Confiam em Nosso Trabalho
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Temos o orgulho de ter colaborado com uma variedade de clientes e parceiros para entregar projetos de excelência.
          </p>
        </AnimateWrapper>
        <AnimateWrapper className="mt-12" delay="100ms">
           <LogoCloud logos={logos} />
        </AnimateWrapper>
      </div>
    </section>
  );
}
