import React, { useEffect } from 'react';
import { X } from '../icons/X';

interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

const Dialog: React.FC<DialogProps> = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" aria-hidden="true" onClick={onClose}></div>

      <div className="relative z-10 w-full max-w-4xl transform rounded-lg bg-card text-card-foreground shadow-xl transition-all">
        <div className="flex items-start justify-between p-6 border-b rounded-t">
          {title && <h3 className="text-lg font-semibold" id="modal-title">{title}</h3>}
          <button type="button" onClick={onClose} className="p-1 text-muted-foreground rounded-md hover:bg-accent">
            <X className="w-6 h-6" />
            <span className="sr-only">Close</span>
          </button>
        </div>
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export { Dialog };
