"use client";

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import AnimateWrapper from '@/components/animate-wrapper';

type Project = {
  id: string;
  src: string;
  alt: string;
  type: 'image' | 'video';
  hint?: string;
  poster?: string;
}

const projects: Project[] = [
  { id: 'video-1', src: 'https://i.imgur.com/lWfhs2c.mp4', poster: 'https://i.imgur.com/lWfhs2cl.jpg', alt: 'Vídeo do projeto 1', type: 'video' },
  { id: 'video-2', src: 'https://i.imgur.com/OnpUzgR.mp4', poster: 'https://i.imgur.com/OnpUzgRl.jpg', alt: 'Vídeo do projeto 2', type: 'video' },
  { id: 'video-3', src: 'https://i.imgur.com/A0vzyZE.mp4', poster: 'https://i.imgur.com/A0vzyZEl.jpg', alt: 'Vídeo do projeto 3', type: 'video' },
  { id: 'video-4', src: 'https://i.imgur.com/wCNEmbb.mp4', poster: 'https://i.imgur.com/wCNEmbbl.jpg', alt: 'Vídeo do projeto 4', type: 'video' },
  { id: 'project-1', src: 'https://i.imgur.com/uBv1SUg.jpeg', alt: 'Projeto de marmoraria 1', hint: 'marble project', type: 'image' },
  { id: 'project-2', src: 'https://i.imgur.com/6xHvyGU.jpeg', alt: 'Projeto de marmoraria 2', hint: 'granite project', type: 'image' },
  { id: 'project-3', src: 'https://i.imgur.com/U9l4ALS.jpeg', alt: 'Projeto de marmoraria 3', hint: 'stone project', type: 'image' },
  { id: 'project-4', src: 'https://i.imgur.com/38bZQIp.jpeg', alt: 'Projeto de marmoraria 4', hint: 'kitchen project', type: 'image' },
  { id: 'project-5', src: 'https://i.imgur.com/O2d5TWW.jpeg', alt: 'Projeto de marmoraria 5', hint: 'bathroom project', type: 'image' },
  { id: 'project-6', src: 'https://i.imgur.com/1QaJLvl.jpeg', alt: 'Projeto de marmoraria 6', hint: 'marble detail', type: 'image' },
  { id: 'project-7', src: 'https://i.imgur.com/vv9fDRu.jpeg', alt: 'Projeto de marmoraria 7', hint: 'stone work', type: 'image' },
  { id: 'project-8', src: 'https://i.imgur.com/vv9fDRu.jpeg', alt: 'Projeto de marmoraria 8', hint: 'stone work', type: 'image' },
  { id: 'project-9', src: 'https://i.imgur.com/M6GQ8o8.jpeg', alt: 'Projeto de marmoraria 9', hint: 'custom countertop', type: 'image' },
  { id: 'project-10', src: 'https://i.imgur.com/B56vXY8.jpeg', alt: 'Projeto de marmoraria 10', hint: 'marble floor', type: 'image' },
  { id: 'project-11', src: 'https://i.imgur.com/J2ay9uu.jpeg', alt: 'Projeto de marmoraria 11', hint: 'granite stairs', type: 'image' },
  { id: 'project-12', src: 'https://i.imgur.com/Fy0Tuam.jpeg', alt: 'Projeto de marmoraria 12', hint: 'outdoor stone', type: 'image' },
  { id: 'project-13', src: 'https://i.imgur.com/cViZv2k.jpeg', alt: 'Projeto de marmoraria 13', hint: 'luxury bathroom', type: 'image' },
  { id: 'project-14', src: 'https://i.ibb.co/tPstH12C/Whats-App-Image-2026-01-19-at-09-39-45.jpg', alt: 'Projeto de marmoraria 14', hint: 'stone work', type: 'image' },
  { id: 'project-15', src: 'https://i.ibb.co/vCqC713z/Whats-App-Image-2026-01-19-at-09-39-50.jpg', alt: 'Projeto de marmoraria 15', hint: 'stone work', type: 'image' },
  { id: 'project-16', src: 'https://i.ibb.co/vxpXM177/Whats-App-Image-2026-01-19-at-09-39-54.jpg', alt: 'Projeto de marmoraria 16', hint: 'stone work', type: 'image' },
  { id: 'project-17', src: 'https://i.ibb.co/spZ8zG33/Whats-App-Image-2026-01-19-at-09-40-00.jpg', alt: 'Projeto de marmoraria 17', hint: 'stone work', type: 'image' },
  { id: 'project-18', src: 'https://i.ibb.co/9mqFyhbk/Whats-App-Image-2026-01-19-at-09-45-32.jpg', alt: 'Projeto de marmoraria 18', hint: 'stone work', type: 'image' },
  { id: 'project-19', src: 'https://i.ibb.co/5Wk1Hj9Q/Whats-App-Image-2026-01-19-at-09-45-37.jpg', alt: 'Projeto de marmoraria 19', hint: 'stone work', type: 'image' },
  { id: 'project-20', src: 'https://i.ibb.co/8npmkX2m/Whats-App-Image-2026-01-19-at-09-45-42.jpg', alt: 'Projeto de marmoraria 20', hint: 'stone work', type: 'image' },
  { id: 'project-21', src: 'https://i.ibb.co/21W5qJZj/Whats-App-Image-2026-01-19-at-09-45-47.jpg', alt: 'Projeto de marmoraria 21', hint: 'stone work', type: 'image' },
  { id: 'project-22', src: 'https://i.ibb.co/0kjx3dC/Whats-App-Image-2026-01-19-at-09-45-52.jpg', alt: 'Projeto de marmoraria 22', hint: 'stone work', type: 'image' },
  { id: 'project-23', src: 'https://i.ibb.co/Csh09Wrs/Whats-App-Image-2026-01-19-at-09-46-08.jpg', alt: 'Projeto de marmoraria 23', hint: 'stone work', type: 'image' },
  { id: 'project-24', src: 'https://i.ibb.co/JwFz6v8W/Whats-App-Image-2026-01-19-at-09-39-36.jpg', alt: 'Projeto de marmoraria 24', hint: 'stone work', type: 'image' },
  { id: 'project-25', src: 'https://i.ibb.co/cKMZ20wc/Whats-App-Image-2026-01-19-at-09-39-40.jpg', alt: 'Projeto de marmoraria 25', hint: 'stone work', type: 'image' },
];

