// Kiosk QR flow: simulated scan, AI verification steps and results.
import { useState, useEffect } from 'react';
import {
  ScanLine, Check, ShieldCheck, Cpu, Wifi, Sparkles,
} from 'lucide-react';
import { QRCode } from '../components/QRCode';
import { LOCATIONS, locById, pick, stageOf } from '../data';

export function QrFlow({ s, onConfirm, presetLoc }) {
  const [phase, setPhase] = useState('scan');
  const [step, setStep] = useState(0);
  const [res, setRes] = useState(null);
  useEffect(() => {
    if (phase !== 'verify') return;
    if (step >= 3) { const t = setTimeout(() => setPhase('result'), 600); return () => clearTimeout(t); }
    const t = setTimeout(() => setStep(x => x + 1), 1250);
    return () => clearTimeout(t);
  }, [phase, step]);
  const simulate = () => {
    const loc = presetLoc || pick(LOCATIONS.filter(l => l.open));
    const liters = Math.round((1.8 + Math.random() * 2.8) * 10) / 10;
    const A = Math.random() > 0.3;
    const base = Math.round(liters * 20);
    const quality = A ? 15 : 5;
    const streakBonus = 10;
    setRes({ loc: loc.id, liters, grade: A ? 'A' : 'B', purity: A ? 94 + Math.floor(Math.random() * 5) : 82 + Math.floor(Math.random() * 7), weight: Math.round(liters * 0.92 * 100) / 100, base, quality, streakBonus, points: base + quality + streakBonus });
    setPhase('verify'); setStep(0);
  };
  const L = res && locById(res.loc);
  const steps = [
    { icon: Wifi, t: 'Connecting to Smart Kiosk', d: L ? `${L.name} · ID ${L.id.toUpperCase()}-07` : '' },
    { icon: Cpu, t: 'AI verifying oil purity & weight sensor data', d: 'Spectral scan, load cell and water content.' },
    { icon: ShieldCheck, t: 'Fraud check passed & points issued', d: 'Location, time and volume cross-checked.' },
  ];
  return (
    <>
      {phase === 'scan' && (
        <div className="flex-1 overflow-y-auto noscroll px-6 py-5 flex flex-col items-center [justify-content:safe_center]">
          <div className="relative h-64 w-64 rounded-3xl overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900">
            <div className="absolute inset-0 opacity-30 grid place-items-center"><QRCode text="kiosk" size={150} /></div>
            {['top-3 left-3 border-t-4 border-l-4 rounded-tl-2xl', 'top-3 right-3 border-t-4 border-r-4 rounded-tr-2xl', 'bottom-3 left-3 border-b-4 border-l-4 rounded-bl-2xl', 'bottom-3 right-3 border-b-4 border-r-4 rounded-br-2xl'].map(c => <span key={c} className={`absolute h-10 w-10 border-amber-400 ${c}`} />)}
            <span className="absolute left-4 right-4 h-0.5 bg-amber-300 shadow-[0_0_14px_4px_rgba(252,211,77,.7)]" style={{ animation: 'scan 2.4s ease-in-out infinite' }} />
          </div>
          <p className="mt-5 text-center text-sm font-semibold text-emerald-100">Point your camera at the QR sticker on the kiosk screen after pouring your oil.</p>
          {presetLoc && <p className="mt-1 text-xs font-bold text-amber-300">At {presetLoc.name}</p>}
          <button onClick={simulate} className="mt-6 w-full min-h-[54px] rounded-2xl bg-amber-400 text-amber-950 font-display text-lg font-semibold flex items-center justify-center gap-2 hover:bg-amber-300">
            <ScanLine size={22} />Simulate QR Scan
          </button>
          <p className="mt-2 text-[11px] text-emerald-200/70 font-semibold">Prototype: no camera is used.</p>
        </div>
      )}

      {phase === 'verify' && (
        <div className="flex-1 overflow-y-auto noscroll px-5 py-5 flex flex-col [justify-content:safe_center]">
          <div className="mx-auto mb-6 grid h-24 w-24 place-items-center rounded-full bg-emerald-500/20 relative">
            <span className="absolute inset-0 rounded-full border-4 border-emerald-400/30 border-t-amber-300" style={{ animation: 'ray 1s linear infinite' }} />
            <Cpu size={40} className="text-emerald-300" />
          </div>
          <div className="space-y-3">
            {steps.map((x, k) => {
              const st = step > k ? 'done' : step === k ? 'run' : 'wait';
              return (
                <div key={k} className={`flex items-center gap-3 rounded-2xl p-3.5 transition ${st === 'wait' ? 'bg-white/5 opacity-50' : 'bg-white/10'}`}>
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${st === 'done' ? 'bg-emerald-500' : st === 'run' ? 'bg-amber-400 text-amber-950' : 'bg-white/10'}`}>
                    {st === 'done' ? <Check size={20} /> : <x.icon size={20} />}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-extrabold">{k + 1}. {x.t}{st === 'run' ? '…' : ''}</p>
                    <p className="text-xs text-emerald-200 font-semibold">{x.d}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {phase === 'result' && res && (
        <div className="flex-1 overflow-y-auto noscroll px-5 pb-6 pt-2">
          <div className="pop mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500"><ShieldCheck size={32} /></div>
          <p className="text-center font-display text-2xl font-semibold mt-2">+{res.points} points</p>
          <p className="text-center text-sm text-emerald-200 font-semibold">{L.name}</p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[['Volume', res.liters.toFixed(1) + ' L'], ['Quality', 'Grade ' + res.grade], ['Purity', res.purity + '%']].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-white/10 p-3 text-center"><p className="text-[11px] font-bold text-emerald-200">{k}</p><p className="font-display text-lg font-semibold">{v}</p></div>
            ))}
          </div>
          <div className="mt-3 rounded-2xl bg-white/10 p-4 text-sm font-semibold space-y-1.5">
            <div className="flex justify-between"><span className="text-emerald-100">Load cell weight</span><span>{res.weight} kg</span></div>
            <div className="flex justify-between"><span className="text-emerald-100">Base ({res.liters.toFixed(1)} L × 20)</span><span>+{res.base}</span></div>
            <div className="flex justify-between"><span className="text-emerald-100">Quality bonus (Grade {res.grade})</span><span>+{res.quality}</span></div>
            <div className="flex justify-between"><span className="text-emerald-100">Streak bonus</span><span>+{res.streakBonus}</span></div>
            <div className="flex justify-between border-t border-white/15 pt-1.5 font-extrabold text-amber-300"><span>Total</span><span>+{res.points} pts</span></div>
          </div>
          {stageOf(s.lifetime + res.points) > stageOf(s.lifetime) && (
            <p className="mt-3 flex items-center gap-2 rounded-2xl bg-amber-400/20 p-3 text-sm font-extrabold text-amber-200"><Sparkles size={18} />Your monster is about to evolve!</p>
          )}
          <button onClick={() => onConfirm(res)} className="mt-4 w-full min-h-[54px] rounded-2xl bg-amber-400 text-amber-950 font-display text-lg font-semibold hover:bg-amber-300">Confirm & feed my monster</button>
        </div>
      )}
    </>
  );
}
