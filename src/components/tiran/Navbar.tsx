import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';

interface NavbarProps {
  onBookTable: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookTable }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Our story', href: '#our-story', active: true },
    { label: "What's on", href: '#whats-on' },
    { label: 'Gift card', href: '#gift-card' },
    { label: 'Contact us', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#120303]/90 backdrop-blur-md py-4 border-b border-gold-500/20 shadow-2xl'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="font-serif text-3xl md:text-4xl font-bold tracking-[0.25em] text-white group-hover:text-gold-400 transition-colors">
            TIRAN
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8 text-xs uppercase tracking-[0.15em] font-medium text-stone-300">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`transition-colors py-1 relative ${
                link.active
                  ? 'text-gold-400 font-semibold'
                  : 'hover:text-gold-300'
              }`}
            >
              {link.label}
              {link.active && (
                <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-gold-400" />
              )}
            </a>
          ))}

          <span className="h-3 w-[1px] bg-stone-700 mx-2" />

          <a
            href="#login"
            className="hover:text-gold-300 transition-colors text-stone-300"
          >
            Log In / Registration
          </a>
        </nav>

        {/* Right CTA Button */}
        <div className="hidden lg:block">
          <button
            onClick={onBookTable}
            className="px-6 py-2.5 border border-gold-500/60 hover:border-gold-400 bg-gold-500/10 hover:bg-gold-500/20 text-gold-300 font-serif text-sm uppercase tracking-[0.15em] transition-all duration-300 hover:shadow-gold-glow flex items-center gap-2"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Table</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={onBookTable}
            className="px-4 py-1.5 border border-gold-500/60 text-gold-300 font-serif text-xs uppercase tracking-wider"
          >
            Book Table
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-stone-300 hover:text-gold-400"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#150404] border-b border-gold-500/30 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block text-sm uppercase tracking-wider ${
                link.active ? 'text-gold-400 font-semibold' : 'text-stone-300'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-stone-800">
            <a
              href="#login"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm uppercase tracking-wider text-stone-300"
            >
              Log In / Registration
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
