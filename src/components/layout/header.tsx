"use client"

import React from "react"
import { Home, Wrench, User, FolderKanban, Phone, Users, LucideIcon } from 'lucide-react';
import { NavBar as TubelightNavBar } from "@/components/ui/tubelight-navbar";

const navItems: { name: string; url: string; icon: LucideIcon }[] = [
  { name: 'Home', url: '#home', icon: Home },
  { name: 'Serviços', url: '#servicos', icon: Wrench },
  { name: 'Sobre a Empresa', url: '#sobre', icon: User },
  { name: 'Equipe', url: '#equipe', icon: Users },
  { name: 'Projetos', url: '#projetos', icon: FolderKanban },
  { name: 'Contato', url: '#contato', icon: Phone }
];

export default function Header() {
  return (
    <TubelightNavBar items={navItems} />
  );
}
