// Forgot-password flow: request link, demo inbox, new password, done.
import { useState, useEffect } from 'react';
import {
  Check, CircleCheck, ChevronRight, Lock, Eye, EyeOff, Mail, KeyRound,
} from 'lucide-react';

export function ResetFlow({ initialEmail, onBack }) {
  const [step, setStep] = useState('request');
  const [email, setEmail] = useState(initialEmail || '');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const [cool, setCool] = useState(0);
  useEffect(() => {
    if (cool <= 0) return;
    const t = setTimeout(() => setCool(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cool]);
  const field = 'w-full min-h-[50px] rounded-2xl border-2 border-slate-200 bg-white pl-11 pr-3 text-base font-semibold text-emerald-950 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none';
  const send = e => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setErr('Please enter a valid email address.');
    setErr(''); setBusy(true);
    setTimeout(() => { setBusy(false); setStep('sent'); setCool(30); }, 800);
  };
  const resend = () => { setNote('We sent another link. It can take a minute to arrive.'); setCool(30); };
  const save = e => {
    e.preventDefault();
    if (pw.length < 6) return setErr('Your new password needs at least 6 characters.');
    if (!/[0-9]/.test(pw) || !/[a-z]/i.test(pw)) return setErr('Use at least one letter and one number.');
    if (pw !== pw2) return setErr('The two passwords don’t match.');
    setErr(''); setBusy(true);
    setTimeout(() => { setBusy(false); setPw(''); setPw2(''); setStep('done'); }, 800);
  };
  const back = (
    <button type="button" onClick={() => onBack(email.trim())} className="mx-auto mt-3 flex min-h-[44px] items-center gap-1 px-3 text-sm font-extrabold text-emerald-700">
      <ChevronRight size={16} className="rotate-180" />Back to log in
    </button>
  );
  const rules = [['At least 6 characters', pw.length >= 6], ['A letter and a number', /[0-9]/.test(pw) && /[a-z]/i.test(pw)], ['Both passwords match', pw.length > 0 && pw === pw2]];

  if (step === 'request') return (
    <form onSubmit={send} noValidate>
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-100 text-emerald-700"><KeyRound size={26} /></span>
      <h2 className="mt-3 font-display text-2xl font-semibold text-emerald-950">Forgot your password?</h2>
      <p className="mt-1 text-sm font-semibold text-slate-500">Enter the email you signed up with and we’ll send you a link to choose a new one.</p>
      <label htmlFor="rp-email" className="mt-4 mb-1 block text-xs font-extrabold text-slate-600">Email</label>
      <div className="relative"><Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input id="rp-email" type="email" inputMode="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className={field} /></div>
      {err && <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-red-700">{err}</p>}
      <button type="submit" disabled={busy} className="mt-4 w-full min-h-[52px] rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold disabled:opacity-70">{busy ? 'Sending…' : 'Send reset link'}</button>
      {back}
    </form>
  );

  if (step === 'sent') return (
    <div className="text-center">
      <span className="pop mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-amber-100 text-amber-600"><Mail size={30} /></span>
      <h2 className="mt-3 font-display text-2xl font-semibold text-emerald-950">Check your inbox</h2>
      <p className="mt-1 text-sm font-semibold text-slate-500">If an account exists for <span className="font-extrabold text-emerald-900 break-all">{email.trim()}</span>, a reset link is on its way. It expires in 30 minutes.</p>
      <div className="mt-4 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50 p-3 text-left">
        <p className="text-xs font-extrabold text-amber-700">Demo inbox</p>
        <p className="mt-0.5 text-sm font-semibold text-amber-950">No real email is sent in the prototype. Open the simulated link to continue.</p>
        <button onClick={() => { setErr(''); setStep('reset'); }} className="mt-2.5 w-full min-h-[48px] rounded-xl bg-amber-400 hover:bg-amber-300 font-extrabold text-amber-950">Open reset link</button>
      </div>
      {note && <p className="mt-3 text-sm font-bold text-emerald-700">{note}</p>}
      <button onClick={resend} disabled={cool > 0} className="mt-3 min-h-[44px] px-3 text-sm font-extrabold text-emerald-700 disabled:text-slate-400">{cool > 0 ? `Resend link in ${cool}s` : 'Resend link'}</button>
      {back}
    </div>
  );

  if (step === 'reset') return (
    <form onSubmit={save} noValidate>
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-100 text-emerald-700"><Lock size={26} /></span>
      <h2 className="mt-3 font-display text-2xl font-semibold text-emerald-950">Choose a new password</h2>
      <p className="mt-1 text-sm font-semibold text-slate-500">For <span className="font-extrabold text-emerald-900 break-all">{email.trim()}</span>.</p>
      {[['rp-new', 'New password', pw, setPw, 'new-password'], ['rp-confirm', 'Confirm new password', pw2, setPw2, 'new-password']].map(([id, l, v, set, ac], k) => (
        <div key={id} className="mt-3">
          <label htmlFor={id} className="mb-1 block text-xs font-extrabold text-slate-600">{l}</label>
          <div className="relative"><KeyRound size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input id={id} type={show ? 'text' : 'password'} autoComplete={ac} value={v} onChange={e => set(e.target.value)} className={field + ' pr-12'} />
            {k === 0 && <button type="button" onClick={() => setShow(x => !x)} aria-label={show ? 'Hide passwords' : 'Show passwords'} className="absolute right-1 top-1/2 -translate-y-1/2 h-11 w-11 grid place-items-center rounded-xl text-slate-400 hover:text-emerald-700">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>}
          </div>
        </div>
      ))}
      <ul className="mt-3 space-y-1">
        {rules.map(([t, ok]) => <li key={t} className={`flex items-center gap-2 text-xs font-bold ${ok ? 'text-emerald-700' : 'text-slate-400'}`}>{ok ? <CircleCheck size={14} /> : <span className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-current" />}{t}</li>)}
      </ul>
      {err && <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-red-700">{err}</p>}
      <button type="submit" disabled={busy} className="mt-4 w-full min-h-[52px] rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold disabled:opacity-70">{busy ? 'Saving…' : 'Update password'}</button>
      {back}
    </form>
  );

  return (
    <div className="text-center">
      <span className="pop mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-emerald-100 text-emerald-600"><CircleCheck size={32} /></span>
      <h2 className="mt-3 font-display text-2xl font-semibold text-emerald-950">Password updated</h2>
      <p className="mt-1 text-sm font-semibold text-slate-500">You can now log in with your new password.</p>
      <button onClick={() => onBack(email.trim())} className="mt-5 w-full min-h-[52px] rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold">Back to log in</button>
    </div>
  );
}
