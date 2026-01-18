"use client";

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import AnimateWrapper from '@/components/animate-wrapper';

const categories = ["Todas", "Cozinhas", "Banheiros", "Áreas Externas", "Detalhes"];

const projects = [
  { id: 'project-kitchen-1', category: 'Cozinhas', src: PlaceHolderImages.find(p => p.id === 'project-kitchen-1')?.imageUrl!, alt: 'Cozinha moderna com ilha de mármore', hint: 'modern kitchen' },
  { id: 'project-bathroom-1', category: 'Banheiros', src: PlaceHolderImages.find(p => p.id === 'project-bathroom-1')?.imageUrl!, alt: 'Banheiro com pia de granito', hint: 'marble bathroom' },
  { id: 'project-exterior-1', category: 'Áreas Externas', src: PlaceHolderImages.find(p => p.id === 'project-exterior-1')?.imageUrl!, alt: 'Borda de piscina em pedra', hint: 'poolside granite' },
  { id: 'project-details-1', category: 'Detalhes', src: PlaceHolderImages.find(p => p.id === 'project-details-1')?.imageUrl!, alt: 'Detalhe de acabamento em mármore', hint: 'marble detail' },
  { id: 'project-kitchen-2', category: 'Cozinhas', src: PlaceHolderImages.find(p => p.id === 'project-kitchen-2')?.imageUrl!, alt: 'Bancada de granito em cozinha', hint: 'granite countertop' },
  { id: 'project-bathroom-2', category: 'Banheiros', src: PlaceHolderImages.find(p => p.id === 'project-bathroom-2')?.imageUrl!, alt: 'Banheiro elegante com detalhes em pedra', hint: 'elegant bathroom' },
  { id: 'project-exterior-2', category: 'Áreas Externas', src: PlaceHolderImages.find(p => p.id === 'project-exterior-2')?.imageUrl!, alt: 'Área gourmet com bancada de pedra', hint: 'outdoor kitchen' },
  { id: 'project-details-2', category: 'Detalhes', src: PlaceHolderImages.find(p => p.id === 'project-details-2')?.imageUrl!, alt: 'Textura de pedra natural', hint: 'stone texture' },
  { id: 'project-kitchen-3', category: 'Cozinhas', src: PlaceHolderImages.find(p => p.id === 'project-kitchen-3')?.imageUrl!, alt: 'Cozinha de luxo', hint: 'luxury kitchen' },
  { id: 'project-bathroom-3', category: 'Banheiros', src: PlaceHolderImages.find(p => p.id === 'project-bathroom-3')?.imageUrl!, alt: 'Pia moderna em banheiro', hint: 'modern sink' },
  { id: 'project-kitchen-4', category: 'Cozinhas', src: PlaceHolderImages.find(p => p.id === 'project-kitchen-4')?.imageUrl!, alt: 'Mármore escuro em cozinha', hint: 'dark marble' },
  { id: 'project-bathroom-4', category: 'Banheiros', src: PlaceHolderImages.find(p => p.id === 'project-bathroom-4')?.imageUrl!, alt: 'Banheiro minimalista', hint: 'minimalist bathroom' },
];

export default function ProjectsGallery() {
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filteredProjects = activeCategory === "Todas"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projetos" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <AnimateWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary text-center">Nossos Projetos</h2>
        </AnimateWrapper>
        
        <AnimateWrapper delay="150ms">
          <div className="flex justify-center flex-wrap gap-2 mt-8">
            {categories.map(category => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  activeCategory === category && "bg-primary text-primary-foreground",
                  "transition-colors"
                )}
              >
                {category}
              </Button>
            ))}
          </div>
        </AnimateWrapper>

        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {filteredProjects.map((project) => (
            <AnimateWrapper key={project.id}>
              <div
                className="relative overflow-hidden rounded-lg shadow-md cursor-pointer group"
                onClick={() => setLightboxImage(project.src)}
              >
                <Image
                  src={project.src}
                  alt={project.alt}
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                  data-ai-hint={project.hint}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </AnimateWrapper>
          ))}
        </div>
      </div>

      <Dialog open={!!lightboxImage} onOpenChange={() => setLightboxImage(null)}>
        <DialogContent className="max-w-4xl p-0 border-0 bg-transparent">
          {lightboxImage && (
            <Image
              src={lightboxImage}
              alt="Imagem do projeto em tela cheia"
              width={1200}
              height={800}
              className="w-full h-auto object-contain rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
