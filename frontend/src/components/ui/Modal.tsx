import { useEffect, type ReactNode } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}

export default function Modal({ open, onClose, children, wide }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm anim-fade-in"
        onClick={onClose}
      />
      {/* Content */}
      <div
        className={`relative z-10 w-full ${wide ? 'max-w-3xl' : 'max-w-xl'} rounded-2xl border border-zinc-700/50 bg-zinc-900/95 shadow-2xl shadow-black/50 anim-fade-up`}
      >
        {children}
      </div>
    </div>
  );
}
