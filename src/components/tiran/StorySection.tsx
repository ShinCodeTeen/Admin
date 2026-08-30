import React from 'react';
import { Star } from 'lucide-react';

export const StorySection: React.FC = () => {
  const awards = [
    {
      title: 'TRIP ADVISOR',
      subtitle: 'BEST STEAK HOUSE',
      city: 'PRAGUE',
    },
    {
      title: 'MICHELIN GUIDE',
      subtitle: 'BEST STEAK HOUSE',
      city: 'PRAGUE',
    },
    {
      title: 'STAR DINING',
      subtitle: 'BEST STEAK HOUSE',
      city: 'PRAGUE',
    },
  ];

  return (
    <section id="our-story" className="py-20 bg-[#120303] text-stone-300 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        {/* Top Split Block: Photo Left + Narrative Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Chefs Working Photo */}
          <div className="lg:col-span-5 relative group overflow-hidden rounded-sm shadow-2xl border border-stone-800/80">
            <img
              src="/assets/tiran/chefs_working.jpg"
              alt="TIRAN Chefs Preparing Dishes"
              className="w-full h-full min-h-[360px] object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-90 saturate-[0.9]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Right Column: Framed Narrative Card */}
          <div className="lg:col-span-7 bg-[#190606] border border-[#3A1414] hover:border-gold-500/40 transition-colors p-8 md:p-14 flex flex-col justify-center text-center relative shadow-luxe">
            {/* Decorative Gold Corner Lines */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold-500/50" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gold-500/50" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-gold-500/50" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold-500/50" />

            {/* Subheading with spoon/line graphic */}
            <div className="flex items-center justify-center gap-3 mb-6 text-gold-400 font-serif text-sm tracking-[0.3em] uppercase">
              <span className="w-8 h-[1px] bg-gold-500/40" />
              <span>OUR STORY</span>
              <span className="w-8 h-[1px] bg-gold-500/40" />
            </div>

            <p className="text-stone-300/90 text-sm md:text-base leading-relaxed md:leading-loose font-sans font-light tracking-wide max-w-2xl mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
              laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
              voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
              proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
        </div>

        {/* Awards & Rating Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {awards.map((award, idx) => (
            <div
              key={idx}
              className="bg-[#190606] border border-[#3A1414] hover:border-gold-500/50 p-8 text-center flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-1 shadow-md group"
            >
              {/* 5 Stars */}
              <div className="flex items-center justify-center gap-1.5 mb-4 text-gold-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                ))}
              </div>

              {/* Award Title */}
              <h3 className="font-serif text-xl md:text-2xl font-semibold tracking-[0.18em] text-stone-100 group-hover:text-gold-300 transition-colors mb-2">
                {award.title}
              </h3>

              {/* Subtitle */}
              <p className="text-[11px] font-sans tracking-[0.2em] text-stone-400 uppercase font-medium">
                {award.subtitle}
              </p>
              <p className="text-[10px] font-sans tracking-[0.25em] text-stone-500 uppercase mt-0.5">
                {award.city}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
