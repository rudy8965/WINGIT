import React from 'react';
import { rnd } from '../taliref/fig';

const HAIR = '#070506';
// Hantu tampak depan: gaun putih lusuh compang-camping, lengan panjang menjuntai, rambut hitam menutup wajah, melayang dalam kabut.
export const GhostFig: React.FC<{ x: number; y: number; s?: number; t: number; kid?: boolean; reach?: boolean; k: string; tilt?: number; v?: 'tall' | 'ningsih' | 'back' }> = ({ x, y, s = 1, t, kid, reach, k, tilt = 0, v }) => {
  const sx = v === 'tall' ? 0.84 : 1, sy = v === 'tall' ? 1.15 : 1, hl = v === 'ningsih' ? 0.62 : 1; tilt += v === 'tall' ? 13 : v === 'back' ? 8 : 0;
  const fl = Math.sin(t * 0.9 + x * 0.01) * 6, sw = (a: number) => Math.sin(t * 1.3 + a) * 5, len = kid ? 0.62 : 1, hem = kid ? -20 : -34;
  const rag = Array.from({ length: 13 }, (_, i) => { const px = -80 + i * (160 / 12); return `L${px + sw(i) * 0.6} ${hem + (i % 2 ? 22 + rnd(i + 5) * 24 : -4 + rnd(i) * 8) * (kid ? 0.7 : 1)}`; }).join(' ');
  const lift = reach ? 1 : 0;
  return (<g transform={`translate(${x} ${y + fl}) scale(${s * sx} ${s * sy})`} opacity={0.97}>
    <defs><linearGradient id={`gd${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={v === 'ningsih' ? '#e4dfcf' : '#ebe8de'} /><stop offset=".55" stopColor={v === 'ningsih' ? '#a69e8c' : '#c4c2b8'} /><stop offset="1" stopColor={v === 'ningsih' ? '#2e261e' : '#7e8196'} stopOpacity={v === 'ningsih' ? 0.95 : 0.55} /></linearGradient>
      <linearGradient id={`gm${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe0ff" stopOpacity="0" /><stop offset="1" stopColor="#cfe0ff" stopOpacity=".5" /></linearGradient></defs>
    <ellipse cx={0} cy={-6} rx={150} ry={26} fill={`url(#gm${k})`} />
    {/* lengan */}
    {[-1, 1].map((sd) => { const hx = sd * (56 + lift * 40), hy = -150 - lift * 130 + sw(sd) * 2, ex = sd * (64 + lift * 10 + sw(sd + 2)), ey = -215 - lift * 40;
      return (<g key={sd}><path d={`M${sd * 34} -292 Q${ex} ${ey} ${hx} ${hy}`} stroke="#d4d0c2" strokeWidth={15} strokeLinecap="round" fill="none" />
        {Array.from({ length: 5 }, (_, j) => <path key={j} d={`M${hx} ${hy} q${(j - 2) * 5 + sw(j) * 0.6} ${22 + (lift ? -44 : 0)} ${(j - 2) * 8 + sd * 2} ${(34 + j % 2 * 6) * (lift ? -1 : 1)}`} stroke="#d4d0c2" strokeWidth={3.4} strokeLinecap="round" fill="none" />)}</g>); })}
    {/* gaun */}
    <path d={`M-40 -300 Q0 -318 40 -300 L${kid ? 62 : 80} ${hem} ${rag.split(' L').reverse().slice(0, 0).join('')}${rag} Z`} fill={`url(#gd${k})`} />
    {[-52, -30, -12, 8, 28, 50].map((fx, i) => <path key={i} d={`M${fx * 0.6} -280 Q${fx + sw(i)} -150 ${fx * 1.25} ${hem + 10}`} stroke="#5a5866" strokeWidth={2} opacity={0.35} fill="none" />)}
    {v === 'ningsih' && <g stroke="#2a2218" strokeWidth={2.2} opacity={0.45} fill="none">{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-70 + i * 17} -150 l${14} 40 l${-14} 40 l${14} 40`} />)}<path d="M-40 -296 L-26 -240 M40 -296 L26 -240" /><path d="M-34 -250 Q0 -232 34 -250" /></g>}
    {[[-30, -140, 34], [26, -90, 26], [-8, -210, 20]].map(([a, b, r], i) => <ellipse key={i} cx={a} cy={b} rx={r} ry={r * 0.6} fill="#6a5a48" opacity={0.22} />)}
    {/* rambut belakang & depan */}
    <g transform={`rotate(${tilt + Math.sin(t * 0.7) * 2.5} 0 -318)`}>
      <ellipse cx={0} cy={-330} rx={v === 'back' ? 44 : 36} ry={v === 'back' ? 50 : 42} fill={HAIR} />{v === 'ningsih' && <g><circle cx={-22} cy={-372} r={17} fill={HAIR} />{[0, 1, 2].map((i) => <path key={i} d={`M${-26 + i * 4} -360 q${-10 + Math.sin(t * 2 + i) * 4} 16 ${-6 + i * 3} 34`} stroke={HAIR} strokeWidth={3} fill="none" />)}</g>}
      {Array.from({ length: kid ? 14 : v === 'back' ? 44 : 30 }, (_, i) => { const r = rnd(i + 11), sd = i % 2 ? 1 : -1, x0 = (r - 0.5) * (v === 'back' ? 84 : 56), x1 = x0 * 1.1 + sd * (16 + r * 30) + sw(i) * 0.8, y1 = -330 + (kid ? 150 : 260 * hl + (v === 'back' ? 50 : 0)) + r * 60 + Math.sin(t * 1.1 + i) * 5;
        return <path key={i} d={`M${x0} -362 Q${x0 + sd * 8} -300 ${x1} ${y1}`} stroke={HAIR} strokeWidth={4 + r * 4} strokeLinecap="round" fill="none" />; })}
      {kid ? <g><ellipse cx={0} cy={-326} rx={22} ry={28} fill="#d9d4c4" /><ellipse cx={-8} cy={-330} rx={5} ry={7} fill="#050405" /><ellipse cx={9} cy={-330} rx={5} ry={7} fill="#050405" /><path d={`M-26 -356 Q0 -372 26 -356 L28 -334 Q0 -350 -28 -334 Z`} fill={HAIR} /></g>
        : v === 'back' ? <ellipse cx={34} cy={-326} rx={5} ry={12} fill="#cfcabc" opacity={0.55} /> : <g opacity={0.5 + 0.5 * Math.max(0, Math.sin(t * 0.8))}><rect x={-1.5} y={-336} width={3} height={22} fill="#cfcabc" opacity={0.7} /><circle cx={-1.5} cy={-326} r={1.7} fill="#fff" /></g>}
    </g>
  </g>);
};

// Wajah dekat: pucat, rongga mata hitam, mulut tipis yang perlahan terbuka; rambut menyibak (p) lalu mulut membuka (sml).
export const FaceScary: React.FC<{ t: number; p: number; sml: number; k: string }> = ({ t, p, sml, k }) => {
  const jit = Math.sin(t * 31) * 0.8 * p, mo = 10 + sml * 70;
  return (<g>
    <defs><radialGradient id={`fs${k}`} cx=".5" cy=".4" r=".7"><stop offset="0" stopColor="#e3dfd2" /><stop offset=".6" stopColor="#b9b5a8" /><stop offset="1" stopColor="#5a5a66" /></radialGradient></defs>
    <path d="M120 1400 Q140 800 540 620 Q940 800 960 1400 Z" fill="#050507" />
    <clipPath id={`fcp${k}`}><path d="M540 500 Q380 520 360 760 Q364 950 482 1034 Q540 1090 598 1034 Q716 950 720 760 Q700 520 540 500 Z" /></clipPath>
    <radialGradient id={`hl${k}`} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#14141e" stopOpacity=".6" /><stop offset="1" stopColor="#14141e" stopOpacity="0" /></radialGradient>
    <radialGradient id={`hi${k}`} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fbf8ec" stopOpacity=".45" /><stop offset="1" stopColor="#fbf8ec" stopOpacity="0" /></radialGradient>
    <g transform={`translate(${jit} 0)`}>
      <path d="M540 500 Q380 520 360 760 Q364 950 482 1034 Q540 1090 598 1034 Q716 950 720 760 Q700 520 540 500 Z" fill={`url(#fs${k})`} />
      <g clipPath={`url(#fcp${k})`}>
        {[[408, 700, 46, 70], [672, 700, 46, 70], [452, 890, 62, 112], [628, 890, 62, 112], [540, 1030, 90, 40], [540, 960, 70, 26]].map(([cx, cy, rx, ry], i) => <ellipse key={'h' + i} cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#hl${k})`} />)}
        {[[456, 806, 52, 20, -24], [624, 806, 52, 20, 24], [540, 640, 70, 22, 0], [540, 905, 22, 10, 0], [540, 1008, 30, 12, 0]].map(([cx, cy, rx, ry, rot], i) => <ellipse key={'i' + i} cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#hi${k})`} transform={`rotate(${rot} ${cx} ${cy})`} />)}
        {[[486, 770, 70, 36], [594, 770, 70, 36], [440, 960, 50, 40], [640, 972, 46, 34]].map(([cx, cy, rx, ry], i) => <ellipse key={'m' + i} cx={cx} cy={cy} rx={rx} ry={ry} fill="#5a4a6a" opacity={0.14 + 0.04 * Math.sin(t + i)} />)}
        {Array.from({ length: 90 }, (_, i) => <circle key={'s' + i} cx={372 + rnd(i + 200) * 336} cy={520 + rnd(i + 300) * 540} r={0.8 + rnd(i + 400) * 2.2} fill="#3a3a48" opacity={0.12 + rnd(i + 500) * 0.2} />)}
        <g opacity={0.35 + 0.65 * p} stroke="#2a2a38" strokeWidth={1.6} fill="none" strokeLinecap="round">
          {[[470, 610, 520, 640], [600, 596, 664, 640], [405, 780, 440, 836], [676, 790, 640, 850], [500, 1000, 530, 1040], [580, 990, 556, 1036], [440, 640, 468, 676]].map(([x0, y0, x1, y1], i) => <path key={'c' + i} d={`M${x0} ${y0} q${(x1 - x0) * 0.4 + 6} ${(y1 - y0) * 0.3 - 6} ${x1 - x0} ${y1 - y0} m-8 -6 l12 14`} />)}</g>
        <g stroke="#4f5f96" strokeWidth={2.2} fill="none" opacity={0.28 + 0.12 * Math.sin(t * 1.6)} strokeLinecap="round">
          <path d="M392 700 q30 -20 40 10 q10 30 40 24 M688 700 q-30 -20 -40 10 q-10 30 -40 24 M430 780 q20 30 6 66 M650 780 q-20 30 -6 66 M470 600 q20 10 30 -8 M610 598 q-20 10 -30 -8" /></g>
        <path d="M476 868 q-34 66 -10 138 M604 868 q34 66 10 138" stroke="#2a2a38" strokeWidth={7} opacity={0.26} fill="none" strokeLinecap="round" />
        <path d="M540 790 L526 862 Q540 878 554 862 Z" fill="#20202c" opacity={0.2} /><ellipse cx={524} cy={872} rx={6} ry={9} fill="#0a0a10" opacity={0.7} /><ellipse cx={556} cy={872} rx={6} ry={9} fill="#0a0a10" opacity={0.7} />
        <path d="M486 934 Q514 912 540 922 Q566 912 594 934 Q540 944 486 934 Z" fill="#6a5864" /><path d="M490 936 Q540 970 590 936 Q540 950 490 936 Z" fill="#7a6672" />
        <path d="M510 922 v9 M530 920 v8 M552 920 v8 M570 924 v8 M520 946 v10 M560 946 v10" stroke="#2a2028" strokeWidth={1.4} opacity={0.55} />
      </g></g>
    <path d="M400 800 Q420 900 470 980 M680 800 Q660 900 610 980" stroke="#3a3a46" strokeWidth={26} opacity={0.22} fill="none" />
    {[-1, 1].map((sd) => { const ev = 0.3 + 0.7 * p, rl = Math.sin(t * 0.9 + sd) * 3 * p; return (<g key={sd} transform={`translate(${540 + sd * 84 + jit} 742) scale(${sd} ${1 - sml * 0.24})`}>
      <path d="M-62 14 Q-4 52 56 20 Q10 70 -52 40 Z" fill="#2a2a34" opacity={0.55} />
      <path d="M-50 -6 Q-2 -34 54 8 Q4 34 -50 -6 Z" fill="#050407" />
      <g opacity={ev}><path d="M-42 -3 Q-2 -24 46 8 Q4 26 -42 -3 Z" fill="#c9c6bb" /><circle cx={4 + rl} cy={4} r={12} fill="#3a3a44" /><circle cx={4 + rl} cy={4} r={4.5} fill="#000" /><circle cx={0 + rl} cy={0} r={1.8} fill="#fff" opacity={0.85} />
        <path d="M-30 4 q10 4 18 2 M20 -2 q10 -4 20 6 M-8 18 q6 -4 14 -2" stroke="#8a2a2a" strokeWidth={1.4} fill="none" opacity={0.55} /></g>
      <path d="M-52 -6 Q-2 -40 58 10 Q0 -14 -52 -6 Z" fill="#010102" />
      <path d={`M${20} 30 q8 ${60 + p * 90} ${-4} ${150 + p * 120}`} stroke="#050407" strokeWidth={5} fill="none" opacity={0.55 * p} strokeLinecap="round" />
    </g>); })}
    
    {(() => { const w = 46 + sml * 82, up = sml * 28, dn = 6 + sml * 46, x = 540 + jit, y = 934, uy = (u: number, c: number) => (1 - u) * (1 - u) * (y - up) + 2 * u * (1 - u) * c + u * u * (y - up), cu = y + 3 + sml * 14, cl = y + dn;
      const teeth = (c: number, n: number, dir: number, sd: number) => Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n, tx = x - w + u * 2 * w, ty = uy(u, c), h = (5 + rnd(i + sd) * 12) * sml * (1 - Math.abs(u - 0.5) * 0.8), tw = 5 + rnd(i + sd + 9) * 5, sk = (rnd(i + sd + 4) - 0.5) * 6;
        return <path key={sd + '_' + i} d={`M${tx - tw / 2} ${ty} L${tx + tw / 2} ${ty} L${tx + tw / 2 + sk} ${ty + dir * h} L${tx - tw / 2 + sk} ${ty + dir * h * 0.9} Z`} fill={rnd(i + sd + 2) > 0.7 ? '#bdb59a' : '#e2ddc8'} stroke="#1a1010" strokeWidth={0.8} />; });
      return (<g>
        {[-1, 1].map((sd) => <g key={sd}><ellipse cx={x + sd * w * 0.92} cy={y - up - 30} rx={42} ry={28} fill={`url(#hi${k})`} opacity={sml} /><path d={`M${x + sd * w} ${y - up} q${sd * 22} -12 ${sd * 26} -46 M${x + sd * (w + 6)} ${y - up + 4} q${sd * 30} -6 ${sd * 38} -34`} stroke="#22222e" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.5 * sml} />
          <path d={`M${x + sd * w} ${y - up} l${sd * 18} ${-4} m${-sd * 10} 8 l${sd * 16} 6`} stroke="#4a2a2e" strokeWidth={2} opacity={0.6 * sml} /></g>)}
        <path d={`M${x - w} ${y - up} Q${x} ${cl} ${x + w} ${y - up} Q${x} ${cu} ${x - w} ${y - up} Z`} fill="#040203" />
        {sml > 0.1 && <g>{teeth(cu, 15, 1, 3)}{teeth(cl, 11, -1, 40)}</g>}
      </g>); })()}
    {[-1, 1].map((sd) => <g key={sd}>{Array.from({ length: 34 }, (_, i) => { const r = rnd(i + 3 + sd * 7), cover = 1 - p * 0.85; return <path key={i} d={`M${540 + sd * (6 + r * 24)} 470 Q${540 + sd * (110 + r * 70) * (1 + p * 0.9) } 700 ${540 + sd * ((150 + r * 150) * (0.5 + 0.5 * cover) + p * 150)} ${1250 + r * 140 + Math.sin(t * 1.2 + i) * 10}`} stroke={HAIR} strokeWidth={9 + r * 5} fill="none" strokeLinecap="round" />; })}</g>)}
    {Array.from({ length: 12 }, (_, i) => { const r = rnd(i + 90), cover = 1 - p; return <path key={'f' + i} d={`M${470 + r * 140} 520 q${Math.sin(t + i) * 6} 220 ${(r - 0.5) * 30} ${430}`} stroke={HAIR} strokeWidth={5 + r * 3} fill="none" opacity={cover * 0.9} />; })}
  </g>);
};

// Lubang di dinding: tepi plester pecah bergerigi, retakan, puing; di dalam gelap dengan boneka kain berjahit.
export const HoleScary: React.FC<{ t: number; k: string; doll: number; cloth: number; flick: number }> = ({ t, k, doll, cloth, flick }) => {
  const N = 30, pts = Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2, r = 1 + (rnd(i + 2) - 0.5) * 0.38 + (i % 2 ? 0.06 : -0.06); return [540 + Math.cos(a) * 250 * r, 640 + Math.sin(a) * 310 * r] as [number, number]; });
  const d = 'M' + pts.map((q) => q.join(' ')).join(' L') + ' Z';
  return (<g>
    <defs><radialGradient id={`hg${k}`} cx=".5" cy=".5" r=".6"><stop offset="0" stopColor="#0c0e16" /><stop offset=".7" stopColor="#020203" /><stop offset="1" stopColor="#000" /></radialGradient></defs>
    <path d={d} fill="none" stroke="#6a6256" strokeWidth={46} strokeLinejoin="round" opacity={0.35} />
    <path d={d} fill="none" stroke="#a89f8c" strokeWidth={10} strokeLinejoin="round" opacity={0.55} transform="translate(-4 -4)" />
    {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 6.283 + 0.3, r0 = 330 + rnd(i) * 40; return <path key={i} d={`M${540 + Math.cos(a) * r0} ${640 + Math.sin(a) * r0 * 1.1} l${Math.cos(a) * (80 + rnd(i + 9) * 90)} ${Math.sin(a) * (80 + rnd(i + 4) * 90)}`} stroke="#0a0806" strokeWidth={4} opacity={0.7} />; })}
    <path d={d} fill={`url(#hg${k})`} />
    <ellipse cx={540} cy={640} rx={210} ry={260} fill="#9fb4e8" opacity={0.08 * flick} />
    <g opacity={doll}><g transform={`translate(540 ${700 + Math.sin(t * 0.8) * 3}) rotate(${Math.sin(t * 0.6) * 2})`}>
      <path d="M-62 40 Q-80 -60 -40 -110 L40 -110 Q80 -60 62 40 Q0 70 -62 40 Z" fill="#7a6a52" /><circle cx={0} cy={-170} r={58} fill="#8a7a5e" />
      <path d="M-58 -175 Q0 -250 58 -175" fill="none" stroke="#2a2016" strokeWidth={12} />
      {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 22} -176)`} stroke="#120c06" strokeWidth={5} strokeLinecap="round"><path d="M-9 -9 L9 9 M9 -9 L-9 9" /></g>)}
      <path d="M-24 -138 L24 -138 M-18 -144 v12 M-8 -144 v12 M2 -144 v12 M12 -144 v12" stroke="#120c06" strokeWidth={3.5} />
      <path d="M-62 -60 q-40 20 -50 70 M62 -60 q40 20 50 70" stroke="#7a6a52" strokeWidth={22} strokeLinecap="round" fill="none" />
      <circle cx={104} cy={90} r={30} fill="none" stroke="#c9a060" strokeWidth={7} /></g></g>
    <path d={`M330 900 q160 -90 380 -10 l30 20 q-200 40 -420 0 Z`} fill="#d8cfa8" opacity={cloth} />
    {Array.from({ length: 16 }, (_, i) => { const q = pts[(i * 2 + 3) % N]; return <path key={'r' + i} d={`M${q[0] + (rnd(i) - 0.5) * 60} ${q[1] + 140 + rnd(i + 3) * 120} l${12 + rnd(i + 5) * 20} ${-8} l-4 ${14 + rnd(i + 8) * 14} Z`} fill="#3a342c" />; })}
  </g>);
};

// Kaki hantu di celah pintu: kaki telanjang pucat melayang, ujung gaun compang-camping, helai rambut menjuntai.
export const FeetPale: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (<g transform={`translate(${x} ${y - 14 + Math.sin(t * 1.4) * 4})`}>
  <defs><linearGradient id="fpg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ccc9bb" /><stop offset="1" stopColor="#a9a698" /></linearGradient></defs>
  <path d={`M-62 -320 L-54 -90 ${Array.from({ length: 9 }, (_, i) => `L${-54 + i * 14} ${-90 + (i % 2 ? 44 : 6) + rnd(i + 2) * 14}`).join(' ')} L58 -90 L66 -320 Z`} fill="url(#fpg)" opacity={0.9} />
  {[-1, 1].map((sd) => <g key={sd}><path d={`M${sd * 24 - 8} -60 L${sd * 26 - 5} -6 L${sd * 26 + 6} -6 L${sd * 24 + 8} -60 Z`} fill="#d6d2c4" />
    <ellipse cx={sd * 26 + 4} cy={4} rx={20} ry={8} fill="#d6d2c4" />{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={sd * 26 + 14 + j * 3} cy={6 + (j % 2)} r={3.2} fill="#d6d2c4" />)}
    <ellipse cx={sd * 26} cy={7} rx={16} ry={3} fill="#3a342c" opacity={0.3} /></g>)}
  {[-34, -12, 14, 38].map((hx, i) => <path key={i} d={`M${hx} -320 q${Math.sin(t * 1.2 + i) * 6} 80 ${(i - 1.5) * 6} ${150 + rnd(i) * 70}`} stroke={HAIR} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.9} />)}
</g>);

// Lubang di dinding kamar belakang (tampak jauh): tepi plester pecah, bagian dalam gelap, serpihan jatuh.
export const WallHole: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => {
  const N = 22, pts = Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2, r = 1 + (rnd(i + 7) - 0.5) * 0.42 + (i % 2 ? 0.08 : -0.08); return [Math.cos(a) * 92 * r, Math.sin(a) * 118 * r] as [number, number]; });
  const d = 'M' + pts.map((q) => q.join(' ')).join(' L') + ' Z';
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><radialGradient id="whg" cx=".5" cy=".5" r=".6"><stop offset="0" stopColor="#0a0c14" /><stop offset=".75" stopColor="#010102" /><stop offset="1" stopColor="#000" /></radialGradient></defs>
    <path d={d} fill="none" stroke="#7a7060" strokeWidth={16} strokeLinejoin="round" opacity={0.45} />
    <path d={d} fill="none" stroke="#b0a690" strokeWidth={3.5} strokeLinejoin="round" opacity={0.6} transform="translate(-2 -2)" />
    <path d={d} fill="url(#whg)" />
    <ellipse cx={0} cy={0} rx={70} ry={92} fill="#9fb4e8" opacity={0.07 + 0.03 * Math.sin(t * 3)} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-70 + i * 17 + rnd(i) * 10} ${128 + rnd(i + 3) * 10} l${10 + rnd(i + 4) * 14} -6 l-3 ${10 + rnd(i) * 8} Z`} fill="#3a342c" />)}
  </g>);
};

