// AI Oil Check: demo samples, photo upload and pass / warning / reject results.
import { useState, useEffect, useId } from 'react';
import {
  Check, CircleCheck, Navigation, Camera, Eye, ImagePlus, TriangleAlert, OctagonX,
  RotateCcw, Microscope, ScanSearch, Ban,
} from 'lucide-react';

export const CHECKS = {
  pass: {
    label: 'Used cooking oil', sub: 'Golden, cooled frying oil.', badge: 'Donatable!', icon: CircleCheck,
    tone: { chip: 'bg-emerald-400 text-emerald-950', ring: 'ring-emerald-400', soft: 'bg-emerald-400/15 text-emerald-100' },
    conf: 97,
    metrics: [['Clarity', 'Clear, 92%'], ['Solid particles', 'None detected'], ['Water content', 'Below 0.5%'], ['Chemical signature', 'Plant-based oil']],
    text: 'This looks like clean, cooled cooking oil with no chemical contamination. It is ready to pour into any Smart Kiosk.',
  },
  warn: {
    label: 'Oil with food debris and water', sub: 'Cloudy oil with crumbs and a water layer.', badge: 'Strain Before Donating', icon: TriangleAlert,
    tone: { chip: 'bg-amber-400 text-amber-950', ring: 'ring-amber-400', soft: 'bg-amber-400/15 text-amber-100' },
    conf: 91,
    metrics: [['Clarity', 'Cloudy, 61%'], ['Solid particles', 'Food debris found'], ['Water content', 'About 6%, settled layer'], ['Chemical signature', 'Plant-based oil']],
    text: 'The oil itself is fine, but crumbs and water would lower its grade and can clog the kiosk filter. A quick clean-up makes it donatable.',
  },
  reject: {
    label: 'Motor or non-cooking oil', sub: 'Dark engine oil from a car or motorbike.', badge: 'Not Donatable', icon: OctagonX,
    tone: { chip: 'bg-red-500 text-white', ring: 'ring-red-500', soft: 'bg-red-500/15 text-red-100' },
    conf: 98,
    metrics: [['Clarity', 'Opaque, 4%'], ['Solid particles', 'Metal fines detected'], ['Water content', 'Trace'], ['Chemical signature', 'Petroleum hydrocarbons']],
    text: 'The AI detected a petroleum-based oil with industrial additives. This is hazardous waste and must never go into a cooking-oil kiosk.',
  },
};
export const CHECK_STEPS = [
  { icon: Eye, t: 'Reading colour and clarity' },
  { icon: Microscope, t: 'Scanning for particles and water' },
  { icon: ScanSearch, t: 'Matching the chemical signature' },
];

export function OilJar({ kind, size = 120 }) {
  const uid = useId().replace(/:/g, '');
  const fill = { pass: ['#fde68a', '#f59e0b'], warn: ['#e9c46a', '#a16207'], reject: ['#44403c', '#0c0a09'] }[kind];
  return (
    <svg viewBox="0 0 100 120" width={size} height={size * 1.2} aria-hidden="true">
      <defs>
        <linearGradient id={'j' + uid} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={fill[0]} /><stop offset="1" stopColor={fill[1]} /></linearGradient>
        <linearGradient id={'r' + uid} x1="0" x2="1"><stop offset="0" stopColor="#a78bfa" /><stop offset=".35" stopColor="#38bdf8" /><stop offset=".65" stopColor="#4ade80" /><stop offset="1" stopColor="#f472b6" /></linearGradient>
        <clipPath id={'c' + uid}><path d="M22 34 H78 V104 Q78 112 70 112 H30 Q22 112 22 104Z" /></clipPath>
      </defs>
      <rect x="30" y="10" width="40" height="14" rx="4" fill="#64748b" />
      <rect x="27" y="22" width="46" height="8" rx="3" fill="#94a3b8" />
      <g clipPath={'url(#c' + uid + ')'}>
        <rect x="20" y="44" width="60" height="70" fill={'url(#j' + uid + ')'} />
        {kind === 'warn' && <>
          <rect x="20" y="96" width="60" height="18" fill="#cbd5e1" opacity=".85" />
          {[[34, 60, 3], [52, 72, 2.5], [64, 58, 3.5], [42, 82, 2.5], [58, 88, 3], [30, 76, 2]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="#78350f" />)}
        </>}
        {kind === 'reject' && <rect x="20" y="44" width="60" height="5" fill={'url(#r' + uid + ')'} opacity=".8" />}
        {kind === 'pass' && <rect x="28" y="50" width="6" height="50" rx="3" fill="#fff" opacity=".35" />}
      </g>
      <path d="M22 34 H78 V104 Q78 112 70 112 H30 Q22 112 22 104Z" fill="none" stroke="#e2e8f0" strokeWidth="3" />
    </svg>
  );
}

