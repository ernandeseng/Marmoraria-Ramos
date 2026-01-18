import { InfiniteSlider } from '@/components/ui/infinite-slider';
import AnimateWrapper from '@/components/animate-wrapper';

const brands = ["DEKTON", "SILESTONE", "COMPAC", "TECHNISTONE", "CAESARSTONE", "NEOLITH", "QUARTZO", "PRYSM"];

export default function BrandsSlider() {
  return (
    <section id="brands" className="py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 text-center">
        <AnimateWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary">
            As Melhores Marcas
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Trabalhamos apenas com fornecedores renomados para garantir a excelência e durabilidade em cada projeto.
          </p>
        </AnimateWrapper>
      </div>
      <AnimateWrapper className="mt-12" delay="150ms">
        <div className="relative">
          <InfiniteSlider gap={60} duration={50} reverse>
              {brands.map((brand, index) => (
                  <div key={index} className="flex items-center justify-center h-24">
                      <span className="text-3xl font-bold text-muted-foreground/50 tracking-widest uppercase">{brand}</span>
                  </div>
              ))}
          </InfiniteSlider>
          <div className="absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-background to-transparent pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-background to-transparent pointer-events-none"></div>
        </div>
      </AnimateWrapper>
    </section>
  );
}