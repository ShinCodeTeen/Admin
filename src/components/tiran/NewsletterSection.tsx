import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setEmail('');
    }
  };

  return (
    <section className="py-16 bg-[#120303] text-stone-300 relative px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="bg-[#0D0B0B] border border-[#3A1414] hover:border-gold-500/40 transition-colors p-10 md:p-16 text-center relative shadow-luxe">
          {/* Gold Decorative Corner Markers */}
          <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold-500/50" />
          <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gold-500/50" />
          <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-gold-500/50" />
          <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold-500/50" />

          {/* Newsletter Subheading */}
          <div className="flex items-center justify-center gap-3 text-stone-400 font-serif text-sm tracking-[0.25em] capitalize mb-3">
            <span className="w-6 h-[1px] bg-gold-500/40" />
            <span>Newsletter</span>
            <span className="w-6 h-[1px] bg-gold-500/40" />
          </div>

          {/* Main Title */}
          <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-[0.12em] text-[#E5C158] drop-shadow-md mb-3">
            Subscribe To Our Newsletter
          </h2>

          <p className="text-stone-400 text-xs md:text-sm font-sans tracking-wider mb-8">
            And never miss latest Updates!
          </p>

          {subscribed ? (
            <div className="p-4 rounded bg-gold-500/20 border border-gold-500/60 text-gold-300 flex items-center justify-center gap-2 max-w-md mx-auto animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-gold-400" />
              <span className="font-serif text-sm">Thank you for subscribing to TIRAN updates!</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-stretch justify-center gap-3 max-w-xl mx-auto"
            >
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-transparent border border-stone-700 focus:border-gold-400 px-5 py-3 text-sm text-stone-200 placeholder-stone-500 outline-none font-sans tracking-wide transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-[#E5C158] hover:bg-gold-400 text-[#120303] font-serif font-semibold text-sm uppercase tracking-[0.15em] transition-all duration-300 hover:shadow-gold-glow flex items-center justify-center gap-2 shrink-0"
              >
                <span>Subscribe</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