// Api: lidah api bertingkat (luar, tengah, inti) meliuk, plus percikan membara.
export const Flames: React.FC<{ t: number; x0: number; x1: number; y: number; n?: number; hmax?: number }> = ({ t, x0, x1, y, n = 14, hmax = 300 }) => (<g>
  {Array.from({ length: n }, (_, i) => { const bx = x0 + (i + 0.5) * ((x1 - x0) / n), h = (hmax * 0.55 + rnd(i + 3) * hmax * 0.5) * (0.85 + 0.15 * Math.sin(t * 6 + i * 2.1)), w = (x1 - x0) / n * 0.95, sw = Math.sin(t * 5.3 + i * 1.7) * 14;
    const fl = (k: number, col: string, op: number) => <path d={`M${bx - w * k} ${y} C${bx - w * k * 1.1} ${y - h * 0.35 * k} ${bx + sw * 0.5 - w * 0.25 * k} ${y - h * 0.62 * k} ${bx + sw} ${y - h * k} C${bx + sw * 0.4 + w * 0.3 * k} ${y - h * 0.58 * k} ${bx + w * k * 1.1} ${y - h * 0.3 * k} ${bx + w * k} ${y} Z`} fill={col} opacity={op} />;
    return <g key={i}>{fl(1, '#e8540c', 0.92)}{fl(0.72, '#ff9a1e', 0.95)}{fl(0.4, '#ffe08a', 0.95)}</g>; })}
  {Array.from({ length: 26 }, (_, i) => { const k = (t * 0.5 + rnd(i) * 3) % 1; return <circle key={i} cx={x0 + rnd(i + 9) * (x1 - x0) + Math.sin(t * 2 + i) * 24} cy={y - 60 - k * (hmax + 220)} r={2.6 * (1 - k) + 0.8} fill="#ffc060" opacity={(1 - k) * 0.9} />; })}</g>);

