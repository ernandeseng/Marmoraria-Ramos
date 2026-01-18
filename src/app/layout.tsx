import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster"
import { Open_Sans, Raleway } from 'next/font/google';
import { cn } from '@/lib/utils';
import './globals.css';

const openSans = Open_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-open-sans',
});

const raleway = Raleway({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-raleway',
});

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
    <html lang="pt-BR" className={cn(openSans.variable, raleway.variable)}>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
