// Scanner modal that switches between Kiosk QR and AI Oil Check.
import { useState, useEffect } from 'react';
import {
  QrCode, X, Sparkles,
} from 'lucide-react';
import { CheckFlow } from './OilCheck';
import { QrFlow } from './QrFlow';

export function Scanner({ s, mode: initialMode, onClose, onConfirm, presetLoc, onFindKiosk }) {
  const [mode, setMode] = useState(initialMode || 'qr');
  useEffect(() => {
    const k = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="absolute inset-0 z-40 bg-emerald-950/95 text-white flex flex-col fade" role="dialog" aria-label={mode === 'qr' ? 'Scan kiosk QR' : 'AI oil check'}>
      <div className="flex items-center justify-between gap-3 px-4 pt-4">
        <div className="grid flex-1 grid-cols-2 rounded-2xl bg-white/10 p-1">
          {[['qr', 'Kiosk QR', QrCode], ['check', 'AI Oil Check', Sparkles]].map(([k, l, I]) => (
            <button key={k} onClick={() => setMode(k)} aria-pressed={mode === k}
              className={`min-h-[44px] rounded-xl text-sm font-extrabold flex items-center justify-center gap-1.5 transition ${mode === k ? 'bg-white text-emerald-900' : 'text-emerald-100 hover:bg-white/10'}`}>
              <I size={16} />{l}
            </button>
          ))}
        </div>
        <button onClick={onClose} aria-label="Close scanner" className="h-11 w-11 shrink-0 grid place-items-center rounded-full bg-white/10 hover:bg-white/20"><X size={20} /></button>
      </div>
      <p className="px-5 pt-3 font-display text-xl font-semibold">{mode === 'qr' ? 'Log a kiosk drop-off' : 'Is my oil donatable?'}</p>
      {mode === 'qr'
        ? <QrFlow s={s} presetLoc={presetLoc} onConfirm={onConfirm} />
        : <CheckFlow onFindKiosk={onFindKiosk} onClose={onClose} />}
    </div>
  );
}
