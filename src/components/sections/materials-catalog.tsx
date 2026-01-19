'use client';

import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AnimateWrapper from '@/components/animate-wrapper';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const materialsData = [
  {
    category: 'Granitos',
    description: 'Conhecidos por sua durabilidade e resistência, os granitos são ideais para áreas de alto tráfego e superfícies que exigem grande robustez, combinando beleza natural e funcionalidade.',
    items: [
        { id: 'granite-branco-itaunas', name: 'Branco Itaunas' },
        { id: 'granite-preto-sao-gabriel', name: 'Preto São Gabriel' },
        { id: 'granite-arabesco', name: 'Arabesco' },
        { id: 'granite-verde-ubatuba', name: 'Verde Ubatuba' },
        { id: 'granite-cinza-andorinha', name: 'Cinza Andorinha' },
    ]
  },
  {
    category: 'Mármores',
    description: 'Famosos por sua beleza clássica e atemporal, os mármores oferecem sofisticação e luxo, ideais para bancadas, pisos e revestimentos.',
    items: [
        { id: 'marble-carrara', name: 'Carrara' },
        { id: 'marble-calacatta', name: 'Calacatta' },
        { id: 'marble-botticino', name: 'Botticino' },
        { id: 'marble-marrom-imperial', name: 'Marrom Imperial' },
        { id: 'marble-travertino-turco-bruto', name: 'Travertino Turco Bruto' },
        { id: 'marble-parana', name: 'Paraná' },
        { id: 'marble-crema-marfil', name: 'Crema Marfil' },
    ]
  }
];


function MaterialGrid({ items }: { items: { id: string; name: string }[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
      {items.map((material, index) => {
        const image = PlaceHolderImages.find(p => p.id === material.id);
        if (!image) return null;
        return (
          <AnimateWrapper key={material.id} delay={`${index * 30}ms`}>
            <Card className="overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 rounded-lg">
              <CardContent className="p-0">
                <div className="aspect-[3/4] relative">
                  <Image
                    src={image.imageUrl}
                    alt={material.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={image.imageHint}
                  />
                   <div className="absolute inset-x-0 bottom-0 bg-black/50 p-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white font-semibold text-sm">{material.name}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimateWrapper>
        );
      })}
    </div>
  );
}

export default function MaterialsCatalog() {
  return (
    <section id="catalogo" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <AnimateWrapper className="text-left mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary">Nosso Catálogo</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            As rochas da Marmoraria Ramos são de qualidade excepcional. Confira nosso catálogo e faça a sua escolha. Deixe-nos proporcionar a você conforto e requinte.
          </p>
        </AnimateWrapper>

        <Accordion type="single" collapsible defaultValue={materialsData[0].category} className="w-full space-y-6">
          {materialsData.map((materialCategory) => (
            <AccordionItem value={materialCategory.category} key={materialCategory.category} className="border rounded-lg bg-card overflow-hidden">
              <AnimateWrapper>
                <AccordionTrigger className="font-headline text-xl md:text-2xl font-semibold text-primary hover:no-underline p-6">
                  {materialCategory.category}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <p className="max-w-3xl text-muted-foreground">{materialCategory.description}</p>
                  <div className="mt-8">
                    <MaterialGrid items={materialCategory.items} />
                  </div>
                </AccordionContent>
              </AnimateWrapper>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
