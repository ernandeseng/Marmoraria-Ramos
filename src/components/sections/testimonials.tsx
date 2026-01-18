'use client';

import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AnimateWrapper from '@/components/animate-wrapper';

const testimonials = [
  {
    id: "testimonial-1",
    name: "Ana Silva",
    text: "O trabalho da Marmoraria Ramos superou todas as minhas expectativas. A bancada da cozinha ficou perfeita e o atendimento foi impecável do início ao fim.",
    rating: 5,
  },
  {
    id: "testimonial-2",
    name: "Carlos Pereira",
    text: "Profissionalismo e qualidade definem a empresa. Cumpriram o prazo e o resultado final valorizou muito meu banheiro. Recomendo fortemente!",
    rating: 5,
  },
  {
    id: "testimonial-3",
    name: "Juliana Costa",
    text: "Fiquei impressionada com a variedade de pedras disponíveis. A equipe me ajudou a escolher a melhor opção para minha área gourmet. Ficou um sonho!",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center">
      {Array(5).fill(0).map((_, i) => (
        <Star
          key={i}
          className={`h-5 w-5 ${i < rating ? 'text-accent fill-accent' : 'text-gray-300'}`}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="depoimentos" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <AnimateWrapper className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary">O Que Nossos Clientes Dizem</h2>
        </AnimateWrapper>

        <AnimateWrapper className="mt-12" delay="100ms">
          <Carousel
            opts={{ align: "start", loop: true }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => {
                const image = PlaceHolderImages.find(p => p.id === testimonial.id);
                return (
                  <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-2 h-full">
                      <Card className="h-full flex flex-col justify-between">
                        <CardContent className="p-6 flex flex-col items-center text-center">
                          <Avatar className="w-20 h-20 mb-4 border-2 border-accent">
                            {image && <AvatarImage src={image.imageUrl} alt={`Foto de ${testimonial.name}`} data-ai-hint={image.imageHint} />}
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                          <div className="mt-4 pt-4 border-t w-full">
                            <h3 className="font-semibold">{testimonial.name}</h3>
                            <div className="mt-2">
                              <StarRating rating={testimonial.rating} />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </AnimateWrapper>
      </div>
    </section>
  );
}
