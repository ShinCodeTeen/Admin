import React, { useState } from 'react';
import { X, Calendar as CalendarIcon, Users, Clock, CheckCircle2 } from 'lucide-react';

interface BookTableModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookTableModal: React.FC<BookTableModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '2026-09-05',
    time: '19:00',
    guests: '2',
    notes: '',
  });

  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setConfirmed(true);
    }
  };

  const handleReset = () => {
    setConfirmed(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark Overlay Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card Container */}
      <div className="relative w-full max-w-lg bg-[#150404] border border-gold-500/40 p-8 shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Decorative Gold Corner Markers */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold-500/50" />
        <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gold-500/50" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-gold-500/50" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold-500/50" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-gold-400 transition-colors p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {confirmed ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-gold-500/10 text-gold-400 rounded-full flex items-center justify-center mx-auto border border-gold-500/40">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-3xl text-gold-300">Reservation Confirmed</h3>
            <p className="text-stone-300 text-sm font-sans leading-relaxed">
              Thank you, <span className="font-semibold text-white">{formData.name}</span>. Your table for{' '}
              <span className="text-gold-400 font-bold">{formData.guests} guests</span> on{' '}
              <span className="text-gold-400 font-bold">{formData.date}</span> at{' '}
              <span className="text-gold-400 font-bold">{formData.time}</span> has been requested.
            </p>
            <p className="text-stone-400 text-xs font-sans">
              Our concierge will contact you at {formData.phone} shortly.
            </p>
            <button
              onClick={handleReset}
              className="mt-4 px-8 py-2.5 bg-gold-500 text-mahogany-900 font-serif font-semibold text-sm uppercase tracking-wider hover:bg-gold-400 transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <div>
            <div className="text-center mb-6">
              <span className="font-serif text-3xl tracking-[0.2em] text-[#E5C158] uppercase block">
                Book A Table
              </span>
              <p className="text-stone-400 text-xs font-sans tracking-widest uppercase mt-1">
                TIRAN Fine Dining & Steakhouse
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
              <div>
                <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alexander Vance"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#0D0303] border border-stone-700 focus:border-gold-400 px-4 py-2.5 text-stone-200 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +420 123 456 789"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#0D0303] border border-stone-700 focus:border-gold-400 px-4 py-2.5 text-stone-200 outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-[#0D0303] border border-stone-700 focus:border-gold-400 px-3 py-2.5 text-stone-200 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                    Time
                  </label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-[#0D0303] border border-stone-700 focus:border-gold-400 px-3 py-2.5 text-stone-200 outline-none transition-colors cursor-pointer"
                  >
                    <option value="18:00">18:00</option>
                    <option value="19:00">19:00</option>
                    <option value="20:00">20:00</option>
                    <option value="21:00">21:00</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                    Guests
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full bg-[#0D0303] border border-stone-700 focus:border-gold-400 px-3 py-2.5 text-stone-200 outline-none transition-colors cursor-pointer"
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="6">6 Guests</option>
                    <option value="8">8+ Guests</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                  Special Requests / Dietary Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Seating preferences or celebration details..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-[#0D0303] border border-stone-700 focus:border-gold-400 px-4 py-2 text-stone-200 outline-none transition-colors"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#E5C158] hover:bg-gold-400 text-[#120303] font-serif font-bold text-sm uppercase tracking-[0.15em] transition-all hover:shadow-gold-glow"
                >
                  Confirm Reservation
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
