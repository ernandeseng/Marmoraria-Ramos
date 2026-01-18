'use client';

import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import AnimateWrapper from '@/components/animate-wrapper';
import Map from '@/components/map';
import { Button } from '@/components/ui/button';

const contactDetails = [
  {
    icon: <MapPin className="h-6 w-6 text-accent" />,
    title: 'Endereço',
    text: 'Rua 9, nº 165, Bairro Polo Industrial',
    subtext: 'Colina - SP, CEP: 14773-058',
  },
  {
    icon: <Clock className="h-6 w-6 text-accent" />,
    title: 'Horário de Funcionamento',
    text: 'Segunda a Sexta: 08:00 - 18:00',
    subtext: 'Sábado: 08:00 - 12:00',
  },
];

type ContactSectionProps = {
  whatsappNumber: string;
};

export default function ContactSection({ whatsappNumber }: ContactSectionProps) {
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20um%20or%C3%A7amento.`;

  return (
    <section id="contato" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <AnimateWrapper className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-primary">Entre em Contato</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Tem um projeto em mente? Fale conosco para solicitar um orçamento.
          </p>
        </AnimateWrapper>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <AnimateWrapper delay="100ms">
            <div className="bg-card p-8 rounded-lg shadow-lg flex flex-col items-center justify-center text-center h-full">
              <h3 className="font-headline text-2xl font-semibold text-primary mb-4">Pronto para Começar?</h3>
              <p className="text-muted-foreground mb-8 max-w-sm">
                Clique no botão abaixo para falar conosco diretamente no WhatsApp e solicitar seu orçamento sem compromisso.
              </p>
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transform hover:scale-105 transition-transform duration-300">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center">
                  <Phone className="mr-2 h-5 w-5" />
                  Iniciar Conversa no WhatsApp
                </a>
              </Button>
            </div>
          </AnimateWrapper>

          <AnimateWrapper delay="200ms">
            <div className="space-y-8">
              {contactDetails.map(detail => (
                <div key={detail.title} className="flex items-start gap-4">
                  <div className="flex-shrink-0 pt-1">{detail.icon}</div>
                  <div>
                    <h4 className="font-semibold text-lg">{detail.title}</h4>
                    <p className="text-muted-foreground">{detail.text}</p>
                    {detail.subtext && <p className="text-muted-foreground">{detail.subtext}</p>}
                  </div>
                </div>
              ))}
               <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 pt-1"><Phone className="h-6 w-6 text-accent" /></div>
                  <div>
                    <h4 className="font-semibold text-lg">WhatsApp</h4>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors">
                      ({whatsappNumber.slice(2, 4)}) {whatsappNumber.slice(4, 9)}-{whatsappNumber.slice(9)}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 pt-1"><Mail className="h-6 w-6 text-accent" /></div>
                  <div>
                    <h4 className="font-semibold text-lg">Email</h4>
                     <a href="mailto:contato@marmorariaramos.com.br" className="text-muted-foreground hover:text-accent transition-colors">
                      contato@marmorariaramos.com.br
                    </a>
                  </div>
                </div>
            </div>
          </AnimateWrapper>
        </div>
        <AnimateWrapper className="mt-16" delay="300ms">
          <div className="aspect-video w-full overflow-hidden rounded-lg shadow-md">
            <Map />
          </div>
        </AnimateWrapper>
      </div>
    </section>
  );
}
