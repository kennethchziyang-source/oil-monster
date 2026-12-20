// App shell: global state, tab navigation, scanner and overlays.
import { useState, useEffect, useRef } from 'react';
import {
  MapPin, Trophy, Gift, BookOpen, House, ScanLine,
} from 'lucide-react';
import { Login } from './auth/Login';
import { DonationSheet, Evolution, FactPopup } from './components/Overlays';
import { DEFAULT, FACTS, LOCATIONS, pick, rankIn, stageOf, todayStr } from './data';
import { Scanner } from './scanner/Scanner';
import { Dashboard } from './screens/Dashboard';
import { Leaderboard } from './screens/Leaderboard';
import { Learn, Quiz } from './screens/Learn';
import { LocationSheet, Locations } from './screens/Locations';
import { Rewards } from './screens/Rewards';

export const NAV = [
  { k: 'home', l: 'Dashboard', i: House },
  { k: 'map', l: 'Locations', i: MapPin },
  { k: 'board', l: 'Leaderboard', i: Trophy },
  { k: 'rewards', l: 'Rewards', i: Gift },
  { k: 'learn', l: 'Learn', i: BookOpen },
];

export default function App({ initial }) {
  const [s, setS] = useState(() => ({ ...DEFAULT, ...(initial || {}) }));
  const ref = useRef(s); ref.current = s;
  const [scan, setScan] = useState(null);
  const [loc, setLoc] = useState(null);
  const [donation, setDonation] = useState(null);
  const [evo, setEvo] = useState(null);
  const [fact, setFact] = useState(null);
  const [toast, setToast] = useState(null);
  const scroller = useRef();

  useEffect(() => { scroller.current && (scroller.current.scrollTop = 0); }, [s.tab]);

  const showToast = t => { setToast({ t, k: Date.now() }); };
  const setTab = tab => setS(x => ({ ...x, tab }));

  const award = (pts, patch = {}) => {
    const cur = ref.current;
    const before = stageOf(cur.lifetime), after = stageOf(cur.lifetime + pts);
    const rd = {};
    ['neighborhood', 'city'].forEach(b => { rd[b] = rankIn(b, cur.lifetime) - rankIn(b, cur.lifetime + pts); });
    setS(x => ({ ...x, ...patch, lifetime: x.lifetime + pts, spendable: x.spendable + pts, rankDelta: rd }));
    return after > before ? { from: before, to: after } : null;
  };

  const confirmScan = r => {
    const cur = ref.current;
    const d = { id: 'd' + Date.now(), date: todayStr(), loc: r.loc, liters: r.liters, points: r.points, grade: r.grade, tip: pick(FACTS) };
    const e = award(r.points, { liters: Math.round((cur.liters + r.liters) * 10) / 10, streak: cur.streak + 1, donations: [d, ...cur.donations] });
    setScan(null); setLoc(null);
    const f = { text: pick(FACTS.filter(x => x !== d.tip)), points: r.points };
    if (e) { setEvo({ ...e, then: f }); } else setFact(f);
  };

  const redeem = (r, code) => {
    setS(x => ({ ...x, spendable: x.spendable - r.cost, redeemed: [{ reward: r.id, code, date: todayStr() }, ...x.redeemed] }));
    showToast(`−${r.cost} pts · ${r.name}`);
  };

  const finishQuiz = score => {
    const bonus = 30 + score * 20;
    const e = award(bonus, { quiz: { score, bonus } });
    showToast(`Quiz bonus +${bonus} pts!`);
    if (e) setEvo({ ...e, then: null });
  };

  const openScan = (preset, mode = 'qr') => setScan({ preset: preset || null, mode });
  const findKiosk = () => {
    const near = [...LOCATIONS].filter(l => l.open && l.cap < 90).sort((a, b) => a.km - b.km)[0];
    setScan(null); setS(x => ({ ...x, tab: 'map' })); setLoc(near);
  };
  const closeAll = () => { setScan(null); setLoc(null); setDonation(null); setEvo(null); setFact(null); };
  const login = user => { closeAll(); setS(x => ({ ...x, authed: true, user, tab: 'home' })); showToast(`Welcome, ${user.name.split(' ')[0]}!`); };
  const logout = () => { closeAll(); setS(x => ({ ...x, authed: false })); };
  const resetDemo = () => { setS({ ...DEFAULT }); showToast('Demo progress reset'); };

  if (!s.authed) return (
    <div className="phone relative bg-[#f5fbf6] h-[100dvh] sm:h-[min(820px,calc(100dvh-96px))] sm:min-h-[560px] sm:rounded-[40px] sm:border-[10px] sm:border-emerald-950 overflow-hidden sm:shadow-2xl">
      <Login onLogin={login} onReset={resetDemo} />
      {toast && <div key={toast.k} onAnimationEnd={() => setToast(null)} className="absolute left-1/2 top-[72px] z-50 rounded-full bg-emerald-950 text-white px-4 py-2 text-sm font-extrabold shadow-xl whitespace-nowrap" style={{ animation: 'toast 2.6s ease both' }}>{toast.t}</div>}
    </div>
  );

  return (
    <div className="phone relative bg-[#f5fbf6] h-[100dvh] sm:h-[min(820px,calc(100dvh-96px))] sm:min-h-[560px] sm:rounded-[40px] sm:border-[10px] sm:border-emerald-950 overflow-hidden flex flex-col sm:shadow-2xl">
      <div ref={scroller} className="flex-1 overflow-y-auto noscroll">
        {s.tab === 'home' && <Dashboard s={s} openScan={() => openScan()} openCheck={() => openScan(null, 'check')} openDonation={setDonation} logout={logout} />}
        {s.tab === 'map' && <Locations openLoc={setLoc} selected={loc?.id} />}
        {s.tab === 'board' && <Leaderboard s={s} />}
        {s.tab === 'rewards' && <Rewards s={s} redeem={redeem} />}
        {s.tab === 'learn' && <Learn s={s} finishQuiz={finishQuiz} />}
      </div>

      {/* FAB */}
      <button onClick={() => openScan()} aria-label="Scan kiosk QR"
        className="fab absolute right-4 bottom-[86px] z-20 h-14 w-14 grid place-items-center rounded-full bg-emerald-600 text-white shadow-xl hover:bg-emerald-500">
        <ScanLine size={26} />
      </button>

      {/* Bottom nav */}
      <nav className="relative z-20 bg-white border-t border-emerald-100 grid grid-cols-5 px-1 pt-1.5 pb-[max(10px,env(safe-area-inset-bottom))]">
        {NAV.map(n => {
          const on = s.tab === n.k;
          return (
            <button key={n.k} onClick={() => setTab(n.k)} aria-current={on ? 'page' : undefined}
              className={`min-h-[52px] flex flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-extrabold transition ${on ? 'text-emerald-700' : 'text-slate-400 hover:text-emerald-600'}`}>
              <span className={`grid h-8 w-12 place-items-center rounded-full transition ${on ? 'bg-emerald-100' : ''}`}><n.i size={20} strokeWidth={on ? 2.6 : 2} /></span>
              {n.l}
            </button>
          );
        })}
      </nav>

      {toast && <div key={toast.k} onAnimationEnd={() => setToast(null)} className="absolute left-1/2 top-[72px] z-50 rounded-full bg-emerald-950 text-white px-4 py-2 text-sm font-extrabold shadow-xl whitespace-nowrap" style={{ animation: 'toast 2.6s ease both' }}>{toast.t}</div>}
      {loc && !scan && <LocationSheet loc={loc} onClose={() => setLoc(null)} openScan={() => openScan(loc)} />}
      {donation && <DonationSheet d={donation} onClose={() => setDonation(null)} />}
      {scan && <Scanner s={s} mode={scan.mode} presetLoc={scan.preset} onClose={() => setScan(null)} onConfirm={confirmScan} onFindKiosk={findKiosk} />}
      {evo && <Evolution from={evo.from} to={evo.to} onClose={() => { const t = evo.then; setEvo(null); if (t) setFact(t); }} />}
      {fact && <FactPopup fact={fact.text} points={fact.points} onClose={() => setFact(null)} />}
    </div>
  );
}
