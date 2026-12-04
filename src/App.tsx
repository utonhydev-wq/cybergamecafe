/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { GamesSection } from './components/GamesSection';
import { TournamentsSection } from './components/TournamentsSection';
import { WhatsAppBuilder } from './components/WhatsAppBuilder';
import { LocationSection } from './components/LocationSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#09090F] text-[#F8FAFC] flex flex-col font-sans selection:bg-[#FF1F8F] selection:text-white">
      <Header />
      <main className="flex-grow">
        <Hero />
        <GamesSection />
        <TournamentsSection />
        <WhatsAppBuilder />
        <LocationSection />
        <FaqSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
