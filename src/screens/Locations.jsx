// Locations tab: illustrative map, kiosk list and kiosk detail sheet.
import {
  MapPin, QrCode, Clock, Navigation, Lightbulb, Recycle, Package,
} from 'lucide-react';
import { Card, Header, Sheet } from '../components/ui';
import { LOCATIONS } from '../data';
import { Learn } from './Learn';

export function Locations({ openLoc, selected }) {
  const capTone = c => c >= 90 ? ['Almost full', 'bg-red-100 text-red-700', 'bg-red-500'] : c >= 70 ? ['Filling up', 'bg-amber-100 text-amber-700', 'bg-amber-500'] : ['Plenty of space', 'bg-emerald-100 text-emerald-700', 'bg-emerald-500'];
  return (
    <div className="pb-28">
      <Header title="Drop-off kiosks" sub="Six Smart Oil Kiosks near Gelugor." />
      <div className="px-4">
        <div className="relative h-[250px] rounded-[28px] overflow-hidden shadow-md bg-[#d9f0dc]">
          <svg viewBox="0 0 360 250" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <path d="M260 0 H360 V250 H300 C280 200 300 150 286 110 C276 80 250 60 260 0Z" fill="#9fd8ef" />
            <path d="M300 250 C286 210 310 160 296 120" stroke="#bfe6f5" strokeWidth="6" fill="none" />
            <ellipse cx="90" cy="70" rx="60" ry="34" fill="#bfe5b5" />
            <ellipse cx="200" cy="200" rx="46" ry="26" fill="#bfe5b5" />
            <g stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round">
              <path d="M0 150 C80 140 160 170 280 120" /><path d="M150 0 C160 80 140 160 170 250" /><path d="M20 250 C60 190 90 120 70 0" />
            </g>
            <g stroke="#fde68a" strokeWidth="3" fill="none" strokeDasharray="8 8"><path d="M0 150 C80 140 160 170 280 120" /></g>
          </svg>
          <div className="absolute left-[46%] top-[66%] -translate-x-1/2 -translate-y-1/2">
            <span className="block h-4 w-4 rounded-full bg-sky-500 ring-4 ring-sky-200" title="You are here" />
          </div>
          {LOCATIONS.map(l => {
            const on = selected === l.id;
            return (
              <button key={l.id} onClick={() => openLoc(l)} aria-label={l.name}
                className="absolute -translate-x-1/2 -translate-y-full flex flex-col items-center"
                style={{ left: l.x + '%', top: (l.y + 12) + '%' }}>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold shadow mb-0.5 whitespace-nowrap ${on ? 'bg-emerald-700 text-white' : 'bg-white text-emerald-900'}`}>{l.area}</span>
                <MapPin size={on ? 34 : 28} className={l.cap >= 90 ? 'text-red-500' : l.open ? 'text-emerald-600' : 'text-slate-400'} fill="#fff" strokeWidth={2.4} />
              </button>
            );
          })}
          <span className="absolute bottom-2 left-3 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-bold text-slate-600">Illustrative map · sample kiosks</span>
        </div>
      </div>
      <div className="px-4 mt-4 space-y-2.5">
        {LOCATIONS.map(l => {
          const [txt, tone, bar] = capTone(l.cap);
          return (
            <button key={l.id} onClick={() => openLoc(l)} className="w-full text-left">
              <Card className={`p-4 hover:ring-2 hover:ring-emerald-300 transition ${selected === l.id ? 'ring-2 ring-emerald-500' : ''}`}>
                <div className="flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-emerald-100 text-emerald-700"><Recycle size={22} /></span>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-extrabold text-emerald-950 leading-tight">{l.name}</p>
                      <span className="text-sm font-extrabold text-emerald-700 whitespace-nowrap">{l.km} km</span>
                    </div>
                    <p className="text-xs text-slate-500 font-semibold mt-0.5">{l.open ? 'Open now' : 'Closed now'} · {l.hours}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-2 flex-1 rounded-full bg-slate-100 overflow-hidden"><div className={`h-full ${bar}`} style={{ width: l.cap + '%' }} /></div>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${tone}`}>{txt}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function LocationSheet({ loc, onClose, openScan }) {
  const tone = loc.cap >= 90 ? 'text-red-600' : loc.cap >= 70 ? 'text-amber-600' : 'text-emerald-600';
  return (
    <Sheet onClose={onClose} label={loc.name}>
      <p className="text-xs font-extrabold text-emerald-600">{loc.area} · {loc.km} km away</p>
      <h2 className="font-display text-2xl font-semibold text-emerald-950 pr-10 leading-tight">{loc.name}</h2>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {[
          { icon: MapPin, k: 'Address', v: loc.address },
          { icon: Clock, k: 'Hours', v: `${loc.hours}${loc.open ? '' : ' (closed now)'}` },
          { icon: Navigation, k: 'Distance', v: `${loc.km} km · ~${Math.round(loc.km * 4 + 2)} min ride` },
          { icon: Package, k: 'Capacity', v: <span className={tone}>{loc.cap}% full</span> },
        ].map(x => (
          <div key={x.k} className="rounded-2xl bg-slate-50 p-3">
            <p className="flex items-center gap-1 text-[11px] font-bold text-slate-500"><x.icon size={13} />{x.k}</p>
            <p className="text-sm font-bold text-emerald-950 mt-0.5">{x.v}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs font-extrabold text-slate-500">Accepted oil types</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {loc.types.map(t => <span key={t} className="rounded-full bg-amber-100 text-amber-800 px-3 py-1 text-xs font-bold">{t}</span>)}
        <span className="rounded-full bg-slate-100 text-slate-500 px-3 py-1 text-xs font-bold line-through">Motor oil</span>
      </div>
      <div className="mt-4 rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-white p-4">
        <p className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-100"><Lightbulb size={14} />Learn more · becomes {loc.path.toLowerCase()}</p>
        <p className="mt-1 text-sm font-semibold leading-relaxed">{loc.learn}</p>
      </div>
      <button onClick={openScan} className="mt-4 w-full min-h-[50px] rounded-2xl bg-amber-400 hover:bg-amber-300 font-display text-lg font-semibold text-amber-950 flex items-center justify-center gap-2">
        <QrCode size={20} />I’m here, scan the kiosk
      </button>
    </Sheet>
  );
}
