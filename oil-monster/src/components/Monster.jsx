// The six-stage Oil Monster mascot (SVG) and its stage badge.
import { useId } from 'react';
import {
  Droplet, Crown,
} from 'lucide-react';
import { STAGES } from '../data';

export function Monster({ stage, mood = 'happy', size }) {
  const uid = useId().replace(/:/g, '');
  const S = STAGES[stage];
  const W = size || S.size;
  const eyeY = [124, 124, 124, 114, 110, 104][stage];
  const eyeDx = [18, 21, 22, 26, 26, 30][stage];
  const eyeR = [11, 12, 12, 13, 13, 15][stage];
  const mY = eyeY + 28;
  const body = 'url(#b' + uid + ')';
  const mouth = {
    sad:   <path d={`M${88} ${mY + 6} Q100 ${mY - 4} ${112} ${mY + 6}`} stroke="#3b1d0a" strokeWidth="4" fill="none" strokeLinecap="round" />,
    ok:    <path d={`M${88} ${mY} Q100 ${mY + 6} ${112} ${mY}`} stroke="#3b1d0a" strokeWidth="4" fill="none" strokeLinecap="round" />,
    happy: <path d={`M${84} ${mY - 2} Q100 ${mY + 16} ${116} ${mY - 2}`} stroke="#3b1d0a" strokeWidth="4" fill="none" strokeLinecap="round" />,
    wow:   <g><path d={`M${82} ${mY - 4} Q100 ${mY + 24} ${118} ${mY - 4}Z`} fill="#3b1d0a" /><path d={`M${92} ${mY + 8} Q100 ${mY + 15} ${108} ${mY + 8}`} fill="#f87171" /></g>,
  }[mood];
  return (
    <svg viewBox="0 0 200 200" width={W} height={W} aria-label={S.name} role="img" style={{ overflow: 'visible' }}>
      <defs>
        <radialGradient id={'b' + uid} cx="38%" cy="34%" r="75%">
          <stop offset="0" stopColor="#fff" stopOpacity=".7" />
          <stop offset=".32" stopColor={S.color} />
          <stop offset="1" stopColor={S.dark} />
        </radialGradient>
        <radialGradient id={'g' + uid}>
          <stop offset="0" stopColor="#fde68a" stopOpacity=".9" />
          <stop offset=".6" stopColor="#6ee7b7" stopOpacity=".35" />
          <stop offset="1" stopColor="#6ee7b7" stopOpacity="0" />
        </radialGradient>
      </defs>
      {stage === 5 && <circle cx="100" cy="112" r="100" fill={'url(#g' + uid + ')'} />}
      <ellipse cx="100" cy="190" rx={[34, 40, 46, 62, 62, 76][stage]} ry="7" fill="#000" opacity=".12" />

      {/* stage-specific back pieces */}
      {stage === 1 && <g fill={S.dark}><path d="M46 120 L22 100 L50 106Z" /><path d="M154 120 L178 100 L150 106Z" /></g>}
      {stage === 2 && <g><path d="M78 62 C70 40 92 38 88 18 C104 30 104 46 100 54 C108 44 118 46 116 30 C130 48 124 66 112 72Z" fill="#ef4444" /><path d="M88 66 C86 54 96 50 96 40 C104 50 106 60 102 68Z" fill="#fde047" /></g>}
      {stage === 4 && <g fill={S.dark}><ellipse cx="34" cy="128" rx="18" ry="28" /><ellipse cx="166" cy="128" rx="18" ry="28" /><circle cx="30" cy="158" r="12" /><circle cx="170" cy="158" r="12" /></g>}
      {stage === 5 && <g fill={S.dark}><path d="M26 120 L-6 92 L4 136 L26 146Z" /><path d="M174 120 L206 92 L196 136 L174 146Z" /><path d="M150 178 C176 186 192 170 196 156 C182 166 168 168 156 164Z" /></g>}

      {/* body */}
      {stage <= 2 && (
        <path fill={body} d={stage === 0
          ? 'M100 52 C120 84 144 106 144 136 C144 164 124 182 100 182 C76 182 56 164 56 136 C56 106 80 84 100 52Z'
          : 'M100 56 C128 84 156 106 156 138 C156 166 132 184 100 184 C68 184 44 166 44 138 C44 106 72 84 100 56Z'} />
      )}
      {stage === 3 && (
        <g fill={body}>
          <path d="M32 160 C24 118 54 70 100 70 C146 70 176 118 168 160 C164 178 146 184 100 184 C54 184 36 178 32 160Z" />
          <path d="M50 176 C50 190 62 192 62 178Z" /><path d="M136 178 C136 194 150 194 148 176Z" /><path d="M96 182 C96 196 106 196 106 182Z" />
        </g>
      )}
      {stage === 4 && (
        <g>
          <rect x="42" y="62" width="116" height="122" rx="44" fill={body} />
          <g fill={S.dark} opacity=".35"><path d="M54 92 L70 84 L76 100 L60 106Z" /><path d="M134 150 L150 142 L150 162 L136 164Z" /><path d="M126 76 L142 82 L136 94Z" /></g>
          <path d="M100 152 C108 162 112 168 112 172 A12 12 0 0 1 88 172 C88 168 92 162 100 152Z" fill="#fde047" stroke="#b45309" strokeWidth="2" />
        </g>
      )}
      {stage === 5 && (
        <g>
          <path fill={body} d="M22 150 C16 100 52 52 100 52 C148 52 184 100 178 150 C174 176 150 188 100 188 C50 188 26 176 22 150Z" />
          <path d="M70 160 C80 172 120 172 130 160" stroke="#fff" strokeOpacity=".35" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
      )}

      {/* stage-specific front pieces */}
      {stage === 1 && <g fill="#fff7ed"><path d="M74 86 L66 62 L84 78Z" /><path d="M126 86 L134 62 L116 78Z" /></g>}
      {stage === 2 && <g fill="#fff" opacity=".55"><circle cx="66" cy="150" r="5" /><circle cx="136" cy="162" r="4" /><circle cx="128" cy="140" r="3" /></g>}
      {(stage === 3 || stage === 4) && (
        <g transform={stage === 3 ? 'translate(0,0)' : 'translate(0,-6)'}>
          <path d={`M100 ${stage === 3 ? 72 : 66} C100 60 102 52 104 46`} stroke="#3f6212" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M104 48 C112 34 130 34 134 40 C126 50 112 54 104 48Z" fill="#22c55e" />
          <path d="M103 52 C94 40 78 42 74 48 C82 56 96 58 103 52Z" fill="#4ade80" />
        </g>
      )}
      {stage === 5 && (
        <g>
          <path d="M66 58 L60 22 L80 40 L100 14 L120 40 L140 22 L134 58Z" fill="#facc15" stroke="#a16207" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="100" cy="40" r="5" fill="#ef4444" /><circle cx="76" cy="48" r="4" fill="#38bdf8" /><circle cx="124" cy="48" r="4" fill="#38bdf8" />
          <g fill="#fef08a"><path d="M24 60 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4Z" /><path d="M176 52 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3Z" /><path d="M184 168 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3Z" /></g>
        </g>
      )}

      {/* face */}
      <g>
        {[-1, 1].map(s => (
          <g key={s}>
            <circle cx={100 + s * eyeDx} cy={eyeY} r={eyeR} fill="#fff" />
            <circle cx={100 + s * eyeDx + 2} cy={eyeY + 2} r={eyeR * 0.55} fill="#1f1308" />
            <circle cx={100 + s * eyeDx + 4} cy={eyeY - 1} r={eyeR * 0.2} fill="#fff" />
          </g>
        ))}
        {stage === 2 && <g stroke="#3b1d0a" strokeWidth="4" strokeLinecap="round"><path d={`M${74} ${eyeY - 16} L${90} ${eyeY - 10}`} /><path d={`M${126} ${eyeY - 16} L${110} ${eyeY - 10}`} /></g>}
        <ellipse cx={100 - eyeDx - 10} cy={eyeY + 18} rx="8" ry="5" fill="#fb7185" opacity=".45" />
        <ellipse cx={100 + eyeDx + 10} cy={eyeY + 18} rx="8" ry="5" fill="#fb7185" opacity=".45" />
        {mouth}
        {stage === 1 && mood !== 'sad' && <path d={`M95 ${mY + 2} l3 6 l3 -6Z`} fill="#fff" />}
      </g>
    </svg>
  );
}

export function StageBadge({ stage, small }) {
  const S = STAGES[stage];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-bold ${small ? 'text-[11px] px-2 py-0.5' : 'text-xs px-2.5 py-1'}`}
      style={{ background: S.color + '33', color: S.dark }}>
      {stage === 5 ? <Crown size={small ? 11 : 13} /> : <Droplet size={small ? 11 : 13} />} {small ? `Lv${stage + 1}` : `Stage ${stage + 1} · ${S.name}`}
    </span>
  );
}
