import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';

export const metadata: Metadata = {
  title: 'Marmoraria Ramos - Mármore e Granito em Colina-SP',
  description: 'Marmoraria Ramos - Venda, fabricação e instalação de mármore e granito em Colina-SP. Qualidade, variedade e atendimento personalizado.',
  keywords: "Marmoraria, Mármore, Granito, Colina, SP, Pias, Lavatórios, Ilhas, Balcões, Pedras",
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" style={{ WebkitTextSizeAdjust: '100%' }}>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
