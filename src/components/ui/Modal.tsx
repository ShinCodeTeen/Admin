import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = 'md',
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const widthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        className={`relative w-full ${widthClasses[maxWidth]} bg-[#150404] shadow-2xl border border-gold-500/40 overflow-hidden transform transition-all z-10 animate-in fade-in zoom-in-95 duration-200`}
      >
        {/* Decorative Gold Corner Lines */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold-500/50" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold-500/50" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold-500/50" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold-500/50" />

        {title && (
          <div className="flex items-center justify-between px-6 py-5 border-b border-gold-500/20 bg-[#0F0303]">
            <h3 className="text-xl font-bold text-gold-300 font-serif tracking-wider">{title}</h3>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-stone-400 hover:text-gold-400 hover:bg-gold-500/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};
