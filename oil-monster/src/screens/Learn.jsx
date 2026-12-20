// Learn tab: flip cards, step-by-step guide and the bonus mini-quiz.
import { useState } from 'react';
import {
  X, Check, CircleCheck, ChevronRight, ChevronDown, Award,
} from 'lucide-react';
import { Card, Header } from '../components/ui';
import { LEARN, QUIZ, STEPS } from '../data';

export function Learn({ s, finishQuiz }) {
  const [flipped, setFlipped] = useState({});
  const [openStep, setOpenStep] = useState(0);
  return (
    <div className="pb-28">
      <Header title="Learn" sub="Become an oil-recycling pro." />
      <div className="px-4 space-y-3">
        {LEARN.map(c => (
          <button key={c.id} className="flip block w-full text-left" onClick={() => setFlipped(f => ({ ...f, [c.id]: !f[c.id] }))} aria-pressed={!!flipped[c.id]}>
            <div className={`flip-in ${flipped[c.id] ? 'on' : ''}`}>
              <div className={`face rounded-3xl bg-gradient-to-br ${c.tint} p-5 text-white min-h-[196px] flex flex-col`}>
                <c.icon size={36} />
                <p className="font-display text-2xl font-semibold mt-3 leading-tight">{c.title}</p>
                <p className="mt-auto pt-4 text-sm font-bold text-white/85 flex items-center gap-1">{c.hook}<ChevronRight size={16} /></p>
              </div>
              <div className="face back rounded-3xl bg-white p-5 shadow-[0_2px_14px_rgba(16,80,50,.1)]">
                <p className="font-display text-lg font-semibold text-emerald-950">{c.title}</p>
                <ul className="mt-2 space-y-1.5">
                  {c.back.map((b, i) => <li key={i} className="flex gap-2 text-[13px] font-semibold text-slate-600 leading-snug"><CircleCheck size={16} className="text-emerald-500 shrink-0 mt-0.5" />{b}</li>)}
                </ul>
              </div>
            </div>
          </button>
        ))}

        <Card className="p-4">
          <p className="font-display text-xl font-semibold text-emerald-950">Cool, strain, store: step by step</p>
          <div className="mt-3 space-y-2">
            {STEPS.map((st, i) => {
              const on = openStep === i;
              return (
                <div key={st.t} className={`rounded-2xl border-2 transition ${on ? 'border-emerald-400 bg-emerald-50' : 'border-slate-100'}`}>
                  <button onClick={() => setOpenStep(on ? -1 : i)} aria-expanded={on} className="w-full flex items-center gap-3 p-3 min-h-[52px] text-left">
                    <span className={`grid h-9 w-9 place-items-center rounded-xl font-display font-semibold ${on ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}>{i + 1}</span>
                    <st.icon size={18} className="text-emerald-600" />
                    <span className="flex-1 font-extrabold text-emerald-950 text-sm">{st.t}</span>
                    <ChevronDown size={18} className={`text-slate-400 transition ${on ? 'rotate-180' : ''}`} />
                  </button>
                  {on && <p className="px-3 pb-3 pl-[60px] text-sm font-semibold text-slate-600 fade">{st.d}</p>}
                </div>
              );
            })}
          </div>
        </Card>

        <Quiz s={s} finishQuiz={finishQuiz} />
      </div>
    </div>
  );
}

export function Quiz({ s, finishQuiz }) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [chosen, setChosen] = useState(null);
  if (s.quiz) {
    return (
      <Card className="p-5 text-center bg-gradient-to-br from-amber-50 to-white">
        <Award size={40} className="mx-auto text-amber-500" />
        <p className="font-display text-xl font-semibold text-emerald-950 mt-2">Quiz complete: {s.quiz.score}/3</p>
        <p className="text-sm font-semibold text-slate-500 mt-1">You earned {s.quiz.bonus} bonus points. Come back next week for a new quiz.</p>
      </Card>
    );
  }
  const Q = QUIZ[i];
  const answered = chosen !== null;
  const next = () => {
    const a = [...answers, chosen];
    if (i === QUIZ.length - 1) {
      const score = a.filter((x, k) => x === QUIZ[k].c).length;
      finishQuiz(score);
    } else { setAnswers(a); setI(i + 1); setChosen(null); }
  };
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <p className="font-display text-xl font-semibold text-emerald-950">Mini-quiz</p>
        <span className="rounded-full bg-amber-100 text-amber-800 px-2.5 py-1 text-xs font-extrabold">Up to 90 bonus pts</span>
      </div>
      <div className="mt-2 flex gap-1.5">{QUIZ.map((_, k) => <span key={k} className={`h-1.5 flex-1 rounded-full ${k < i ? 'bg-emerald-500' : k === i ? 'bg-amber-400' : 'bg-slate-200'}`} />)}</div>
      <p className="mt-3 font-extrabold text-emerald-950">{i + 1}. {Q.q}</p>
      <div className="mt-2.5 space-y-2">
        {Q.a.map((opt, k) => {
          let cls = 'border-slate-200 hover:border-emerald-300';
          if (answered) cls = k === Q.c ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : k === chosen ? 'border-red-400 bg-red-50 text-red-800' : 'border-slate-100 text-slate-400';
          return (
            <button key={k} disabled={answered} onClick={() => setChosen(k)}
              className={`w-full min-h-[48px] rounded-2xl border-2 px-3 py-2 text-left text-sm font-bold flex items-center gap-2 transition ${cls}`}>
              <span className="flex-1">{opt}</span>
              {answered && k === Q.c && <Check size={18} className="text-emerald-600" />}
              {answered && k === chosen && k !== Q.c && <X size={18} className="text-red-500" />}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="fade mt-3">
          <p className={`text-sm font-extrabold ${chosen === Q.c ? 'text-emerald-700' : 'text-red-600'}`}>{chosen === Q.c ? 'Correct! +20 pts' : 'Not quite.'}</p>
          <p className="text-sm font-semibold text-slate-600 mt-0.5">{Q.why}</p>
          <button onClick={next} className="mt-3 w-full min-h-[48px] rounded-2xl bg-emerald-600 text-white font-extrabold">{i === QUIZ.length - 1 ? 'Finish & claim bonus' : 'Next question'}</button>
        </div>
      )}
    </Card>
  );
}
