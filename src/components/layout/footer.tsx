'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Clock } from 'lucide-react';
import Logo from '@/components/logo';

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

const socialLinks = [
  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
  { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
  { href: "https://youtube.com", icon: Youtube, label: "YouTube" },
];

const contactInfo = {
    address: "Rua 9, nº 165, Bairro Polo Industrial, Colina - SP, 14773-058",
    phone: "(17) 99999-9999",
    whatsappHref: "https://wa.me/5517999999999?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20um%20or%C3%A7amento.",
    email: "contato@marmorariaramos.com.br",
    emailHref: "mailto:contato@marmorariaramos.com.br",
};

const openingHours = [
    "Segunda a Sexta: 08:00 - 18:00",
    "Sábado: 08:00 - 12:00",
];

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center sm:text-left">
          
          {/* Column 1: Logo, Description, Social */}
          <div className="flex flex-col items-center sm:items-start space-y-6">
            <Logo className="h-9 w-auto text-accent" />
            <p className="text-sm text-primary-foreground/70 max-w-xs">
              Especialistas em transformar ambientes com a beleza e durabilidade de pedras nobres.
            </p>
            <div className="flex justify-center sm:justify-start space-x-4">
              {socialLinks.map(social => (
                <a 
                  key={social.label} 
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label={social.label}
                  className="text-primary-foreground/70 hover:text-accent transition-colors duration-300"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-headline font-semibold tracking-wider uppercase text-primary-foreground/90">Navegação</h4>
            <ul className="mt-4 space-y-3">
              {quickLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-headline font-semibold tracking-wider uppercase text-primary-foreground/90">Contato</h4>
            <ul className="mt-4 space-y-4 text-sm text-primary-foreground/70">
              <li className="flex items-start justify-center sm:justify-start gap-3">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0 text-accent" />
                <span className="max-w-xs">{contactInfo.address}</span>
              </li>
              <li className="flex items-center justify-center sm:justify-start gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-accent" />
                <a href={contactInfo.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">{contactInfo.phone}</a>
              </li>
              <li className="flex items-center justify-center sm:justify-start gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-accent" />
                <a href={contactInfo.emailHref} className="hover:text-accent transition-colors truncate">{contactInfo.email}</a>
              </li>
            </ul>
          </div>
          
          {/* Column 4: Opening Hours */}
           <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-headline font-semibold tracking-wider uppercase text-primary-foreground/90">Horário</h4>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/70">
              {openingHours.map((line, index) => (
                 <li key={index} className="flex items-center justify-center sm:justify-start gap-3">
                   <Clock className="h-4 w-4 flex-shrink-0 text-accent" />
                   <span>{line}</span>
                 </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-4">
        <div className="container mx-auto px-4 text-center text-xs text-primary-foreground/50">
          {year !== null ? (
            <p>&copy; {year} Marmoraria Ramos - Todos os direitos reservados.</p>
          ) : (
            <p>&nbsp;</p>
          )}
        </div>
      </div>
    </footer>
  );
}
