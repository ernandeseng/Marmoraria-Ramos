import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AnimateWrapper from '@/components/animate-wrapper';

const materials = {
  granitos: [
    { id: 'granite-verde-ubatuba', name: 'Verde Ubatuba' },
    { id: 'granite-preto-sao-gabriel', name: 'Preto São Gabriel' },
    { id: 'granite-preto-absoluto', name: 'Preto Absoluto' },
    { id: 'granite-branco-dallas', name: 'Branco Dallas' },
    { id: 'granite-branco-siena', name: 'Branco Siena' },
    { id: 'granite-amarelo-ornamental', name: 'Amarelo Ornamental' },
    { id: 'granite-cinza-corumba', name: 'Cinza Corumbá' },
    { id: 'granite-cinza-andorinha', name: 'Cinza Andorinha' },
  ],
  mármores: [
    { id: 'marble-carrara', name: 'Carrara' },
    { id: 'marble-calacatta', name: 'Calacatta' },
    { id: 'marble-branco-parana', name: 'Branco Paraná' },
    { id: 'marble-crema-marfil', name: 'Crema Marfil' },
    { id: 'marble-nero-marquina', name: 'Nero Marquina' },
    { id: 'marble-travertino', name: 'Travertino' },
    { id: 'marble-cinza-prime', name: 'Cinza Prime' },
    { id: 'marble-marrom-imperador', name: 'Marrom Imperador' },
  ],
  quartzos: [
    { id: 'quartz-branco-absoluto', name: 'Branco Absoluto' },
    { id: 'quartz-cinza-stellar', name: 'Cinza Stellar' },
    { id: 'quartz-calacatta-unique', name: 'Calacatta Unique' },
    { id: 'quartz-preto-stellar', name: 'Preto Stellar' },
  ],
};

function MaterialGrid({ category }: { category: keyof typeof materials }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
      {materials[category].map((material, index) => {
        const image = PlaceHolderImages.find(p => p.id === material.id);
        if (!image) return null;
        return (
          <AnimateWrapper key={material.id} delay={`${index * 50}ms`}>
            <Card className="overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <CardContent className="p-0">
                <div className="aspect-square relative">
                  <Image
                    src={image.imageUrl}
                    alt={material.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={image.imageHint}
                  />
                </div>
                <div className="p-3 text-center">
                  <h3 className="font-medium text-sm truncate">{material.name}</h3>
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
    <section id="catalogo" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <AnimateWrapper className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary">Nosso Catálogo</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Materiais de qualidade excepcional para seu projeto.
          </p>
        </AnimateWrapper>

        <AnimateWrapper className="mt-12" delay="150ms">
          <Tabs defaultValue="granitos" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mx-auto max-w-md">
              <TabsTrigger value="granitos">Granitos</TabsTrigger>
              <TabsTrigger value="mármores">Mármores</TabsTrigger>
              <TabsTrigger value="quartzos">Quartzos</TabsTrigger>
            </TabsList>
            <TabsContent value="granitos" className="mt-8">
              <MaterialGrid category="granitos" />
            </TabsContent>
            <TabsContent value="mármores" className="mt-8">
              <MaterialGrid category="mármores" />
            </TabsContent>
            <TabsContent value="quartzos" className="mt-8">
              <MaterialGrid category="quartzos" />
            </TabsContent>
          </Tabs>
        </AnimateWrapper>
      </div>
    </section>
  );
}
