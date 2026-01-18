"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import AnimateWrapper from '@/components/animate-wrapper';

const projects = [
  { id: 'project-1', src: 'https://i.imgur.com/uBv1SUg.jpeg', alt: 'Projeto de marmoraria 1', hint: 'marble project' },
  { id: 'project-2', src: 'https://i.imgur.com/6xHvyGU.jpeg', alt: 'Projeto de marmoraria 2', hint: 'granite project' },
  { id: 'project-3', src: 'https://i.imgur.com/U9l4ALS.jpeg', alt: 'Projeto de marmoraria 3', hint: 'stone project' },
  { id: 'project-4', src: 'https://i.imgur.com/38bZQIp.jpeg', alt: 'Projeto de marmoraria 4', hint: 'kitchen project' },
  { id: 'project-5', src: 'https://i.imgur.com/O2d5TWW.jpeg', alt: 'Projeto de marmoraria 5', hint: 'bathroom project' },
  { id: 'project-6', src: 'https://i.imgur.com/1QaJLvl.jpeg', alt: 'Projeto de marmoraria 6', hint: 'marble detail' },
  { id: 'project-7', src: 'https://i.imgur.com/vv9fDRu.jpeg', alt: 'Projeto de marmoraria 7', hint: 'stone work' },
  { id: 'project-8', src: 'https://i.imgur.com/vv9fDRu.jpeg', alt: 'Projeto de marmoraria 8', hint: 'stone work' },
  { id: 'project-9', src: 'https://i.imgur.com/M6GQ8o8.jpeg', alt: 'Projeto de marmoraria 9', hint: 'custom countertop' },
  { id: 'project-10', src: 'https://i.imgur.com/B56vXY8.jpeg', alt: 'Projeto de marmoraria 10', hint: 'marble floor' },
  { id: 'project-11', src: 'https://i.imgur.com/J2ay9uu.jpeg', alt: 'Projeto de marmoraria 11', hint: 'granite stairs' },
  { id: 'project-12', src: 'https://i.imgur.com/Fy0Tuam.jpeg', alt: 'Projeto de marmoraria 12', hint: 'outdoor stone' },
  { id: 'project-13', src: 'https://i.imgur.com/cViZv2k.jpeg', alt: 'Projeto de marmoraria 13', hint: 'luxury bathroom' },
];

export default function ProjectsGallery() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  return (
    <section id="projetos" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <AnimateWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary text-center">Nossos Projetos</h2>
        </AnimateWrapper>
        
        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {projects.map((project, index) => (
            <AnimateWrapper key={`${project.id}-${index}`}>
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
