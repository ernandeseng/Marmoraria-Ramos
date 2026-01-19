'use client';

import Header from '@/components/layout/header';
import HeroSection from '@/components/sections/hero';
import DifferentiatorsSection from '@/components/sections/differentiators';
import ServicesSection from '@/components/sections/services';
import AboutSection from '@/components/sections/about';
import StatsSection from '@/components/sections/stats';
import ProjectsGallery from '@/components/sections/projects-gallery';
import MaterialsCatalog from '@/components/sections/materials-catalog';
import ContactSection from '@/components/sections/contact';
import Footer from '@/components/layout/footer';
import BrandsSlider from '@/components/sections/brands-slider';
import WhatsAppFloatButton from '@/components/whatsapp-float-button';
import BackToTopButton from '@/components/back-to-top-button';
import TeamSection from '@/components/sections/team';

export default function Home() {
  const whatsappNumber = "17991623444";

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <DifferentiatorsSection />
        <ServicesSection />
        <AboutSection />
        <TeamSection />
        <StatsSection />
        <ProjectsGallery />
        <BrandsSlider />
        <MaterialsCatalog />
        <ContactSection whatsappNumber={whatsappNumber} />
      </main>
      <Footer />
      <WhatsAppFloatButton phoneNumber={whatsappNumber} />
      <BackToTopButton />
    </div>
  );
}
