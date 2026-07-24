import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { SelectedWorkSection } from '../components/SelectedWorkSection';
import { AboutPreviewSection } from '../components/AboutPreviewSection';
import { WhatIDoSection } from '../components/WhatIDoSection';
import { ImpactResultsSection } from '../components/ImpactResultsSection';
import { CreativeToolkitSection } from '../components/CreativeToolkitSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ContactCtaSection } from '../components/ContactCtaSection';

export const HomePage: React.FC = () => {
  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Featured Work Section */}
      <SelectedWorkSection />

      {/* 3. About Preview Section */}
      <AboutPreviewSection />

      {/* 4. What I Do Section */}
      <WhatIDoSection />

      {/* 5. Impact & Results Section */}
      <ImpactResultsSection />

      {/* 6. Creative Toolkit Section */}
      <CreativeToolkitSection />

      {/* 7. Testimonials Section */}
      <TestimonialsSection />

      {/* 8. Contact CTA Section */}
      <ContactCtaSection />
    </div>
  );
};

