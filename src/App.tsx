import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { TariffsSection } from './components/TariffsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { OrderFormSection } from './components/OrderFormSection';
import { FaqSection } from './components/FaqSection';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import type { BikeModelId, ServiceTariffId } from './data/siteConfig';

export default function App() {
  const [selectedModel, setSelectedModel] = useState<BikeModelId>('wenbox-u2-pro');
  const [selectedTariff, setSelectedTariff] = useState<ServiceTariffId>('rent');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectBike = (modelId: Exclude<BikeModelId, 'consult'>) => {
    setSelectedModel(modelId);
    if (selectedTariff === 'purchase' || selectedTariff === 'repair-parts') {
      setSelectedTariff('rent');
    }
    scrollToSection('order');
  };

  const handleSelectTariff = (tariffId: 'rent' | 'buyout') => {
    setSelectedTariff(tariffId);
    scrollToSection('order');
  };

  const handleRequestService = (tariffId: ServiceTariffId) => {
    setSelectedTariff(tariffId);
    if (tariffId === 'purchase' || tariffId === 'repair-parts') {
      setSelectedModel('consult');
    }
    scrollToSection('order');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0D0E] text-zinc-100 flex flex-col">
        <Header onContactClick={() => scrollToSection('order')} />

        <main className="flex-1">
          <HeroSection
            onChooseBike={() => scrollToSection('catalog')}
            onContact={() => scrollToSection('contacts')}
          />

          <CatalogSection onSelectBike={handleSelectBike} />

          <TariffsSection onSelectTariff={handleSelectTariff} />

          <ServicesSection onRequestService={handleRequestService} />

          <ProcessSection onStartOrder={() => scrollToSection('order')} />

          <OrderFormSection
            selectedModel={selectedModel}
            selectedTariff={selectedTariff}
            onModelChange={setSelectedModel}
            onTariffChange={setSelectedTariff}
          />

          <FaqSection />

          <ContactsSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