export default function ProjectsGallery() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const videoRefs = useRef<Map<string, HTMLVideoElement | null>>(new Map());

  const handleVideoPlay = (videoId: string) => {
    videoRefs.current.forEach((videoEl, id) => {
      if (videoEl && id !== videoId) {
        videoEl.pause();
      }
    });
  };

  return (
    <section id="projetos" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <AnimateWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary text-center">Nossos Projetos</h2>
        </AnimateWrapper>
        
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {projects.map((project, index) => (
            <AnimateWrapper key={`${project.id}-${index}`} delay={`${index * 30}ms`}>
              {project.type === 'video' ? (
                <div className="relative overflow-hidden rounded-lg shadow-md aspect-square">
                  <video
                    ref={(el) => videoRefs.current.set(project.id, el)}
                    src={project.src}
                    poster={project.poster}
                    controls
                    playsInline
                    className="w-full h-full object-cover"
                    aria-label={project.alt}
                    onPlay={() => handleVideoPlay(project.id)}
                  >
                    Seu navegador não suporta a tag de vídeo.
                  </video>
                </div>
              ) : (
                <div
                  className="relative overflow-hidden rounded-lg shadow-md cursor-pointer group aspect-square"
                  onClick={() => project.src && setLightboxImage(project.src)}
                >
                  <Image
                    src={project.src}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                    data-ai-hint={project.hint}
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              )}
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
