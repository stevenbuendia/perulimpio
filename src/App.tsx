import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CarbonCalculator from './components/CarbonCalculator';
import MinamSection from './components/MinamSection';
import PeruLimpioSection from './components/PeruLimpioSection';
import IcaLimpiaSection from './components/IcaLimpiaSection';
import JoinSection from './components/JoinSection';
import TeamSection from './components/TeamSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <CarbonCalculator />
      <MinamSection />
      <PeruLimpioSection />
      <IcaLimpiaSection />
      <JoinSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;