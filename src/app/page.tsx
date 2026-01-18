'use client';

import Header from '@/components/layout/header';
import HeroSection from '@/components/sections/hero';
import DifferentiatorsSection from '@/components/sections/differentiators';
import ServicesSection from '@/components/sections/services';
import AboutSection from '@/components/sections/about';
import StatsSection from '@/components/sections/stats';
import ProjectsGallery from '@/components/sections/projects-gallery';
import MaterialsCatalog from '@/components/sections/materials-catalog';
import TestimonialsSection from '@/components/sections/testimonials';
import ContactSection from '@/components/sections/contact';
import Footer from '@/components/layout/footer';
import BackToTopButton from '@/components/back-to-top-button';
import BrandsSlider from '@/components/sections/brands-slider';
import WhatsAppFloatButton from '@/components/whatsapp-float-button';

export default function Home() {
  const whatsappNumber = "5517999999999"; // Replace with your actual WhatsApp number

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <DifferentiatorsSection />
        <ServicesSection />
        <AboutSection />
        <StatsSection />
        <ProjectsGallery />
        <BrandsSlider />
        <MaterialsCatalog />
        <TestimonialsSection />
        <ContactSection whatsappNumber={whatsappNumber} />
      </main>
      <Footer />
      <BackToTopButton />
      <WhatsAppFloatButton phoneNumber={whatsappNumber} />
    </div>
  );
}
