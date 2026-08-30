import React, { useState } from 'react';
import { Navbar } from '../components/tiran/Navbar';
import { HeroSection } from '../components/tiran/HeroSection';
import { StorySection } from '../components/tiran/StorySection';
import { FeatureSection } from '../components/tiran/FeatureSection';
import { BannerSection } from '../components/tiran/BannerSection';
import { ChefsSection } from '../components/tiran/ChefsSection';
import { NewsletterSection } from '../components/tiran/NewsletterSection';
import { Footer } from '../components/tiran/Footer';
import { BookTableModal } from '../components/tiran/BookTableModal';

export const TiranPage: React.FC = () => {
  const [bookTableModalOpen, setBookTableModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#120303] text-stone-200 selection:bg-gold-500 selection:text-mahogany-900 overflow-x-hidden">
      {/* Top Navbar */}
      <Navbar onBookTable={() => setBookTableModalOpen(true)} />

      {/* Main Content Sections */}
      <main>
        <HeroSection />
        <StorySection />
        <FeatureSection />
        <BannerSection />
        <ChefsSection />
        <NewsletterSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Reservation Modal Dialog */}
      <BookTableModal
        isOpen={bookTableModalOpen}
        onClose={() => setBookTableModalOpen(false)}
      />
    </div>
  );
};

export default TiranPage;
