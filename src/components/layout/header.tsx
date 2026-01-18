"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import Logo from "@/components/logo";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#sobre", label: "Sobre" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
        isScrolled ? "bg-primary/95 shadow-md backdrop-blur-sm" : "bg-transparent"
      )}
    >
      <div
        className={cn(
          "container mx-auto flex items-center justify-between transition-all duration-300 ease-in-out",
          isScrolled ? "py-2" : "py-4"
        )}
      >
        <Link href="#home" className="flex items-center" aria-label="Página Inicial da Marmoraria Ramos">
          <Logo className={cn(isScrolled ? "h-8" : "h-10", "w-auto text-primary-foreground transition-all duration-300")} />
        </Link>
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              {link.label.toUpperCase()}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="hidden md:flex bg-transparent text-primary-foreground border-accent/50 hover:bg-accent hover:text-accent-foreground" asChild>
             <a href="#contato">Solicitar Orçamento</a>
          </Button>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Abrir menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-primary text-primary-foreground border-l-primary/50 w-full">
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-center py-4 border-b border-primary-foreground/10">
                    <Logo className="h-8 w-auto text-primary-foreground" />
                    <SheetClose asChild>
                       <Button variant="ghost" size="icon">
                        <X className="h-6 w-6" />
                        <span className="sr-only">Fechar menu</span>
                      </Button>
                    </SheetClose>
                  </div>
                  <nav className="flex flex-col items-center justify-center flex-grow gap-8">
                    {navLinks.map((link) => (
                      <SheetClose asChild key={link.href}>
                        <a
                          href={link.href}
                           onClick={() => setIsMenuOpen(false)}
                          className="text-2xl font-headline tracking-wider text-primary-foreground/80 hover:text-primary-foreground"
                        >
                          {link.label}
                        </a>
                      </SheetClose>
                    ))}
                  </nav>
                   <div className="py-6 mt-auto">
                    <Button variant="secondary" size="lg" className="w-full bg-accent text-accent-foreground" asChild>
                      <a href="#contato" onClick={() => setIsMenuOpen(false)}>
                        <Phone className="mr-2 h-5 w-5"/>
                        Solicitar Orçamento
                      </a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
