// Full-screen overlays: evolution animation, fact popup, donation details.
import { useState, useEffect } from 'react';
import {
  Droplets, Waves, Award, Lightbulb, Star,
} from 'lucide-react';
import { Monster } from './Monster';
import { Sheet } from './ui';
import { IMPACT, STAGES, TIPS, fmtDate, locById } from '../data';

export function Evolution({ from, to, onClose }) {
  const [shown, setShown] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShown(true), 900); return () => clearTimeout(t); }, []);
  return (
    <div className="absolute inset-0 z-50 bg-gradient-to-b from-emerald-900 to-emerald-950 text-white overflow-y-auto noscroll fade" role="dialog" aria-label="Evolution">
     <div className="relative min-h-full flex flex-col items-center justify-center px-6 py-10 overflow-hidden">
      <div className="absolute h-[560px] w-[560px] opacity-25" style={{ background: 'repeating-conic-gradient(#fde68a 0 10deg, transparent 10deg 20deg)', animation: 'ray 18s linear infinite', borderRadius: '50%' }} />
      {[...Array(14)].map((_, k) => <span key={k} className="absolute h-2.5 w-2.5 rounded-full" style={{ left: (8 + k * 6.3) + '%', bottom: '18%', background: k % 2 ? '#fde047' : '#6ee7b7', animation: `rise ${1.6 + (k % 4) * 0.4}s ${k * 0.12}s ease-out infinite` }} />)}
      <p className="relative font-display text-4xl font-semibold text-amber-300">Evolution!</p>
      <div className="relative mt-4 h-[240px] w-[240px] grid place-items-center">
        {!shown ? <div className="shrink"><Monster stage={from} /></div> : <div className="pop"><Monster stage={to} mood="wow" /></div>}
      </div>
      {shown && (
        <div className="relative text-center pop">
          <p className="text-sm font-bold text-emerald-200">{STAGES[from].name} evolved into</p>
          <p className="font-display text-3xl font-semibold">{STAGES[to].name}</p>
          <p className="mt-1 text-xs font-bold text-emerald-200">Stage {to + 1} of 6{STAGES[to + 1] ? ` · next at ${STAGES[to + 1].min} pts` : ' · final form'}</p>
          <button onClick={onClose} className="mt-6 min-h-[50px] px-8 rounded-2xl bg-amber-400 text-amber-950 font-display text-lg font-semibold">Awesome!</button>
        </div>
      )}
     </div>
    </div>
  );
}

export function FactPopup({ fact, points, onClose }) {
  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center p-6" role="dialog" aria-label="Did you know">
      <div className="absolute inset-0 bg-emerald-950/50 fade" onClick={onClose} />
      <div className="pop relative w-full max-h-full overflow-y-auto noscroll rounded-[28px] bg-white p-6 text-center shadow-2xl">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-amber-100 text-amber-600"><Lightbulb size={28} /></span>
        <p className="mt-3 font-display text-2xl font-semibold text-emerald-950">Did you know?</p>
        <p className="mt-2 text-[15px] font-semibold text-slate-600 leading-relaxed">{fact}</p>
        {points && <p className="mt-3 text-sm font-extrabold text-emerald-600">+{points} pts added · streak extended</p>}
        <button onClick={onClose} className="mt-5 w-full min-h-[50px] rounded-2xl bg-emerald-600 text-white font-extrabold">Nice!</button>
      </div>
    </div>
  );
}

export function DonationSheet({ d, onClose }) {
  const L = locById(d.loc);
  return (
    <Sheet onClose={onClose} label="Donation details">
      <p className="text-xs font-extrabold text-emerald-600">Drop-off · {fmtDate(d.date)}</p>
      <h2 className="font-display text-2xl font-semibold text-emerald-950 pr-10">{L.name}</h2>
      <p className="text-sm text-slate-500 font-semibold">{L.address}</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[['Volume', d.liters.toFixed(1) + ' L', Droplets], ['Grade', d.grade, Award], ['Points', '+' + d.points, Star]].map(([k, v, I]) => (
          <div key={k} className="rounded-2xl bg-slate-50 p-3 text-center"><I size={18} className="mx-auto text-amber-500" /><p className="font-display text-xl font-semibold text-emerald-950 mt-1">{v}</p><p className="text-[11px] font-bold text-slate-500">{k}</p></div>
        ))}
      </div>
      <div className="mt-3 rounded-2xl bg-sky-50 p-3 text-sm font-semibold text-sky-900 flex gap-2"><Waves size={18} className="shrink-0 text-sky-500" />Protected an estimated {(d.liters * IMPACT.water).toLocaleString('en-MY')} L of water and made ~{(d.liters * IMPACT.biodiesel).toFixed(1)} L of {L.path.toLowerCase()} feedstock.</div>
      <div className="mt-3 rounded-3xl bg-gradient-to-br from-amber-100 to-amber-50 p-4">
        <p className="flex items-center gap-1.5 text-xs font-extrabold text-amber-700"><Lightbulb size={14} />Eco-knowledge</p>
        <p className="mt-1 text-sm font-semibold text-amber-950">{d.tip || TIPS[d.loc]}</p>
      </div>
    </Sheet>
  );
}