// Hantu anak (Sari): kepala besar, kuncir dua basah, poni menutup dahi, gaun tidur pendek, memeluk boneka kain; mata cekung kecil.
export const KidGhost: React.FC<{ x: number; y: number; s?: number; t: number; k: string }> = ({ x, y, s = 1, t, k }) => {
  const fl = Math.sin(t * 1.1 + x * 0.01) * 5, sw = (a: number) => Math.sin(t * 1.5 + a) * 4, tilt = Math.sin(t * 0.6) * 4 + 5;
  const rag = Array.from({ length: 9 }, (_, i) => `L${-60 + i * 15} ${-66 + (i % 2 ? 16 + rnd(i + 3) * 14 : -2 + rnd(i) * 6) + sw(i) * 0.4}`).join(' ');
  return (<g transform={`translate(${x} ${y + fl}) scale(${s * 1.35})`} opacity={0.97}>
    <defs><linearGradient id={`kg${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ebe8de" /><stop offset=".6" stopColor="#c0beb4" /><stop offset="1" stopColor="#8a8c9c" stopOpacity=".6" /></linearGradient>
      <radialGradient id={`kf${k}`} cx=".5" cy=".42" r=".6"><stop offset="0" stopColor="#ece9de" /><stop offset="1" stopColor="#a9a7a2" /></radialGradient></defs>
    <ellipse cx={0} cy={-4} rx={90} ry={16} fill="#cfe0ff" opacity={0.25} />
    {[-1, 1].map((sd) => <path key={'lg' + sd} d={`M${sd * 14} -70 L${sd * 15} -10`} stroke="#d4d0c2" strokeWidth={9} strokeLinecap="round" />)}
    {[-1, 1].map((sd) => <ellipse key={'ft' + sd} cx={sd * 15 + 3} cy={-4 + (sd > 0 ? 0 : -4)} rx={12} ry={5} fill="#d4d0c2" />)}
    <path d={`M-32 -226 Q0 -238 32 -226 L58 -66 ${rag} Z`} fill={`url(#kg${k})`} />
    {[-34, -14, 10, 32].map((fx, i) => <path key={i} d={`M${fx * 0.5} -214 Q${fx + sw(i)} -150 ${fx * 1.4} -74`} stroke="#5a5866" strokeWidth={1.8} opacity={0.3} fill="none" />)}
    <ellipse cx={-18} cy={-130} rx={20} ry={13} fill="#6a5a48" opacity={0.2} />
    <g transform="translate(0 -156)"><path d="M-22 22 Q-26 -10 -14 -30 L14 -30 Q26 -10 22 22 Q0 32 -22 22 Z" fill="#7a6a52" /><circle cx={0} cy={-44} r={19} fill="#8a7a5e" />
      {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 7} -46)`} stroke="#120c06" strokeWidth={2.4} strokeLinecap="round"><path d="M-4 -4 L4 4 M4 -4 L-4 4" /></g>)}</g>
    {[-1, 1].map((sd) => <path key={'ar' + sd} d={`M${sd * 30} -214 Q${sd * 52} -176 ${sd * 24} -150 Q${sd * 8} -140 ${sd * 2} -150`} stroke="#d4d0c2" strokeWidth={13} strokeLinecap="round" fill="none" />)}
    <g transform={`rotate(${tilt} 0 -240)`}>
      <ellipse cx={0} cy={-274} rx={56} ry={62} fill={HAIR} />
      {[-1, 1].map((sd) => <path key={'pg' + sd} d={`M${sd * 48} -266 Q${sd * (74 + sw(sd)) } -230 ${sd * (62 + sw(sd + 2))} -170 Q${sd * 58} -140 ${sd * (66 + sw(sd))} -112`} stroke={HAIR} strokeWidth={14} strokeLinecap="round" fill="none" />)}
      <rect x={-8} y={-236} width={16} height={22} fill="#d0ccbe" />
      <ellipse cx={0} cy={-268} rx={40} ry={47} fill={`url(#kf${k})`} />
      {[-1, 1].map((sd) => <g key={'ey' + sd}><ellipse cx={sd * 16} cy={-266} rx={9} ry={15} fill="#040304" /><circle cx={sd * 16 + 1} cy={-264 + Math.sin(t * 2 + sd) * 2} r={2.6} fill="#f0eee4" opacity={0.7} /></g>)}
      <path d="M-4 -246 q4 6 8 0" stroke="#8a867a" strokeWidth={2} fill="none" /><path d="M-9 -230 q9 5 18 0" stroke="#2a1a1c" strokeWidth={3} strokeLinecap="round" fill="none" />
      <path d={`M-46 -300 Q0 -330 46 -300 L44 -278 Q26 -296 12 -282 Q0 -296 -12 -282 Q-26 -296 -44 -278 Z`} fill={HAIR} />
      {Array.from({ length: 6 }, (_, i) => <path key={'sb' + i} d={`M${-30 + i * 12} -296 q${sw(i) * 0.5} 26 ${(i - 2.5) * 2} 40`} stroke={HAIR} strokeWidth={3} fill="none" opacity={0.45} />)}
    </g>
  </g>);
};
