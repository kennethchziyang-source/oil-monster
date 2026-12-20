// Home tab: monster card, stats, impact and recent donations.
import { useState, useEffect, useRef } from 'react';
import {
  Droplet, Droplets, Flame, QrCode, Check, Sparkles, Leaf, Waves,
  Fuel, ChevronRight, Lightbulb, Star, LogOut,
} from 'lucide-react';
import { Monster } from '../components/Monster';
import { Card, Header } from '../components/ui';
import { FACTS, IMPACT, STAGES, fmtDate, locById, moodOf, pick, stageOf } from '../data';

export function Dashboard({ s, openScan, openCheck, openDonation, logout }) {
  const stage = stageOf(s.lifetime);
  const S = STAGES[stage], next = STAGES[stage + 1];
  const pct = next ? Math.min(100, ((s.lifetime - S.min) / (next.min - S.min)) * 100) : 100;
  const mood = moodOf(s.streak);
  const [bouncing, setBouncing] = useState(false);
  const [fact, setFact] = useState(null);
  const timer = useRef();
  const poke = () => {
    setBouncing(false); requestAnimationFrame(() => setBouncing(true));
    setFact(pick(FACTS));
    clearTimeout(timer.current); timer.current = setTimeout(() => setFact(null), 5000);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  const hr = new Date().getHours();
  const greet = hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="pb-28">
      <div className="flex items-center justify-between gap-2 px-5 pt-4">
        <span className="flex items-center gap-2 text-sm font-extrabold text-emerald-800">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-600 text-white">{(s.user?.name || 'R').slice(0, 1).toUpperCase()}</span>
          {s.user?.name || 'Recycler'}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="flex items-center gap-1.5 rounded-full bg-amber-100 text-amber-800 px-3 py-1.5 font-extrabold text-sm" title="Day streak"><Flame size={16} className="text-orange-500" />{s.streak}</span>
          <button onClick={logout} className="flex min-h-[40px] items-center gap-1 rounded-full bg-white px-3 text-xs font-extrabold text-slate-600 shadow-sm ring-1 ring-slate-200 hover:text-red-600"><LogOut size={15} />Log out</button>
        </div>
      </div>
      <Header title={`${greet}, ${(s.user?.name || 'Recycler').split(' ')[0]}!`} sub="Your monster is waiting for a snack." />

      {/* Monster card */}
      <div className="px-4">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-b from-emerald-500 to-emerald-700 text-white p-4 pt-3 shadow-lg">
          <div className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/10" />
          <div className="absolute -left-14 bottom-8 h-36 w-36 rounded-full bg-amber-300/20" />
          <div className="relative flex items-center justify-between">
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">Feed the Monster</span>
            <span className="rounded-full bg-white px-2.5 py-1 text-xs font-extrabold text-emerald-700">Stage {stage + 1}/6</span>
          </div>
          <button onClick={poke} aria-label="Poke your Oil Monster for an eco fact"
            className="relative mx-auto mt-1 flex h-[232px] w-full items-end justify-center rounded-3xl">
            <div className={bouncing ? 'bounce' : 'bob'} onAnimationEnd={() => setBouncing(false)}>
              <Monster stage={stage} mood={mood.face} />
            </div>
            {fact && (
              <div className="pop absolute left-1 right-1 top-0 rounded-2xl bg-white text-emerald-950 p-3 text-left text-[13px] font-bold shadow-xl">
                <span className="flex items-center gap-1 text-amber-600 text-xs mb-0.5"><Lightbulb size={14} />Eco fact</span>{fact}
              </div>
            )}
          </button>
          <p className="text-center font-display text-2xl font-semibold mt-1">{S.name}</p>
          <p className="text-center text-xs text-emerald-100 font-semibold">Tap me for an eco fact!</p>
          <div className="mt-3">
            <div className="flex justify-between text-xs font-bold text-emerald-50 mb-1.5">
              <span>{s.lifetime} lifetime pts</span>
              <span>{next ? `${next.min - s.lifetime} pts to ${next.name}` : 'Max evolution reached'}</span>
            </div>
            <div className="h-3.5 rounded-full bg-emerald-900/40 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-amber-300 to-yellow-200 transition-all duration-700" style={{ width: pct + '%' }} />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-2xl bg-white/15 px-3 py-2">
            <span className="text-xs font-bold text-emerald-100">Monster mood</span>
            <span className="font-display text-base font-semibold">{mood.label}</span>
            <span className="ml-auto text-xs text-emerald-50 text-right">{mood.tip}</span>
          </div>
        </div>
      </div>

      {/* Scan CTA */}
      <div className="px-4 mt-4">
        <button onClick={openScan} className="w-full flex items-center gap-3 rounded-3xl bg-amber-400 hover:bg-amber-300 active:scale-[.98] transition text-amber-950 p-4 shadow-md">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/60"><QrCode size={26} /></span>
          <span className="text-left">
            <span className="block font-display text-xl font-semibold leading-tight">Scan Kiosk QR</span>
            <span className="block text-[13px] font-semibold opacity-80">Log a drop-off and feed your monster</span>
          </span>
          <ChevronRight className="ml-auto" />
        </button>
        <button onClick={openCheck} className="mt-2.5 w-full flex items-center gap-3 rounded-3xl bg-white hover:bg-emerald-50 active:scale-[.98] transition p-4 shadow-[0_2px_14px_rgba(16,80,50,.07)] ring-1 ring-emerald-100">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700"><Sparkles size={24} /></span>
          <span className="text-left">
            <span className="block font-display text-lg font-semibold leading-tight text-emerald-950">AI Oil Check</span>
            <span className="block text-[13px] font-semibold text-slate-500">Is my oil donatable? Check before you go.</span>
          </span>
          <ChevronRight className="ml-auto text-slate-300" />
        </button>
      </div>

      {/* Hero stats */}
      <div className="grid grid-cols-3 gap-2.5 px-4 mt-4">
        {[
          { icon: Droplets, v: s.liters.toFixed(1), u: 'L recycled', c: 'text-amber-500' },
          { icon: Flame, v: s.streak, u: 'day streak', c: 'text-orange-500' },
          { icon: Star, v: s.spendable, u: 'points', c: 'text-emerald-600' },
        ].map(x => (
          <Card key={x.u} className="p-3 text-center">
            <x.icon size={20} className={`mx-auto ${x.c}`} />
            <p className="font-display text-2xl font-semibold text-emerald-950 mt-1">{x.v}</p>
            <p className="text-[11px] font-bold text-slate-500">{x.u}</p>
          </Card>
        ))}
      </div>

      {/* Impact */}
      <div className="px-4 mt-4">
        <Card className="p-4">
          <h2 className="font-display text-lg font-semibold text-emerald-950">Your real-world impact</h2>
          <div className="mt-3 space-y-3">
            {[
              { icon: Waves, label: 'Water protected', v: (s.liters * IMPACT.water).toLocaleString('en-MY', { maximumFractionDigits: 0 }), u: 'L', c: 'bg-sky-100 text-sky-600' },
              { icon: Fuel, label: 'Biodiesel produced', v: (s.liters * IMPACT.biodiesel).toFixed(1), u: 'L', c: 'bg-amber-100 text-amber-600' },
              { icon: Leaf, label: 'CO₂ avoided', v: (s.liters * IMPACT.co2).toFixed(1), u: 'kg', c: 'bg-emerald-100 text-emerald-600' },
            ].map(x => (
              <div key={x.label} className="flex items-center gap-3">
                <span className={`grid h-10 w-10 place-items-center rounded-2xl ${x.c}`}><x.icon size={20} /></span>
                <span className="text-sm font-bold text-slate-600">{x.label}</span>
                <span className="ml-auto font-display text-xl font-semibold text-emerald-950">{x.v} <span className="text-sm text-slate-400">{x.u}</span></span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-slate-400">Estimates: 1 L oil can foul ~1,000 L water; ~0.9 L biodiesel and ~2.4 kg CO₂ saved per litre.</p>
        </Card>
      </div>

      {/* Recent donations */}
      <div className="px-4 mt-4">
        <h2 className="font-display text-lg font-semibold text-emerald-950 px-1 mb-2">Recent donations</h2>
        <Card className="divide-y divide-slate-100 overflow-hidden">
          {s.donations.slice(0, 6).map(d => {
            const L = locById(d.loc);
            return (
              <button key={d.id} onClick={() => openDonation(d)} className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-emerald-50/60 min-h-[60px]">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-amber-100 text-amber-600"><Droplet size={18} /></span>
                <span className="flex-1">
                  <span className="block text-sm font-extrabold text-emerald-950">{L.name}</span>
                  <span className="block text-xs text-slate-500 font-semibold">{fmtDate(d.date)} · {d.liters.toFixed(1)} L · Grade {d.grade}</span>
                </span>
                <span className="font-display text-base font-semibold text-emerald-600">+{d.points}</span>
                <ChevronRight size={16} className="text-slate-300" />
              </button>
            );
          })}
        </Card>
      </div>
    </div>
  );
}
