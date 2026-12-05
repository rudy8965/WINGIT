import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';

const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const Strands: React.FC<{ n: number; x0: number; y0: number; spread: number; len: number; w: number; col: string; seed: number; sway?: number; dx?: number }> = ({ n, x0, y0, spread, len, w, col, seed, sway = 14, dx = 0 }) => (<g>{Array.from({ length: n }, (_, i) => { const r = rnd(i + seed), r2 = rnd(i * 3 + seed + 9), x = x0 + (r - 0.5) * spread, L = len * (0.75 + r2 * 0.3), s = (r2 - 0.5) * sway;
  return <path key={i} d={`M${x} ${y0} C${x + dx * 0.3 + s} ${y0 + L * 0.3} ${x + dx * 0.8 - s} ${y0 + L * 0.65} ${x + dx + s * 0.4} ${y0 + L}`} stroke={col} strokeWidth={w * (0.7 + r * 0.7)} strokeLinecap="round" fill="none" />; })}</g>);

export const ThumbSari: React.FC = () => {
  return (<AbsoluteFill style={{ background: '#02030a' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`}</style>
    <svg width={1280} height={720} viewBox="0 0 1280 720">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#02040c" /><stop offset="0.55" stopColor="#0b1a33" /><stop offset="1" stopColor="#1f3d5e" /></linearGradient>
        <radialGradient id="moonH"><stop offset="0" stopColor="#bcd0ff" stopOpacity="0.55" /><stop offset="0.4" stopColor="#7f9fd8" stopOpacity="0.18" /><stop offset="1" stopColor="#7f9fd8" stopOpacity="0" /></radialGradient>
        <radialGradient id="moonD" cx="0.4" cy="0.38"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#aebfdc" /></radialGradient>
        <radialGradient id="win"><stop offset="0" stopColor="#ffd283" stopOpacity="0.95" /><stop offset="0.4" stopColor="#ff9a2e" stopOpacity="0.4" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient>
        <linearGradient id="ray" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffc060" stopOpacity="0.5" /><stop offset="1" stopColor="#ffc060" stopOpacity="0" /></linearGradient>
        <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9db8e6" stopOpacity="0" /><stop offset="0.5" stopColor="#9db8e6" stopOpacity="0.22" /><stop offset="1" stopColor="#9db8e6" stopOpacity="0" /></linearGradient>
        <linearGradient id="dress" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9fb4d8" /><stop offset="0.25" stopColor="#f3f0e6" /><stop offset="0.7" stopColor="#d6d0c0" /><stop offset="1" stopColor="#6a6a72" /></linearGradient>
        <linearGradient id="dfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0.72" stopColor="#fff" stopOpacity="1" /><stop offset="1" stopColor="#fff" stopOpacity="0.05" /></linearGradient>
        <mask id="dm"><rect x="-300" y="-700" width="600" height="720" fill="url(#dfade)" /></mask>
        <radialGradient id="skin" cx="0.45" cy="0.4"><stop offset="0" stopColor="#efeadc" /><stop offset="1" stopColor="#9a968c" /></radialGradient>
        <linearGradient id="hair" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1b2438" /><stop offset="0.3" stopColor="#07060a" /><stop offset="1" stopColor="#020204" /></linearGradient>
        <radialGradient id="aura"><stop offset="0" stopColor="#c8d8ff" stopOpacity="0.5" /><stop offset="1" stopColor="#c8d8ff" stopOpacity="0" /></radialGradient>
        <filter id="blur6"><feGaussianBlur stdDeviation="6" /></filter><filter id="blur18"><feGaussianBlur stdDeviation="18" /></filter>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.5 0" /></filter>
      </defs>
      <rect width={1280} height={720} fill="url(#sky)" />
      {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={rnd(i) * 1280} cy={rnd(i + 80) * 420} r={0.6 + rnd(i + 9) * 1.5} fill="#dfe8ff" opacity={0.25 + rnd(i + 3) * 0.5} />)}
      {/* bulan */}
      <circle cx={780} cy={230} r={400} fill="url(#moonH)" /><circle cx={780} cy={230} r={118} fill="url(#moonD)" />
      <circle cx={745} cy={205} r={22} fill="#9fb2d4" opacity={0.45} /><circle cx={815} cy={262} r={15} fill="#9fb2d4" opacity={0.4} /><circle cx={790} cy={170} r={11} fill="#9fb2d4" opacity={0.35} />
      <g filter="url(#blur6)" fill="#050914" opacity={0.9}><ellipse cx={690} cy={235} rx={190} ry={13} /><ellipse cx={880} cy={282} rx={160} ry={10} /><ellipse cx={810} cy={190} rx={120} ry={8} /></g>
      {/* bukit */}
      <path d="M0 520 Q200 440 420 500 T800 470 T1280 500 V720 H0 Z" fill="#08111f" /><path d="M0 590 Q300 520 640 580 T1280 560 V720 H0 Z" fill="#050a14" />
      {/* beringin */}
      <g fill="#02030a"><path d="M1180 640 Q1170 420 1130 300 L1270 300 Q1230 440 1250 640 Z" />{[0, 1, 2, 3, 4, 5].map(i => <ellipse key={i} cx={1010 + i * 62} cy={190 + Math.abs(i - 2.5) * 28} rx={120} ry={80} />)}</g>
      <g stroke="#02030a" fill="none" strokeLinecap="round"><Strands n={26} x0={1130} y0={230} spread={420} len={330} w={4} col="#02030a" seed={7} sway={20} /></g>
      {/* rumah */}
      <g transform="translate(570 636)"><path d="M-260 0 V-190 H260 V0 Z" fill="#02030a" /><path d="M-310 -190 L-150 -270 L-80 -318 L80 -318 L150 -270 L310 -190 Z" fill="#02030a" /><path d="M-110 -318 L-50 -380 L50 -380 L110 -318 Z" fill="#02030a" />
        <path d="M-200 -300 L-120 -330 L-150 -300 Z M170 -280 L210 -250 L150 -255 Z" fill="#0b1a33" opacity={0.7} />
        <rect x={40} y={-150} width={86} height={92} fill="#ffb347" /><path d="M40 -150 l86 92 M126 -150 l-86 92 M83 -150 v92 M40 -104 h86" stroke="#02030a" strokeWidth={7} />
        <rect x={-120} y={-150} width={86} height={92} fill="#02030a" /><path d="M-120 -150 l86 92 M-34 -150 l-86 92" stroke="#0d1830" strokeWidth={6} />
        <rect x={-30} y={-170} width={64} height={170} fill="#070b14" stroke="#1a1208" strokeWidth={4} /></g>
      <circle cx={653} cy={535} r={170} fill="url(#win)" />
      <path d="M690 520 L1280 440 L1280 700 L690 560 Z" fill="url(#ray)" opacity={0.22} />
      {/* kabut dan rumput */}
      <rect y={560} width={1280} height={120} fill="url(#fog)" /><rect y={610} width={1280} height={110} fill="url(#fog)" opacity={0.8} />
      <rect y={650} width={1280} height={70} fill="#03060c" />
      <g stroke="#02040a" strokeWidth={5} strokeLinecap="round" fill="none">{Array.from({ length: 70 }, (_, i) => { const x = rnd(i + 4) * 1300 - 10, h = 40 + rnd(i + 9) * 90; return <path key={i} d={`M${x} 725 q${(rnd(i) - 0.5) * 20} ${-h * 0.6} ${(rnd(i + 2) - 0.5) * 36} ${-h}`} />; })}</g>
      {/* HANTU */}
      <g transform="translate(1010 735)">
        <ellipse cx={0} cy={-330} rx={330} ry={430} fill="url(#aura)" />
        <path d="M-108 -566 Q-230 -330 -170 -30 L-130 -4 L-96 -42 L-60 -2 L-24 -40 L10 -4 L46 -44 L80 -2 L112 -38 L150 -6 L190 -40 Q250 -330 108 -566 Z" fill="url(#hair)" />
        <g mask="url(#dm)"><path d="M-74 -454 Q-136 -300 -184 -16 L-150 0 L-118 -30 L-84 -2 L-52 -34 L-18 -2 L14 -32 L46 -2 L80 -34 L112 -2 L142 -30 L184 -16 Q138 -300 74 -454 Z" fill="url(#dress)" />
          <path d="M-30 -420 Q-60 -250 -80 -10 M18 -420 Q30 -250 14 -10 M60 -400 Q100 -250 118 -12 M-90 -330 Q-120 -180 -140 -20" stroke="#6b6a70" strokeWidth={3} fill="none" opacity={0.45} /></g>
        <path d="M-74 -454 Q-136 -300 -184 -16" stroke="#9db8ff" strokeWidth={4} fill="none" opacity={0.6} />
        {[-1, 1].map(sd => <g key={sd}><path d={`M${sd * 70} -440 Q${sd * 128} -330 ${sd * 140} -160`} stroke="#ddd8c8" strokeWidth={22} strokeLinecap="round" fill="none" /><path d={`M${sd * 70} -440 Q${sd * 128} -330 ${sd * 140} -160`} stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.35} />
          {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${sd * (140 + (i - 2) * 7)} -162 q${sd * (i - 2) * 5} 44 ${sd * (i - 2) * 8} ${78 + (i % 2) * 16 - Math.abs(i - 2) * 6}`} stroke="#ddd8c8" strokeWidth={5} strokeLinecap="round" fill="none" />)}</g>)}
        <g transform="rotate(-5 0 -450)">
          <ellipse cx={0} cy={-520} rx={68} ry={86} fill="url(#skin)" />
          <ellipse cx={4} cy={-516} rx={26} ry={19} fill="#1a1216" opacity={0.55} /><ellipse cx={6} cy={-515} rx={17} ry={11} fill="#f8f5ec" /><circle cx={7} cy={-515} r={6.5} fill="#0a0608" /><circle cx={9} cy={-518} r={2} fill="#fff" />
          <path d="M8 -503 q-3 40 4 74" stroke="#7d0e12" strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.9} />
          <path d="M-8 -618 Q-100 -560 -88 -420 Q-76 -330 -46 -296 L-24 -330 Q-34 -430 -14 -618 Z" fill="url(#hair)" /><path d="M16 -618 Q106 -560 94 -420 Q80 -330 50 -296 L28 -330 Q40 -430 22 -618 Z" fill="url(#hair)" />
          <path d="M-88 -520 Q-100 -640 0 -655 Q100 -640 92 -520 Q62 -566 22 -596 L-22 -596 Q-64 -566 -88 -520 Z" fill="#040306" />
          <path d="M-86 -540 Q-96 -430 -64 -330" stroke="#9db8ff" strokeWidth={3} fill="none" opacity={0.35} />
        </g>
        <g strokeLinecap="round" fill="none"><Strands n={26} x0={-70} y0={-520} spread={50} len={470} w={6} col="#040306" seed={21} sway={22} dx={-60} /><Strands n={26} x0={72} y0={-520} spread={50} len={470} w={6} col="#040306" seed={55} sway={22} dx={64} /></g>
        <g stroke="#7f9fe0" strokeWidth={2} fill="none" opacity={0.28} strokeLinecap="round"><Strands n={7} x0={-66} y0={-500} spread={40} len={420} w={2} col="#7f9fe0" seed={31} sway={14} dx={-56} /></g>
      </g>
      <rect width={1280} height={720} fill="url(#ll)" />
      <defs><linearGradient id="ll" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#02030a" stopOpacity="0.92" /><stop offset="0.38" stopColor="#02030a" stopOpacity="0.5" /><stop offset="0.6" stopColor="#02030a" stopOpacity="0" /></linearGradient>
        <radialGradient id="vg" cx="0.62" cy="0.5" r="0.75"><stop offset="0.45" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.8" /></radialGradient></defs>
      <rect width={1280} height={720} fill="url(#vg)" />
      <rect width={1280} height={720} filter="url(#grain)" opacity={0.1} style={{ mixBlendMode: 'overlay' }} />
    </svg>
    <div style={{ position: 'absolute', left: 50, top: 46, fontFamily: 'Crimson', fontSize: 30, letterSpacing: 9, color: '#fff', background: '#a3151a', padding: '4px 18px 6px', boxShadow: '0 0 24px rgba(200,20,20,0.6)' }}>KISAH HOROR</div>
    <div style={{ position: 'absolute', left: 46, top: 112, fontFamily: 'Crimson', fontSize: 124, lineHeight: 0.93, letterSpacing: 2, background: 'linear-gradient(180deg,#fff7e0 0%,#f3dfae 55%,#d9b36a 100%)', WebkitBackgroundClip: 'text', color: 'transparent', WebkitTextStroke: '3px #f3dfae', filter: 'drop-shadow(0 0 22px rgba(255,160,50,0.5)) drop-shadow(0 8px 14px rgba(0,0,0,0.95))' }}>
      RUMAH<br />YANG<br /><span style={{ background: 'linear-gradient(180deg,#ffd27a 0%,#ff9a1f 70%,#d96a00 100%)', WebkitBackgroundClip: 'text', color: 'transparent', WebkitTextStroke: '3px #ffa62b' }}>MENYIMPAN</span><br />ARWAH</div>
    <div style={{ position: 'absolute', left: 52, bottom: 34, fontFamily: 'Crimson', fontSize: 34, letterSpacing: 7, color: '#d6a458', textShadow: '0 2px 12px #000' }}>JANGAN JAWAB PANGGILAN ITU...</div>
  </AbsoluteFill>);
};
