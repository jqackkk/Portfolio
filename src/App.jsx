import React from 'react';
import AuroraEngine from './components/AuroraEngine';
import CrosshairCursor from './components/CrosshairCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AppsSection from './components/AppsSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import ExperienceSection from './components/ExperienceSection';
import CredentialsSection from './components/CredentialsSection';
import OutreachAndReviewsSection from './components/OutreachAndReviewsSection';
import ContactFooter from './components/ContactFooter';

export default function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <AuroraEngine />
      <CrosshairCursor />
      <Navbar />
      <main>
        <HeroSection />
        <AppsSection />
        <CapabilitiesSection />
        <ExperienceSection />
        <CredentialsSection />
        <OutreachAndReviewsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
