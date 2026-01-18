"use client"

import { Album, FolderKanban, Home, Phone, User, Wrench } from 'lucide-react'
import { NavBar } from "@/components/ui/tubelight-navbar"

export default function Header() {
  const navItems = [
    { name: 'Home', url: '#home', icon: Home },
    { name: 'Serviços', url: '#servicos', icon: Wrench },
    { name: 'Sobre', url: '#sobre', icon: User },
    { name: 'Catálogo', url: '#catalogo', icon: Album },
    { name: 'Projetos', url: '#projetos', icon: FolderKanban },
    { name: 'Contato', url: '#contato', icon: Phone }
  ]

  return (
    <NavBar items={navItems} />
  )
}
