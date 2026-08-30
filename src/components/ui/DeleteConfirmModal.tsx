import React from 'react';
import { Modal } from './Modal';
import { Trash2, AlertTriangle, Loader2 } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  productName?: string;
  isDeleting?: boolean;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Delete Product',
  productName = 'this product',
  isDeleting = false,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="sm">
      <div className="text-center py-2 font-sans">
        <div className="w-14 h-14 bg-rose-950/60 text-rose-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-rose-800/60 shadow-lg">
          <AlertTriangle className="w-7 h-7" />
        </div>
        <h4 className="font-serif text-2xl font-bold text-stone-100 mb-2">{title}</h4>
        <p className="text-stone-300 text-xs mb-6 leading-relaxed">
          Are you sure you want to delete <span className="font-semibold text-gold-300">"{productName}"</span>? This action cannot be undone.
        </p>

        <div className="flex gap-3 justify-center font-serif text-xs uppercase tracking-wider">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="px-5 py-2.5 rounded-xl border border-stone-800 text-stone-400 hover:text-stone-200 hover:bg-stone-900 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="px-5 py-2.5 rounded-xl bg-rose-900/80 hover:bg-rose-800 text-rose-100 font-bold border border-rose-700/60 transition-all flex items-center gap-2"
          >
            {isDeleting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4" />
                Delete Product
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
};
