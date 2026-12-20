// Rewards tab: spendable balance, redeemable rewards and voucher sheet.
import { useState } from 'react';
import {
  QrCode, CircleCheck, Lock,
} from 'lucide-react';
import { Monster } from '../components/Monster';
import { QRCode } from '../components/QRCode';
import { Card, Header, Sheet } from '../components/ui';
import { REWARDS, makeCode, stageOf } from '../data';

export function Rewards({ s, redeem }) {
  const [confirm, setConfirm] = useState(null);
  return (
    <div className="pb-28">
      <Header title="Rewards" sub="Spend points and keep your monster’s growth." />
      <div className="px-4">
        <div className="rounded-[28px] bg-gradient-to-br from-emerald-600 to-emerald-800 p-5 text-white relative overflow-hidden">
          <div className="absolute -right-6 -bottom-8 opacity-90"><Monster stage={stageOf(s.lifetime)} mood="happy" size={130} /></div>
          <p className="text-sm font-bold text-emerald-100">Spendable balance</p>
          <p className="font-display text-5xl font-semibold leading-none mt-1">{s.spendable}<span className="text-xl ml-1">pts</span></p>
          <p className="mt-3 text-xs font-semibold text-emerald-100 max-w-[60%]">Lifetime {s.lifetime} pts keep your monster at Stage {stageOf(s.lifetime) + 1}. Redeeming never shrinks it.</p>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {REWARDS.map(r => {
            const can = s.spendable >= r.cost;
            return (
              <Card key={r.id} className={`p-3.5 flex flex-col ${can ? '' : 'opacity-75'}`}>
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${r.tint}`}><r.icon size={24} /></span>
                <p className="mt-2.5 text-sm font-extrabold text-emerald-950 leading-tight">{r.name}</p>
                <p className="text-[11px] text-slate-500 font-semibold mt-0.5 flex-1">{r.desc}</p>
                <p className="mt-2 font-display text-lg font-semibold text-amber-600">{r.cost} pts</p>
                <button disabled={!can} onClick={() => setConfirm(r)}
                  className={`mt-2 min-h-[44px] rounded-xl text-sm font-extrabold flex items-center justify-center gap-1 ${can ? 'bg-emerald-600 text-white hover:bg-emerald-500' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}>
                  {can ? 'Redeem' : <><Lock size={14} />Need {r.cost - s.spendable}</>}
                </button>
              </Card>
            );
          })}
        </div>
        {s.redeemed.length > 0 && (
          <div className="mt-5">
            <h2 className="font-display text-lg font-semibold text-emerald-950 px-1 mb-2">My vouchers</h2>
            <Card className="divide-y divide-slate-100">
              {s.redeemed.map(v => {
                const r = REWARDS.find(x => x.id === v.reward);
                return (
                  <button key={v.code} onClick={() => setConfirm({ ...r, code: v.code, viewOnly: true })} className="w-full flex items-center gap-3 px-4 py-3 text-left min-h-[56px]">
                    <span className={`grid h-9 w-9 place-items-center rounded-xl ${r.tint}`}><r.icon size={18} /></span>
                    <span className="flex-1"><span className="block text-sm font-extrabold text-emerald-950">{r.name}</span><span className="block text-xs font-mono text-slate-500">{v.code}</span></span>
                    <QrCode size={18} className="text-slate-400" />
                  </button>
                );
              })}
            </Card>
          </div>
        )}
      </div>
      {confirm && <RedeemSheet r={confirm} s={s} onClose={() => setConfirm(null)} redeem={redeem} />}
    </div>
  );
}

export function RedeemSheet({ r, s, onClose, redeem }) {
  const [code, setCode] = useState(r.code || null);
  const [copied, setCopied] = useState(false);
  const go = () => { const c = makeCode(); redeem(r, c); setCode(c); };
  const copy = async () => { try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch (e) {} };
  return (
    <Sheet onClose={onClose} label={r.name}>
      {!code ? (
        <div className="text-center">
          <span className={`mx-auto grid h-16 w-16 place-items-center rounded-3xl ${r.tint}`}><r.icon size={32} /></span>
          <h2 className="font-display text-2xl font-semibold text-emerald-950 mt-3">Redeem {r.name}?</h2>
          <p className="text-sm text-slate-500 font-semibold mt-1">{r.desc}</p>
          <div className="mt-4 rounded-2xl bg-slate-50 p-3 text-sm font-bold text-slate-600 flex justify-between"><span>Balance after</span><span className="text-emerald-700">{s.spendable} → {s.spendable - r.cost} pts</span></div>
          <p className="mt-2 text-xs text-slate-400 font-semibold">Your monster stays at Stage {stageOf(s.lifetime) + 1}.</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button onClick={onClose} className="min-h-[50px] rounded-2xl bg-slate-100 font-extrabold text-slate-600">Cancel</button>
            <button onClick={go} className="min-h-[50px] rounded-2xl bg-emerald-600 font-extrabold text-white hover:bg-emerald-500">Redeem {r.cost} pts</button>
          </div>
        </div>
      ) : (
        <div className="text-center">
          {!r.viewOnly && <p className="pop inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-700 px-3 py-1 text-xs font-extrabold"><CircleCheck size={14} />Redeemed!</p>}
          <h2 className="font-display text-2xl font-semibold text-emerald-950 mt-2">{r.name}</h2>
          <div className="mx-auto mt-3 w-fit rounded-3xl border-4 border-dashed border-emerald-200 p-3"><QRCode text={code} /></div>
          <p className="mt-2 font-mono text-lg font-bold tracking-wider text-emerald-900">{code}</p>
          <p className="text-xs text-slate-500 font-semibold">Show this at the counter. Valid for 30 days (demo code).</p>
          <button onClick={copy} className="mt-4 w-full min-h-[50px] rounded-2xl bg-emerald-600 font-extrabold text-white">{copied ? 'Copied!' : 'Copy code'}</button>
        </div>
      )}
    </Sheet>
  );
}
