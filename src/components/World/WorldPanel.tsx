import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface WorldPanelProps {
  title: string;
  icon: string;
  onClose: () => void;
  wide?: boolean;
  children: React.ReactNode;
}

/** Khung cửa sổ chung trong Virtual World. */
export const WorldPanel: React.FC<WorldPanelProps> = ({ title, icon, onClose, wide = false, children }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-rose-950/35 p-3 animate-fade-in">
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`flex max-h-full w-full flex-col overflow-hidden rounded-[2rem] border-4 border-white bg-[#fff8f3] shadow-2xl ${wide ? 'max-w-5xl' : 'max-w-2xl'}`}
      >
        <header className="flex items-center gap-3 bg-pink-100 px-5 py-3">
          <span className="text-3xl" aria-hidden="true">{icon}</span>
          <h2 className="flex-1 text-xl font-bold text-pink-900">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-pink-700 hover:bg-pink-50"
          >
            <X className="h-6 w-6" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</div>
      </section>
    </div>
  );
};

export const PrimaryButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ className = '', ...props }) => (
  <button
    {...props}
    className={`cursor-pointer rounded-full bg-pink-600 px-6 py-3 text-lg font-extrabold text-white shadow-[0_4px_0_#9d174d] transition-transform hover:bg-pink-500 active:translate-y-1 active:shadow-none disabled:cursor-default disabled:opacity-50 ${className}`}
  />
);
