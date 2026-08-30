import React from 'react';
import { Facebook, Twitter, Instagram, ArrowRight } from 'lucide-react';

export const ChefsSection: React.FC = () => {
  const chefs = [
    {
      name: 'Lorem Ipsum',
      role: 'Head Chef',
      image: '/assets/tiran/head_chef.jpg',
      featured: false,
    },
    {
      name: 'Lorem Ipsum',
      role: 'Deputy Chef',
      image: '/assets/tiran/deputy_chef.jpg',
      featured: true,
    },
    {
      name: 'Lorem Ipsum',
      role: 'Station Chef',
      image: '/assets/tiran/station_chef.jpg',
      featured: false,
    },
  ];

  return (
    <section id="chefs" className="py-20 bg-[#120303] text-stone-300 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        {/* Section Header */}
        <div className="mb-14 space-y-3">
          <div className="flex items-center justify-center gap-3 text-stone-400 font-serif text-sm tracking-[0.25em] capitalize">
            <span className="w-6 h-[1px] bg-gold-500/40" />
            <span>Lorem Ipsum Dolor Sit Amet</span>
            <span className="w-6 h-[1px] bg-gold-500/40" />
          </div>

          <h2 className="font-serif text-4xl md:text-6xl font-medium tracking-[0.12em] text-[#E5C158] drop-shadow-md">
            Our Chefs
          </h2>
        </div>

        {/* 3 Chefs Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {chefs.map((chef, idx) => (
            <div key={idx} className="group text-left flex flex-col">
              {/* Framed Image Container */}
              <div className="relative overflow-hidden bg-[#1A0606] border border-gold-500/40 p-2 shadow-2xl mb-5">
                <div className="relative aspect-square w-full overflow-hidden">
                  <img
                    src={chef.image}
                    alt={chef.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 filter brightness-90 saturate-[0.95]"
                  />

                  {/* Hover Overlay for Featured or Hovered Card */}
                  <div
                    className={`absolute inset-0 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center transition-all duration-300 ${
                      chef.featured
                        ? 'opacity-100'
                        : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {/* Social Media Icons */}
                    <div className="flex items-center gap-4 text-gold-400 mb-6">
                      <a href="#" className="p-2 hover:text-white transition-colors">
                        <Facebook className="w-4 h-4" />
                      </a>
                      <a href="#" className="p-2 hover:text-white transition-colors">
                        <Twitter className="w-4 h-4" />
                      </a>
                      <a href="#" className="p-2 hover:text-white transition-colors">
                        <Instagram className="w-4 h-4" />
                      </a>
                    </div>

                    {/* Read More Link */}
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-gold-300 font-serif text-xs uppercase tracking-[0.2em] border-b border-gold-500/60 pb-1 hover:text-white hover:border-white transition-colors"
                    >
                      <span>Read More</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Chef Info */}
              <div className="px-1">
                <h3 className="font-serif text-2xl font-semibold tracking-[0.12em] text-stone-100 group-hover:text-gold-300 transition-colors">
                  {chef.name}
                </h3>
                <p className="text-xs font-sans tracking-[0.15em] text-stone-400 mt-1 uppercase">
                  {chef.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
