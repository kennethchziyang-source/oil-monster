// Shared building blocks: bottom sheet, card and page header.
import { useEffect } from 'react';
import {
  X,
} from 'lucide-react';

export function Sheet({ onClose, children, label }) {
  useEffect(() => {
    const k = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="absolute inset-0 z-40 flex items-end" role="dialog" aria-label={label}>
      <div className="absolute inset-0 bg-emerald-950/45 fade" onClick={onClose} />
      <div className="sheet relative w-full max-h-[88%] overflow-y-auto noscroll bg-white rounded-t-[28px] p-5 pb-7 shadow-2xl">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200" />
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 h-11 w-11 grid place-items-center rounded-full text-slate-500 hover:bg-slate-100"><X size={20} /></button>
        {children}
      </div>
    </div>
  );
}

export function Card({ className = '', children, ...p }) {
  return <div className={`bg-white rounded-3xl shadow-[0_2px_14px_rgba(16,80,50,.07)] ${className}`} {...p}>{children}</div>;
}

export function Header({ title, sub, right }) {
  return (
    <div className="flex items-end justify-between px-5 pt-5 pb-3">
      <div>
        <h1 className="font-display text-[28px] leading-tight font-semibold text-emerald-950">{title}</h1>
        {sub && <p className="text-sm text-slate-500 font-semibold">{sub}</p>}
      </div>
      {right}
    </div>
  );
}
