import Link from 'next/link';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';

const quickLinks = [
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

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {/* Column 1: Logo and Description */}
          <div className="flex flex-col items-center md:items-start">
            <Logo className="h-10 w-auto text-primary-foreground" />
            <p className="mt-4 text-sm text-primary-foreground/70 max-w-xs">
              Especialistas em transformar ambientes com a beleza e durabilidade de pedras nobres.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-headline font-semibold tracking-wider uppercase">Links Rápidos</h4>
            <ul className="mt-4 space-y-2">
              {quickLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Social Media */}
          <div>
            <h4 className="font-headline font-semibold tracking-wider uppercase">Redes Sociais</h4>
            <div className="mt-4 flex justify-center md:justify-start space-x-4">
              {socialLinks.map(social => (
                <Button key={social.label} variant="ghost" size="icon" asChild className="text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-accent">
                  <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                    <social.icon className="h-5 w-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-black/20 py-4">
        <div className="container mx-auto px-4 text-center text-xs text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} Marmoraria Ramos - Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
