import React from 'react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative h-[65vh] min-h-[480px] max-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/tiran/hero_bg.jpg"
          alt="TIRAN Restaurant Interior"
          className="w-full h-full object-cover object-center transform scale-105 filter brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120303] via-[#120303]/60 to-black/70" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#120303]/40 to-[#120303]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-16">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-[0.1em] text-[#E5C158] drop-shadow-lg mb-6">
          Our Story
        </h1>

        {/* Breadcrumb Navigation */}
        <div className="flex items-center justify-center gap-3 text-sm md:text-base font-serif tracking-[0.2em] text-stone-300">
          <a href="#" className="hover:text-gold-400 transition-colors">
            Home
          </a>
          <span className="text-gold-500/80 text-xs">›</span>
          <span className="text-gold-300 font-semibold">Our Story</span>
        </div>
      </div>
    </section>
  );
};
