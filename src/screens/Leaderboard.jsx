// Leaderboard tab: neighborhood and city rankings with the live user row.
import { useState, useMemo } from 'react';
import {
  Crown, Users, Globe,
} from 'lucide-react';
import { StageBadge } from '../components/Monster';
import { Card, Header } from '../components/ui';
import { PEOPLE, stageOf } from '../data';

export function Leaderboard({ s }) {
  const [board, setBoard] = useState('neighborhood');
  const rows = useMemo(() => {
    const me = { name: 'You', liters: s.liters, points: s.lifetime, hue: '#10b981', me: true };
    return [...PEOPLE[board], me].sort((a, b) => b.points - a.points);
  }, [board, s.lifetime, s.liters]);
  const myRank = rows.findIndex(r => r.me) + 1;
  const delta = s.rankDelta?.[board];
  const above = rows[myRank - 2];
  const podium = [rows[1], rows[0], rows[2]];

  return (
    <div className="pb-28">
      <Header title="Leaderboard" sub="Ranked by lifetime points." />
      <div className="px-4">
        <div className="grid grid-cols-2 rounded-2xl bg-emerald-100 p-1">
          {[['neighborhood', 'Gelugor', Users], ['city', 'Penang', Globe]].map(([k, l, I]) => (
            <button key={k} onClick={() => setBoard(k)} aria-pressed={board === k}
              className={`min-h-[44px] rounded-xl font-extrabold text-sm flex items-center justify-center gap-1.5 transition ${board === k ? 'bg-white text-emerald-800 shadow' : 'text-emerald-700'}`}>
              <I size={16} />{k === 'neighborhood' ? `Neighborhood · ${l}` : `City · ${l}`}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-[28px] bg-gradient-to-b from-amber-300 to-amber-400 p-4 pb-0 flex items-end justify-center gap-2">
          {podium.map((p, i) => {
            const place = [2, 1, 3][i];
            const h = [86, 112, 70][i];
            return (
              <div key={p.name} className="flex-1 flex flex-col items-center">
                {place === 1 && <Crown size={22} className="text-amber-800 mb-0.5" />}
                <span className={`grid place-items-center rounded-full font-extrabold text-white ring-4 ${p.me ? 'ring-emerald-500' : 'ring-white'} ${place === 1 ? 'h-14 w-14 text-lg' : 'h-12 w-12'}`} style={{ background: p.hue }}>{p.name.slice(0, 1)}</span>
                <p className="mt-1 text-xs font-extrabold text-amber-950 text-center leading-tight">{p.name}</p>
                <p className="text-[11px] font-bold text-amber-900">{p.points} pts</p>
                <div className="mt-1 w-full rounded-t-2xl bg-white/50 grid place-items-center font-display text-2xl font-semibold text-amber-900" style={{ height: h }}>{place}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 p-4 rounded-3xl bg-emerald-700 text-white shadow-md">
          <div className="flex items-center gap-3">
            <span className="font-display text-4xl font-semibold">#{myRank}</span>
            <div className="flex-1">
              <p className="font-extrabold">Your rank in {board === 'neighborhood' ? 'Gelugor' : 'Penang'}</p>
              <p className="text-xs text-emerald-100 font-semibold">{above ? `${above.points - s.lifetime + 1} pts to pass ${above.name}` : 'You’re at the top. Keep it there!'}</p>
            </div>
            {delta > 0 && <span className="pop rounded-full bg-amber-300 text-amber-950 px-2.5 py-1 text-xs font-extrabold">▲ {delta}</span>}
          </div>
        </div>

        <Card className="mt-3 overflow-hidden divide-y divide-slate-100">
          {rows.map((r, i) => (
            <div key={r.name} className={`flex items-center gap-3 px-4 py-3 transition-colors ${r.me ? 'bg-emerald-50 ring-2 ring-inset ring-emerald-400' : ''}`}>
              <span className={`w-6 text-center font-display text-lg font-semibold ${i < 3 ? 'text-amber-500' : 'text-slate-400'}`}>{i + 1}</span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full font-extrabold text-white" style={{ background: r.hue }}>{r.name.slice(0, 1)}</span>
              <div className="flex-1">
                <p className="text-sm font-extrabold text-emerald-950">{r.name}</p>
                <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                  <StageBadge stage={stageOf(r.points)} small />
                  <span className="text-[11px] font-bold text-slate-500">{r.liters.toFixed(1)} L</span>
                </div>
              </div>
              <span className="font-display text-lg font-semibold text-emerald-700">{r.points}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