export function CheckFlow({ onFindKiosk, onClose }) {
  const [phase, setPhase] = useState('pick');
  const [kind, setKind] = useState(null);
  const [step, setStep] = useState(0);
  const [photo, setPhoto] = useState(null);
  useEffect(() => () => photo && URL.revokeObjectURL(photo), [photo]);
  useEffect(() => {
    if (phase !== 'analyze') return;
    if (step >= 3) { const t = setTimeout(() => setPhase('result'), 500); return () => clearTimeout(t); }
    const t = setTimeout(() => setStep(x => x + 1), 900);
    return () => clearTimeout(t);
  }, [phase, step]);
  const run = k => { setKind(k); setStep(0); setPhase('analyze'); };
  const onFile = e => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    if (photo) URL.revokeObjectURL(photo);
    setPhoto(URL.createObjectURL(f));
    e.target.value = '';
  };
  const reset = () => { setPhase('pick'); setKind(null); setStep(0); };
  const C = kind && CHECKS[kind];

  const viewer = k => (
    <div className="relative mx-auto h-56 w-56 rounded-3xl overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900 grid place-items-center">
      {photo ? <img src={photo} alt="Your oil photo" className="h-full w-full object-cover" /> : k ? <OilJar kind={k} size={110} /> : <Camera size={48} className="text-white/30" />}
      {['top-3 left-3 border-t-4 border-l-4 rounded-tl-2xl', 'top-3 right-3 border-t-4 border-r-4 rounded-tr-2xl', 'bottom-3 left-3 border-b-4 border-l-4 rounded-bl-2xl', 'bottom-3 right-3 border-b-4 border-r-4 rounded-br-2xl'].map(c => <span key={c} className={`absolute h-9 w-9 border-emerald-300 ${c}`} />)}
      {phase === 'analyze' && <span className="absolute left-4 right-4 h-0.5 bg-emerald-300 shadow-[0_0_14px_4px_rgba(110,231,183,.7)]" style={{ animation: 'scan 1.8s ease-in-out infinite' }} />}
    </div>
  );

  if (phase === 'pick') return (
    <div className="flex-1 overflow-y-auto noscroll px-5 py-4">
      {viewer()}
      <p className="mt-4 text-center text-sm font-semibold text-emerald-100">Snap or upload a photo of your bottled oil and the AI will tell you if a kiosk can accept it.</p>
      <label htmlFor="oil-photo" className="mt-4 flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white/10 font-extrabold hover:bg-white/20 focus-within:ring-2 focus-within:ring-amber-300">
        <ImagePlus size={20} />{photo ? 'Change photo' : 'Upload a photo'}
        <input id="oil-photo" type="file" accept="image/*" className="sr-only" onChange={onFile} />
      </label>
      <p className="mt-5 text-xs font-extrabold text-emerald-200">{photo ? 'Prototype: choose which result the AI returns for your photo.' : 'Or try a demo sample.'}</p>
      <div className="mt-2 space-y-2">
        {Object.entries(CHECKS).map(([k, c]) => (
          <button key={k} onClick={() => run(k)} className="w-full flex items-center gap-3 rounded-2xl bg-white/10 p-2.5 pr-3 text-left hover:bg-white/20 min-h-[64px]">
            <span className="grid h-14 w-12 shrink-0 place-items-center rounded-xl bg-slate-900/60"><OilJar kind={k} size={38} /></span>
            <span className="flex-1">
              <span className="block text-sm font-extrabold">{c.label}</span>
              <span className="block text-xs font-semibold text-emerald-200">{c.sub}</span>
            </span>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${c.tone.chip}`}>{k === 'pass' ? 'Pass' : k === 'warn' ? 'Warning' : 'Reject'}</span>
          </button>
        ))}
      </div>
    </div>
  );

  if (phase === 'analyze') return (
    <div className="flex-1 overflow-y-auto noscroll px-5 py-4 flex flex-col [justify-content:safe_center]">
      {viewer(kind)}
      <div className="mt-5 space-y-2.5">
        {CHECK_STEPS.map((x, i) => {
          const st = step > i ? 'done' : step === i ? 'run' : 'wait';
          return (
            <div key={i} className={`flex items-center gap-3 rounded-2xl p-3 transition ${st === 'wait' ? 'bg-white/5 opacity-50' : 'bg-white/10'}`}>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${st === 'done' ? 'bg-emerald-500' : st === 'run' ? 'bg-amber-400 text-amber-950' : 'bg-white/10'}`}>{st === 'done' ? <Check size={18} /> : <x.icon size={18} />}</span>
              <p className="text-sm font-extrabold">{x.t}{st === 'run' ? '…' : st === 'done' ? '.' : ''}</p>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto noscroll px-5 pt-2 pb-6">
      <div className="flex items-center gap-4">
        <span className={`grid h-24 w-20 shrink-0 place-items-center rounded-2xl bg-slate-900/60 ring-4 ${C.tone.ring}`}>
          {photo ? <img src={photo} alt="" className="h-full w-full rounded-2xl object-cover" /> : <OilJar kind={kind} size={58} />}
        </span>
        <div>
          <span className={`pop inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-extrabold ${C.tone.chip}`}><C.icon size={16} />{C.badge}</span>
          <p className="mt-1.5 text-sm font-extrabold">{C.label}</p>
          <p className="text-xs font-semibold text-emerald-200">AI confidence {C.conf}%.</p>
        </div>
      </div>
      <p className="mt-4 text-sm font-semibold leading-relaxed text-emerald-50">{C.text}</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {C.metrics.map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-white/10 p-3"><p className="text-[11px] font-bold text-emerald-200">{k}</p><p className="text-sm font-extrabold">{v}</p></div>
        ))}
      </div>

      {kind === 'pass' && (
        <button onClick={onFindKiosk} className="mt-5 w-full min-h-[54px] rounded-2xl bg-emerald-400 text-emerald-950 font-display text-lg font-semibold flex items-center justify-center gap-2 hover:bg-emerald-300">
          <Navigation size={20} />Find Nearest Kiosk
        </button>
      )}

      {kind === 'warn' && (
        <div className={`mt-4 rounded-2xl p-4 ${C.tone.soft}`}>
          <p className="text-sm font-extrabold text-amber-200">Quick 2-step fix</p>
          {[['Let it settle', 'Leave the bottle still for 30 minutes so the water sinks to the bottom, then gently pour the oil off the top.'],
            ['Strain it', 'Pour the oil through a fine sieve or coffee filter into a clean, dry bottle to catch the crumbs.']].map(([t, d], k) => (
            <div key={t} className="mt-3 flex gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-amber-400 font-display font-semibold text-amber-950">{k + 1}</span>
              <p className="text-sm font-semibold text-amber-50"><span className="font-extrabold">{t}.</span> {d}</p>
            </div>
          ))}
        </div>
      )}

      {kind === 'reject' && (
        <div className={`mt-4 rounded-2xl p-4 ${C.tone.soft}`}>
          <p className="text-sm font-extrabold text-red-200">Why it can’t be mixed with cooking oil</p>
          <ul className="mt-2 space-y-2">
            {['Motor oil contains heavy metals, detergents and petroleum additives that are toxic to handle and to the environment.',
              'Even a small amount contaminates the whole kiosk tank, so hundreds of litres of good cooking oil would have to be discarded.',
              'Biodiesel refining only works on plant and animal fats; petroleum oil breaks the process and damages the equipment.'].map(t => (
              <li key={t} className="flex gap-2 text-sm font-semibold text-red-50"><Ban size={16} className="mt-0.5 shrink-0 text-red-300" />{t}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm font-semibold text-red-50"><span className="font-extrabold">What to do instead:</span> take used engine oil to a car workshop or service centre that collects it for licensed hazardous-waste recycling.</p>
        </div>
      )}

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button onClick={reset} className="min-h-[50px] rounded-2xl bg-white/10 font-extrabold hover:bg-white/20 flex items-center justify-center gap-1.5"><RotateCcw size={16} />{kind === 'warn' ? 'Check again' : 'New check'}</button>
        <button onClick={onClose} className="min-h-[50px] rounded-2xl bg-white/10 font-extrabold hover:bg-white/20">Done</button>
      </div>
    </div>
  );
}
