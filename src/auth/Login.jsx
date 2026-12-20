// Login / Sign Up screen with Quick Demo Login.
import { useState } from 'react';
import {
  Zap, Recycle, Eye, EyeOff, Mail, KeyRound, User,
} from 'lucide-react';
import { ResetFlow } from './ResetFlow';
import { Monster } from '../components/Monster';

export function Login({ onLogin, onReset }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(null);
  const submit = e => {
    e.preventDefault();
    if (mode === 'signup' && !name.trim()) return setErr('Please enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setErr('Please enter a valid email address.');
    if (pw.length < 6) return setErr('Your password needs at least 6 characters.');
    setErr(''); setBusy('form');
    const local = email.trim().split('@')[0].replace(/[._-]+/g, ' ');
    const display = mode === 'signup' ? name.trim() : local.split(' ').filter(Boolean).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    setTimeout(() => onLogin({ name: display, email: email.trim() }), 700);
  };
  const demo = () => { setBusy('demo'); setTimeout(() => onLogin({ name: 'Demo Judge', email: 'judge@oilmonster.demo', demo: true }), 500); };
  const field = 'w-full min-h-[50px] rounded-2xl border-2 border-slate-200 bg-white pl-11 pr-3 text-base font-semibold text-emerald-950 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none';
  return (
    <div className="h-full overflow-y-auto noscroll bg-gradient-to-b from-emerald-500 via-emerald-600 to-emerald-700">
      <div className="min-h-full flex flex-col">
        <div className="relative px-6 pt-8 pb-6 text-center text-white">
          <div className="absolute -left-10 top-10 h-32 w-32 rounded-full bg-white/10" />
          <div className="absolute -right-8 top-36 h-24 w-24 rounded-full bg-amber-300/25" />
          <div className="relative mx-auto w-fit bob"><Monster stage={3} mood="happy" size={150} /></div>
          <h1 className="relative font-display text-[40px] font-semibold leading-none mt-2">Oil Monster</h1>
          <p className="relative mt-2 text-[15px] font-semibold text-emerald-50">Recycle used cooking oil, earn rewards and grow your monster.</p>
        </div>
        <div className="flex-1 rounded-t-[32px] bg-[#f5fbf6] px-5 pt-6 pb-8">
          {mode === 'forgot' ? <ResetFlow initialEmail={email} onBack={em => { setEmail(em); setPw(''); setErr(''); setMode('login'); }} /> : <>
          <button onClick={demo} disabled={!!busy}
            className="w-full min-h-[56px] rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-[.98] transition text-amber-950 font-display text-xl font-semibold flex items-center justify-center gap-2 shadow-md disabled:opacity-70">
            <Zap size={22} />{busy === 'demo' ? 'Loading demo…' : 'Quick Demo Login'}
          </button>
          <p className="mt-1.5 text-center text-xs font-bold text-slate-500">For judges: jump straight in with a sample profile.</p>

          <div className="my-5 flex items-center gap-3 text-xs font-extrabold text-slate-400"><span className="h-px flex-1 bg-slate-200" />or use your email<span className="h-px flex-1 bg-slate-200" /></div>

          <div className="grid grid-cols-2 rounded-2xl bg-emerald-100 p-1">
            {[['login', 'Log In'], ['signup', 'Sign Up']].map(([k, l]) => (
              <button key={k} type="button" onClick={() => { setMode(k); setErr(''); }} aria-pressed={mode === k}
                className={`min-h-[44px] rounded-xl text-sm font-extrabold transition ${mode === k ? 'bg-white text-emerald-800 shadow' : 'text-emerald-700'}`}>{l}</button>
            ))}
          </div>

          <form onSubmit={submit} noValidate className="mt-4 space-y-3">
            {mode === 'signup' && (
              <div>
                <label htmlFor="su-name" className="mb-1 block text-xs font-extrabold text-slate-600">Name</label>
                <div className="relative"><User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input id="su-name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" className={field} /></div>
              </div>
            )}
            <div>
              <label htmlFor="li-email" className="mb-1 block text-xs font-extrabold text-slate-600">Email</label>
              <div className="relative"><Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input id="li-email" type="email" inputMode="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className={field} /></div>
            </div>
            <div>
              <label htmlFor="li-pass" className="mb-1 block text-xs font-extrabold text-slate-600">Password</label>
              <div className="relative"><KeyRound size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input id="li-pass" type={show ? 'text' : 'password'} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={pw} onChange={e => setPw(e.target.value)} placeholder={mode === 'signup' ? 'At least 6 characters' : 'Your password'} className={field + ' pr-12'} />
                <button type="button" onClick={() => setShow(v => !v)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-1 top-1/2 -translate-y-1/2 h-11 w-11 grid place-items-center rounded-xl text-slate-400 hover:text-emerald-700">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
              </div>
            </div>
            {mode === 'login' && <div className="text-right -mt-1"><button type="button" onClick={() => { setErr(''); setMode('forgot'); }} className="min-h-[40px] px-1 text-sm font-extrabold text-emerald-700 hover:underline">Forgot password?</button></div>}
            {err && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-red-700">{err}</p>}
            <button type="submit" disabled={!!busy} className="w-full min-h-[52px] rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base disabled:opacity-70">
              {busy === 'form' ? 'Please wait…' : mode === 'login' ? 'Log In' : 'Create my account'}
            </button>
          </form>
          </>}
          <p className="mt-4 text-center text-[11px] font-semibold text-slate-400">Prototype only: no real accounts are created and nothing is sent anywhere.</p>
          <button onClick={onReset} className="mx-auto mt-1 block min-h-[44px] px-3 text-xs font-extrabold text-slate-500 underline decoration-dotted">Reset demo progress</button>
        </div>
      </div>
    </div>
  );
}
