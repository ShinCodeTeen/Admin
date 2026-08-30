import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#0B0202] text-stone-400 border-t border-gold-500/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left items-start pb-12 border-b border-stone-800/80">
        {/* Contact Us Column */}
        <div className="space-y-4">
          <h3 className="font-serif text-xl tracking-[0.18em] text-stone-100 uppercase">
            Contact Us
          </h3>
          <div className="space-y-2 text-xs font-sans tracking-wide text-stone-400">
            <p className="flex items-center justify-center md:justify-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
              <span>Pařížská 24, 110 00 Prague 1, Czech Republic</span>
            </p>
            <p className="flex items-center justify-center md:justify-start gap-2">
              <Phone className="w-3.5 h-3.5 text-gold-400 shrink-0" />
              <span>+420 224 811 000</span>
            </p>
            <p className="flex items-center justify-center md:justify-start gap-2">
              <Mail className="w-3.5 h-3.5 text-gold-400 shrink-0" />
              <span>reservations@tiran-steakhouse.cz</span>
            </p>
          </div>
        </div>

        {/* Brand & Quote Column */}
        <div className="text-center space-y-4">
          <span className="font-serif text-4xl font-bold tracking-[0.25em] text-[#E5C158] block">
            TIRAN
          </span>
          <p className="text-xs italic font-serif tracking-wider text-stone-400 max-w-sm mx-auto">
            "The best way to find yourself is to lose yourself in the service of others and exquisite dining."
          </p>
          <div className="flex items-center justify-center gap-4 text-gold-400 pt-2">
            <a href="#" className="hover:text-white transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Working Hours Column */}
        <div className="space-y-4 text-center md:text-right">
          <h3 className="font-serif text-xl tracking-[0.18em] text-stone-100 uppercase">
            Working Hours
          </h3>
          <div className="space-y-1.5 text-xs font-sans tracking-wide text-stone-400">
            <p className="text-stone-300 font-medium">Monday – Friday:</p>
            <p className="text-stone-400">08:00 am – 12:00 am</p>
            <p className="text-stone-300 font-medium pt-2">Saturday – Sunday:</p>
            <p className="text-stone-400">07:00 am – 11:00 pm</p>
          </div>
        </div>
      </div>

      {/* Copyright Line */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 text-center text-xs font-sans tracking-widest text-stone-500">
        <p>© 2026 TIRAN Steak House & Fine Dining. All Rights Reserved.</p>
      </div>
    </footer>
  );
};
