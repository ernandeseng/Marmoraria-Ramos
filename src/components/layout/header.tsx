"use client"

import { Album, FolderKanban, Home, Phone, User } from 'lucide-react'
import { NavBar } from "@/components/ui/tubelight-navbar"
import Image from 'next/image';
import { useIsMobile } from '@/hooks/use-mobile';

export default function Header() {
  const isMobile = useIsMobile();
  const navItems = [
    { name: 'Home', url: '#home', icon: Home },
    { name: 'Sobre', url: '#sobre', icon: User },
    { name: 'Catálogo', url: '#catalogo', icon: Album },
    { name: 'Projetos', url: '#projetos', icon: FolderKanban },
    { name: 'Contato', url: '#contato', icon: Phone }
  ]

  return (
    <>
      {/* Logo for desktop, placed on the left */}
      {!isMobile && (
           <div className="fixed top-6 left-6 z-50">
              <Image
                  src="https://i.imgur.com/0lDQob8.jpeg"
                  alt="Marmoraria Ramos Logo"
                  width={150}
                  height={143} 
                  priority
              />
           </div>
      )}

      {/* The navbar component */}
      <NavBar items={navItems} />
    </>
  )
}
