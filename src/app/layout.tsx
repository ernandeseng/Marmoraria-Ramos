import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';

export const metadata: Metadata = {
  title: 'Marmoraria Ramos - Mármore e Granito em Colina-SP',
  description: 'Marmoraria Ramos - Venda, fabricação e instalação de mármore e granito em Colina-SP. Qualidade, variedade e atendimento personalizado.',
  keywords: "Marmoraria, Mármore, Granito, Colina, SP, Pias, Lavatórios, Ilhas, Balcões, Pedras",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
