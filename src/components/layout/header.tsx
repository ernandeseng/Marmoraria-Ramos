"use client"

import React, { useState } from "react"
import Link from 'next/link';
import { Menu, X, Home, Wrench, User, FolderKanban, Phone, Users, LucideIcon } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { NavBar as TubelightNavBar } from "@/components/ui/tubelight-navbar";

const navItems: { name: string; url: string; icon: LucideIcon }[] = [
  { name: 'Home', url: '#home', icon: Home },
  { name: 'Serviços', url: '#servicos', icon: Wrench },
  { name: 'Sobre', url: '#sobre', icon: User },
  { name: 'Equipe', url: '#equipe', icon: Users },
  { name: 'Projetos', url: '#projetos', icon: FolderKanban },
  { name: 'Contato', url: '#contato', icon: Phone }
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop Nav */}
      <div className="hidden md:block">
        <TubelightNavBar items={navItems} />
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="#home" className="h-8">
              <Logo className="h-full w-auto text-primary" />
          </Link>
          
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="w-8 h-8 text-primary">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="w-full h-auto bg-background p-0">
              <div className="flex flex-col">
                <div className="flex justify-between items-center p-4 border-b">
                   <SheetClose asChild>
                      <Link href="#home">
                          <Logo className="h-8 w-auto text-primary" />
                      </Link>
                   </SheetClose>
                   <SheetClose asChild>
                      <Button variant="ghost" size="icon" className="w-8 h-8">
                        <X className="h-6 w-6" />
                        <span className="sr-only">Fechar menu</span>
                      </Button>
                  </SheetClose>
                </div>
                <nav>
                  <ul>
                    {navItems.map(item => (
                       <li key={item.name} className="w-full">
                          <SheetClose asChild>
                            <Link 
                              href={item.url} 
                              className="w-full flex items-center justify-center h-[50px] px-5 text-base border-b hover:bg-muted"
                            >
                              {item.name}
                            </Link>
                          </SheetClose>
                       </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </>
  );
}
