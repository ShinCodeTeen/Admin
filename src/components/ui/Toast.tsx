import React, { useEffect } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useAppStore();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{
  toast: { id: string; type: 'success' | 'error' | 'info'; message: string };
  onClose: () => void;
}> = ({ toast, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-gold-400 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />,
    info: <Info className="w-5 h-5 text-gold-300 shrink-0" />,
  };

  const bgStyles = {
    success: 'bg-[#190606]/95 border-gold-500/40 shadow-gold-glow text-stone-100 font-serif tracking-wide',
    error: 'bg-rose-950/95 border-rose-800/60 shadow-lg text-rose-200 font-serif tracking-wide',
    info: 'bg-[#190606]/95 border-stone-800 shadow-luxe text-stone-200 font-serif tracking-wide',
  };

  return (
    <div
      className={`pointer-events-auto flex items-center justify-between gap-3 p-4 rounded-xl border backdrop-blur-md transition-all duration-300 transform translate-y-0 animate-in fade-in slide-in-from-bottom-2 ${bgStyles[toast.type]}`}
    >
      <div className="flex items-center gap-3">
        {icons[toast.type]}
        <p className="text-xs font-sans font-medium">{toast.message}</p>
      </div>
      <button
        onClick={onClose}
        className="text-stone-400 hover:text-gold-400 transition-colors p-1 rounded-full hover:bg-stone-900"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
