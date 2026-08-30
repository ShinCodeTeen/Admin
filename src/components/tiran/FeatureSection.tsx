import React from 'react';

export const FeatureSection: React.FC = () => {
  return (
    <section className="py-12 bg-[#120303] text-stone-300 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Framed Text Card */}
          <div className="lg:col-span-6 bg-[#190606] border border-[#3A1414] hover:border-gold-500/40 transition-colors p-8 md:p-14 flex flex-col justify-center text-left relative shadow-luxe">
            {/* Decorative Gold Corner Lines */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold-500/50" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gold-500/50" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-gold-500/50" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold-500/50" />

            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl tracking-[0.15em] text-stone-100 uppercase mb-6 leading-tight">
              Lorem Ipsum Dolor Sit Amet
            </h2>

            <p className="text-stone-300/90 text-sm md:text-base leading-relaxed md:leading-loose font-sans font-light tracking-wide">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
              laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
              voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
              proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>

          {/* Right Column: Restaurant Bar Photo */}
          <div className="lg:col-span-6 relative group overflow-hidden rounded-sm shadow-2xl border border-stone-800/80">
            <img
              src="/assets/tiran/restaurant_bar.jpg"
              alt="TIRAN Luxury Steakhouse Bar & Lounge"
              className="w-full h-full min-h-[380px] object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-90 saturate-[0.95]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};
