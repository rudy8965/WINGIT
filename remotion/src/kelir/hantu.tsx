import React, { useId } from 'react';

// HANTU v2 — desain ulang, detail tinggi. Kaki/dasar di (x,y); tinggi ±1000 unit; s = skala. dir=-1 untuk cermin.
type H = { x: number; y: number; s?: number; dir?: 1 | -1; t?: number; glow?: boolean };
const R = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const st = (c: string, w: number, o = 1) => ({ stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none', opacity: o });
const Wrap: React.FC<H & { children: React.ReactNode }> = ({ x, y, s = 0.42, dir = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>{children}</g>;
const Halo: React.FC<{ cx: number; cy: number; r: number; c: string; o?: number }> = ({ cx, cy, r, c, o = 0.35 }) => { const id = 'h' + useId().replace(/:/g, ''); return (<g><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} /></g>); };
const Eye: React.FC<{ cx: number; cy: number; c: string; r?: number; slit?: boolean }> = ({ cx, cy, c, r = 10, slit }) => (<g><Halo cx={cx} cy={cy} r={r * 3.4} c={c} o={0.55} /><ellipse cx={cx} cy={cy} rx={r} ry={slit ? r * 0.45 : r * 1.25} fill={c} /><ellipse cx={cx} cy={cy} rx={r * 0.38} ry={slit ? r * 0.4 : r * 0.9} fill="#fff" opacity={0.9} /></g>);
// zigzag bulu sepanjang poligon (titik), amp = panjang jumbai, arah normal keluar
const fur = (pts: [number, number][], amp: number, n: number, sign = 1, seed = 1) => { let d = `M ${pts[0][0]} ${pts[0][1]}`; for (let i = 0; i < pts.length - 1; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = (dy / L) * sign, ny = (-dx / L) * sign; for (let k = 0; k < n; k++) { const a = (k + 0.5) / n, b = (k + 1) / n, h = amp * (0.6 + R(i * 7 + k, seed) * 0.8); d += ` L ${x1 + dx * a + nx * h + dx * 0.02 * (R(k, i) - 0.5)} ${y1 + dy * a + ny * h} L ${x1 + dx * b} ${y1 + dy * b}`; } } return d; };

// ================= POCONG =================
export const Pocong2: React.FC<H & { lompat?: boolean; kain?: string }> = ({ x, y, s, dir, t = 0, lompat, kain = '#d9d1b8' }) => { const g = 'pc' + useId().replace(/:/g, ''); const hop = lompat ? -Math.abs(Math.sin(t * 3.2)) * 90 : 0, sw = Math.sin(t * 1.1) * 1.4 + (lompat ? Math.sin(t * 3.2) * 4 : 0);
  return (<Wrap x={x} y={y + hop * (s ?? 0.42)} s={s} dir={dir}><defs><linearGradient id={g} x1="0" x2="1"><stop offset="0" stopColor="#f2ecd6" /><stop offset="0.45" stopColor={kain} /><stop offset="1" stopColor="#7d6f52" /></linearGradient></defs>
    <ellipse cx={0} cy={0} rx={lompat ? 70 - hop * 0.2 : 110} ry={14} fill="#000" opacity={0.35} transform={`translate(0 ${-hop})`} />
    <g transform={`rotate(${sw} 0 0)`}>
      <path d="M -86 -6 C -108 -200 -104 -440 -84 -640 C -74 -740 -54 -792 -42 -816 L 42 -816 C 54 -792 74 -740 84 -640 C 106 -440 110 -200 88 -6 L 60 6 L 40 -8 L 14 8 L -10 -6 L -36 8 L -60 -4 Z" fill={`url(#${g})`} />
      <path d="M -90 -6 C -112 -120 -110 -300 -96 -430 L -120 -20 Z M 90 -6 C 114 -120 112 -300 98 -430 L 122 -20 Z" fill={kain} opacity={0.9} />
      {Array.from({ length: 12 }, (_, i) => { const yy = -60 - i * 62, a = (R(i) - 0.5) * 18; return <path key={i} d={`M ${-84 + a} ${yy} Q ${-30 + a} ${yy - 26} ${20 + a} ${yy + 4} T ${86 + a} ${yy - 8}`} {...st('#8a7a56', 3, 0.28)} />; })}
      {[-90, -170, -260, -350, -430].map((yy, i) => <path key={i} d={`M ${-50 + R(i) * 40} ${yy} C ${-20} ${yy - 60} ${10} ${yy - 80} ${30 + R(i, 3) * 40} ${yy - 150}`} {...st('#6b5a3a', 2.4, 0.3)} />)}
      {[[34, -220, 36], [-44, -470, 28], [24, -640, 32], [-18, -330, 22], [50, -770, 18]].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 1.4} fill={i % 2 ? '#5a3a22' : '#6b4a2c'} opacity={0.22} />)}
      <path d="M -92 -6 C -88 -50 -66 -58 -50 -42 C -30 -66 8 -50 30 -60 C 58 -48 82 -62 92 -6 Z" fill="#3a2a16" opacity={0.5} />
      {[[-56, -300], [48, -540], [-26, -720], [60, -120]].map(([px, py], i) => <path key={i} d={`M ${px} ${py} l 12 -8 l 6 14 l -12 10 Z`} fill="#0a0705" opacity={0.6} />)}
      {[[-812, 0], [-440, 4], [-86, -4]].map(([yy, off], i) => <g key={i}>
        <path d={`M -96 ${yy} Q 0 ${yy + 16} 96 ${yy}`} {...st('#7a6a46', 13, 0.95)} /><path d={`M -96 ${yy - 4} Q 0 ${yy + 10} 96 ${yy - 4}`} {...st('#cfc3a2', 3, 0.5)} />
        <path d={`M 4 ${yy + 8} C 30 ${yy + 26} ${40 + Math.sin(t * 2 + i) * 6} ${yy + 30} ${50} ${yy + 52 - i * 6} M -2 ${yy + 8} C -22 ${yy + 24} ${-40 - Math.sin(t * 2 + i) * 6} ${yy + 34} ${-48} ${yy + 56 - i * 6}`} {...st(kain, 8, 0.95)} /><circle cx={0} cy={yy + 10} r={10} fill="#7a6a46" /></g>)}
      <ellipse cx={0} cy={-890} rx={58} ry={68} fill={`url(#${g})`} />
      <path d="M -22 -944 C -40 -1004 -70 -1028 -82 -1008 C -62 -1010 -40 -988 -12 -944 Z M 22 -944 C 44 -990 76 -1000 84 -980 C 62 -984 42 -968 12 -940 Z" fill={kain} /><path d="M -16 -950 C -44 -990 -62 -1000 -74 -1006" {...st('#8a7a56', 2.5, 0.5)} />
      <ellipse cx={0} cy={-884} rx={37} ry={48} fill="#8e9a86" /><ellipse cx={0} cy={-884} rx={37} ry={48} fill="none" stroke="#3a4036" strokeWidth={4} opacity={0.6} />
      <path d="M -37 -900 C -20 -930 20 -930 37 -900 C 20 -912 -20 -912 -37 -900 Z" fill={kain} /><path d="M -34 -862 C -20 -830 20 -830 34 -862 C 22 -840 -22 -840 -34 -862 Z" fill={kain} />
      <ellipse cx={-16} cy={-886} rx={13} ry={17} fill="#0b0a07" /><ellipse cx={17} cy={-884} rx={12} ry={16} fill="#0b0a07" /><circle cx={-15} cy={-884} r={3.2} fill="#e8f0d0" opacity={0.85} /><circle cx={18} cy={-882} r={3} fill="#e8f0d0" opacity={0.85} />
      <path d="M -4 -870 l 2 14 l 6 0" {...st('#2a3028', 3, 0.7)} /><path d="M -24 -844 Q 0 -832 22 -846" {...st('#1a1a14', 4, 0.85)} />{[-18, -9, 0, 9, 18].map((a, i) => <path key={i} d={`M ${a} -846 l 0 7`} {...st('#d8d0b0', 2, 0.7)} />)}
      <path d="M -10 -868 l -6 6 M 12 -868 l 6 6" {...st('#f4f0e0', 5, 0.9)} />
      <path d="M -26 -908 l 8 14 M 28 -902 l -6 12 M -30 -870 l 10 6" {...st('#2a3028', 2, 0.5)} />
    </g></Wrap>); };

// ================= KUNTILANAK =================
export const Kuntilanak2: React.FC<H> = ({ x, y, s, dir, t = 0 }) => { const g = 'kn' + useId().replace(/:/g, ''); const fl = Math.sin(t * 1.2) * 10, bob = Math.sin(t * 0.9) * 14;
  return (<Wrap x={x} y={y} s={s} dir={dir}><defs><linearGradient id={g} x1="0" x2="1"><stop offset="0" stopColor="#f0e9d4" /><stop offset="0.5" stopColor="#d8cfb6" /><stop offset="1" stopColor="#8f866c" /></linearGradient></defs>
    <Halo cx={0} cy={-520 - bob} r={520} c="#9ab0d8" o={0.18} /><ellipse cx={0} cy={-6} rx={140} ry={12} fill="#000" opacity={0.3} />
    <g transform={`translate(0 ${-bob})`}>
      <path d={`M -66 -690 C -120 -560 -170 -300 -${210 + fl} -${30} L -170 ${-14 + Math.sin(t * 2) * 8} L -130 -34 L -92 ${-6 + Math.sin(t * 2.3) * 8} L -50 -40 L -10 ${-4} L 30 -44 L 70 ${-8 + Math.sin(t * 2.1) * 8} L 116 -38 L 160 ${-10} L ${210 + fl} -30 C 170 -300 120 -560 66 -690 Z`} fill={`url(#${g})`} />
      {Array.from({ length: 13 }, (_, i) => { const a = -190 + i * 31.6, sw = Math.sin(t * 1.2 + i) * 6; return <path key={i} d={`M ${a * 0.3} -670 C ${a * 0.55} -480 ${a * 0.85 + sw} -220 ${a * 1.02 + sw} -30`} {...st(i % 2 ? '#8f866c' : '#fffaf0', 3, 0.34)} />; })}
      <path d="M -70 -670 C -26 -640 26 -640 70 -670" {...st('#8f866c', 4, 0.6)} /><path d="M -64 -640 C -26 -612 26 -612 64 -640" {...st('#8f866c', 3, 0.4)} />
      {[-1, 1].map((d) => <g key={d}>
        <path d={`M ${d * 62} -680 C ${d * 150} -640 ${d * 190} -500 ${d * (176 + Math.sin(t * 1.3) * 8)} -360 L ${d * 150} -352 C ${d * 156} -480 ${d * 120} -600 ${d * 52} -640 Z`} fill={`url(#${g})`} />
        <path d={`M ${d * (176 + Math.sin(t * 1.3) * 8)} -360 l ${d * -4} 40`} {...st('#d8cfb6', 12, 1)} />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${d * (170 + (i - 2) * 9)} -330 c ${d * 2} 30 ${d * 6} 56 ${d * (4 + R(i, d) * 8)} ${90 + R(i, d + 2) * 40}`} {...st('#e4dcc4', 4.5, 0.95)} />)}
      </g>)}
      <rect x={-24} y={-760} width={48} height={90} rx={20} fill="#c9c0a6" />
      <g transform={`rotate(${8 + Math.sin(t * 0.8) * 3} 0 -760)`}>
        <ellipse cx={0} cy={-810} rx={60} ry={74} fill="#d0c8ae" /><ellipse cx={0} cy={-810} rx={60} ry={74} fill="none" stroke="#6b6450" strokeWidth={3} opacity={0.5} />
        <ellipse cx={0} cy={-806} rx={40} ry={52} fill="#cfc7ac" /><ellipse cx={-15} cy={-796} rx={14} ry={18} fill="#0a0705" /><ellipse cx={20} cy={-798} rx={14} ry={18} fill="#0a0705" />
        <path d="M -6 -770 l 2 18 l 8 2" {...st('#6b6450', 3, 0.7)} /><path d="M -22 -742 Q 4 -728 28 -744" {...st('#3a1410', 5, 0.8)} />
        <Eye cx={21} cy={-798} c="#fff0b0" r={5.5} slit />
        <path d="M -30 -780 q 6 20 0 40 M 36 -780 q -6 20 0 40" {...st('#6b6450', 3, 0.35)} />
        <path d="M 6 -730 q 2 22 0 44" {...st('#7a1a14', 5, 0.7)} />
        <path d={`M -64 -826 C -88 -760 -86 -620 ${-96 + Math.sin(t * 1.4) * 14} -230 -40 -720 -12 -830 Z`} fill="#070504" />
        <path d={`M 66 -826 C 92 -760 90 -620 ${100 + Math.sin(t * 1.4 + 1) * 14} -230 44 -720 16 -830 Z`} fill="#070504" />
        <path d="M -66 -840 C -50 -906 56 -908 68 -840 C 40 -862 -10 -868 -66 -840 Z" fill="#070504" /><path d="M -12 -866 C -4 -820 -8 -790 -6 -770" {...st('#070504', 7, 1)} />
        {Array.from({ length: 16 }, (_, i) => { const a = -60 + i * 8, sw = Math.sin(t * 1.5 + i * 0.7) * 8; return <path key={i} d={`M ${a} -838 C ${a * 1.2} -740 ${a * 1.4 + sw} -600 ${a * 1.5 + sw * 1.5} ${-320 - R(i) * 120}`} {...st('#2a2420', 2.2, 0.6)} />; })}
      </g>
      {[-120, -50, 30, 100, 160].map((px, i) => <path key={i} d={`M ${px} ${-30 + Math.sin(t * 2 + i) * 4} q 5 20 0 40 q -4 10 0 20`} {...st('#7a1a14', 5, 0.4)} />)}
    </g></Wrap>); };

// ================= GENDERUWO =================
const GP: [number, number][] = [[0, -846], [70, -832], [140, -800], [214, -736], [262, -650], [300, -540], [326, -420], [346, -290], [356, -170], [372, -90], [336, -54], [300, -86], [286, -170], [262, -300], [230, -420], [200, -470], [196, -360], [186, -250], [168, -130], [172, -6], [112, -2], [70, -6], [54, -140], [46, -230], [0, -250]];
export const Genderuwo2: React.FC<H> = ({ x, y, s = 0.45, dir, t = 0 }) => { const g = 'gd' + useId().replace(/:/g, ''); const br = Math.sin(t * 1.2) * 6, sw = Math.sin(t * 0.8) * 8; const half = GP.slice(0, -1); const full: [number, number][] = [...half, ...[...half].reverse().map(([a, b]) => [-a, b] as [number, number])].filter((p, i, arr) => i === 0 || !(p[0] === arr[i - 1][0] && p[1] === arr[i - 1][1]));
  const fd = fur(full, 22, 3, 1, 4);
  return (<Wrap x={x} y={y} s={s} dir={dir}><defs><radialGradient id={g} cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#2a1d12" /><stop offset="0.6" stopColor="#120c08" /><stop offset="1" stopColor="#050302" /></radialGradient></defs>
    <ellipse cx={0} cy={0} rx={260} ry={18} fill="#000" opacity={0.4} />
    <g transform={`translate(0 ${-br * 0.5}) rotate(${sw * 0.1} 0 0)`}>
      <path d={fur(full, 44, 2, 1, 9)} fill="#0a0604" /><path d={fd} fill={`url(#${g})`} stroke="#0a0604" strokeWidth={3} strokeLinejoin="round" />
      {Array.from({ length: 110 }, (_, i) => { const px = (R(i) - 0.5) * 520, py = -150 - R(i, 1) * 640, a = -1.1 + R(i, 2) * 0.6 + (px > 0 ? 0.3 : -0.3); return <path key={i} d={`M ${px} ${py} q ${Math.sin(a) * 6} -10 ${Math.sin(a) * 14} ${-26 - R(i, 3) * 16}`} {...st(i % 3 ? '#2d2014' : '#47321f', 3, 0.7)} />; })}
      <path d="M -230 -680 C -150 -760 -60 -780 0 -776" {...st('#6a4a2c', 5, 0.45)} /><path d="M 230 -680 C 150 -760 60 -780 0 -776" {...st('#3a2a1a', 5, 0.4)} />
      <path d="M -150 -520 C -100 -470 -50 -466 -10 -510 M 150 -520 C 100 -470 50 -466 10 -510" {...st('#3a2a1a', 4, 0.7)} /><path d="M -36 -480 C -20 -400 -20 -330 -36 -270 M 36 -480 C 20 -400 20 -330 36 -270" {...st('#3a2a1a', 4, 0.5)} />
      <path d="M -200 -300 C -140 -330 -90 -300 -60 -250" {...st('#201510', 4, 0.5)} />
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d * (338 + sw * 0.6)} -66)`}>
        <ellipse cx={0} cy={-12} rx={48} ry={40} fill="#0d0805" />{[-2, -1, 0, 1, 2].map((i) => <g key={i}><path d={`M ${i * 17} 6 l ${i * 4} 34`} {...st('#0d0805', 14, 1)} /><path d={`M ${i * 17 + i * 4} 36 l ${i * 2} 30 l -9 -22 Z`} fill="#e8e0c4" stroke="#8a7a5a" strokeWidth={1.2} /></g>)}
      </g>)}
      <g transform={`translate(0 ${-846}) rotate(${Math.sin(t * 0.7) * 2.5})`}>
        <circle cx={0} cy={0} r={94} fill={`url(#${g})`} />
        {Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(a) * 86} ${Math.sin(a) * 86} l ${Math.cos(a) * (14 + R(i) * 12)} ${Math.sin(a) * (14 + R(i) * 12) - 6}`} {...st('#0a0604', 9, 1)} />; })}
        <path d="M -66 -70 C -106 -120 -118 -190 -76 -230 C -84 -170 -60 -130 -34 -100 Z M 66 -70 C 106 -120 118 -190 76 -230 C 84 -170 60 -130 34 -100 Z" fill="#241a10" stroke="#0a0604" strokeWidth={3} />
        <path d="M -72 -30 C -48 -54 -20 -50 -8 -34 M 72 -30 C 48 -54 20 -50 8 -34" {...st('#0a0604', 14, 1)} />
        <Eye cx={-36} cy={-14} c="#ff3a22" r={14} slit /><Eye cx={36} cy={-14} c="#ff3a22" r={14} slit />
        <path d="M -12 6 L 0 26 L 12 6" {...st('#050302', 6, 0.9)} /><path d="M -46 46 C -20 70 20 70 46 46 C 20 34 -20 34 -46 46 Z" fill="#3a0e0a" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-40 + i * 11.4} 44 l 3 ${i % 3 === 1 ? 20 : 14} l 3 -14 Z`} fill="#f0e8cc" />)}{[-1, 1].map((d) => <path key={d} d={`M ${d * 40} 42 l ${d * 2} 28 l ${d * -9} -26 Z`} fill="#f4ecd0" />)}
      </g>
    </g></Wrap>); };

// ================= SUNDEL BOLONG (tampak belakang, punggung berlubang) =================
export const SundelBolong: React.FC<H> = ({ x, y, s, dir, t = 0 }) => { const g = 'sb' + useId().replace(/:/g, ''); const sw = Math.sin(t * 1.1) * 8;
  return (<Wrap x={x} y={y} s={s} dir={dir}><defs><linearGradient id={g} x1="0" x2="1"><stop offset="0" stopColor="#efe8d2" /><stop offset="0.6" stopColor="#cfc6ac" /><stop offset="1" stopColor="#857c62" /></linearGradient><radialGradient id={g + 'h'}><stop offset="0" stopColor="#3a0a08" /><stop offset="0.7" stopColor="#0a0304" /><stop offset="1" stopColor="#000" /></radialGradient></defs>
    <Halo cx={0} cy={-480} r={480} c="#a8b8e0" o={0.14} /><ellipse cx={0} cy={0} rx={150} ry={12} fill="#000" opacity={0.3} />
    <path d={`M -64 -700 C -110 -560 -150 -300 -${176 + sw} -10 L ${176 + sw} -10 C 150 -300 110 -560 64 -700 Z`} fill={`url(#${g})`} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-120 + i * 30} -660 C ${-130 + i * 32} -400 ${-150 + i * 36} -200 ${-170 + i * 42 + sw} -20`} {...st('#7a7058', 3, 0.3)} />)}
    <path d="M -200 -8 l 30 -26 l 28 24 l 28 -26 l 30 24 l 30 -22 l 30 24 l 30 -24 l 28 22 l 28 -20 l 30 22" {...st('#a89e84', 6, 0.7)} />
    <path d="M -34 -552 C -86 -520 -94 -330 -44 -190 C -6 -130 40 -140 58 -214 C 96 -340 80 -520 34 -556 C 14 -566 -12 -566 -34 -552 Z" fill={`url(#${g}h)`} /><path d="M -34 -552 C -86 -520 -94 -330 -44 -190 C -6 -130 40 -140 58 -214 C 96 -340 80 -520 34 -556" {...st('#7a1a14', 9, 0.85)} />
    {Array.from({ length: 9 }, (_, i) => { const yy = -520 + i * 36, w = 52 - Math.abs(i - 4) * 4; return <path key={i} d={`M ${-w} ${yy} Q 0 ${yy + 22} ${w} ${yy}`} {...st('#bfb496', 5, 0.55)} />; })}<path d="M 0 -540 L 0 -190" {...st('#bfb496', 7, 0.55)} />
    <Halo cx={0} cy={-340} r={110} c="#ff4a2a" o={0.35 + Math.sin(t * 3) * 0.08} />
    <rect x={-20} y={-770} width={40} height={90} rx={18} fill="#bdb49a" />
    <ellipse cx={0} cy={-800} rx={62} ry={72} fill="#050403" />
    <path d={`M -62 -810 C -92 -700 -96 -460 ${-104 + Math.sin(t * 1.3) * 10} -170 L ${-70 + Math.sin(t * 1.3) * 8} -170 C -60 -440 -30 -660 -10 -740 Z M 62 -810 C 92 -700 96 -460 ${104 + Math.sin(t * 1.3 + 1) * 10} -170 L ${70 + Math.sin(t * 1.3 + 1) * 8} -170 C 60 -440 30 -660 10 -740 Z`} fill="#050403" />
    <path d="M -66 -820 C -50 -890 54 -892 66 -820 C 30 -850 -20 -852 -66 -820 Z" fill="#050403" />
    {Array.from({ length: 18 }, (_, i) => { const a = -56 + i * 6.6, sw2 = Math.sin(t * 1.4 + i * 0.6) * 6; return <path key={i} d={`M ${a} -830 C ${a * 1.3} -700 ${a * 1.5 + sw2} -520 ${a * 1.6 + sw2 * 1.4} ${-260 - R(i) * 100}`} {...st('#2a2622', 2.2, 0.55)} />; })}
    {[-1, 1].map((d) => <g key={d}><path d={`M ${d * 62} -690 C ${d * 130} -640 ${d * 160} -500 ${d * 150} -380`} {...st('#cfc6ac', 30, 1)} />{Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${d * (146 + (i - 1.5) * 8)} -370 l ${d * 2} ${50 + R(i, d) * 26}`} {...st('#e4dcc4', 4, 0.95)} />)}</g>)}
  </Wrap>); };

// ================= KUYANG (kepala melayang + usus) =================
export const Kuyang: React.FC<H> = ({ x, y, s, dir, t = 0 }) => { const g = 'ky' + useId().replace(/:/g, ''); const bob = Math.sin(t * 1.4) * 22, rot = Math.sin(t * 0.9) * 6;
  return (<Wrap x={x} y={y} s={s} dir={dir}><defs><radialGradient id={g} cx="0.4" cy="0.35"><stop offset="0" stopColor="#d8cfb4" /><stop offset="1" stopColor="#7a705a" /></radialGradient></defs>
    <Halo cx={0} cy={-620 + bob} r={420} c="#b8e070" o={0.22} />
    <g transform={`translate(0 ${bob}) rotate(${rot} 0 -620)`}>
      {Array.from({ length: 9 }, (_, i) => { const a = (i - 4) * 28, ph = t * 1.8 + i, sx = a, d = `M ${sx * 0.5} -560 C ${sx * 0.9 + Math.sin(ph) * 40} -420 ${sx * 1.3 + Math.sin(ph + 1.2) * 60} -260 ${sx * 1.1 + Math.sin(ph + 2.2) * 50} ${-80 + R(i) * 120}`; return <g key={i}><path d={d} {...st('#7a1f1c', 22, 0.95)} /><path d={d} {...st('#c04a40', 8, 0.6)} /><path d={d} {...st('#3a0a0a', 2, 0.5)} /></g>; })}
      {Array.from({ length: 22 }, (_, i) => { const a = -70 + i * 6.4, w = Math.sin(t * 1.6 + i * 0.5) * 20; return <path key={i} d={`M ${a} -700 C ${a * 2.2 + w} -820 ${a * 3.2 + w * 1.5} -900 ${a * 3.6 + w * 2} ${-960 - R(i) * 120}`} {...st('#0a0705', 7, 0.9)} />; })}
      <ellipse cx={0} cy={-620} rx={96} ry={116} fill={`url(#${g})`} />
      <path d="M -96 -650 C -80 -740 80 -740 96 -650 C 60 -690 -60 -690 -96 -650 Z" fill="#0a0705" />
      <path d="M -80 -580 C -70 -500 -30 -470 0 -470 C 30 -470 70 -500 80 -580" {...st('#4a4234', 3, 0.5)} />
      <ellipse cx={-38} cy={-630} rx={24} ry={20} fill="#0a0806" /><ellipse cx={38} cy={-630} rx={24} ry={20} fill="#0a0806" /><Eye cx={-36} cy={-628} c="#c8ff4a" r={9} /><Eye cx={36} cy={-628} c="#c8ff4a" r={9} />
      <path d="M -10 -604 l 4 24 l 12 2" {...st('#3a3428', 3, 0.7)} />
      <path d="M -56 -540 C -30 -490 30 -490 56 -540 C 30 -560 -30 -560 -56 -540 Z" fill="#2a0806" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-48 + i * 12} -546 l 3 ${i % 3 === 1 ? 26 : 16} l 4 -16 Z`} fill="#f0e8cc" />)}
      <path d="M -14 -500 q 3 30 -1 60 M 20 -496 q -2 40 2 80" {...st('#a01a14', 5, 0.8)} />
      <path d="M -70 -560 q -10 16 0 34 M 70 -560 q 10 16 0 34" {...st('#4a4234', 3, 0.4)} />
    </g></Wrap>); };

// ================= BANASPATI (bola api berwajah) =================
export const Banaspati: React.FC<H> = ({ x, y, s, dir, t = 0 }) => { const bob = Math.sin(t * 2) * 20, lick = (n: number, r: number, k: number) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + Math.sin(t * 3 + i) * 0.1, h = r * (1.1 + 0.5 * R(i, k) + 0.25 * Math.sin(t * 6 + i * 2)), w = 0.28; const p = (ang: number, rr: number) => `${Math.cos(ang) * rr} ${Math.sin(ang) * rr - (ang > 0 && ang < Math.PI ? 0 : 0)}`; return `M ${p(a - w, r * 0.82)} Q ${p(a - w * 0.3, h * 0.95)} ${p(a + Math.sin(t * 4 + i) * 0.1, h)} Q ${p(a + w * 0.3, h * 0.95)} ${p(a + w, r * 0.82)} Z`; }).join(' ');
  const tail = (k: number, c: string, w: number, o: number) => <path d={`M 40 -10 C 160 ${40 + Math.sin(t * 4 + k) * 30} 280 ${-20 + Math.sin(t * 3 + k) * 40} ${420 + k * 30} ${60 + Math.sin(t * 2 + k) * 50} C 280 ${30 + Math.sin(t * 3.4 + k) * 20} 160 ${100 + Math.sin(t * 4.4 + k) * 20} 40 90 Z`} fill={c} opacity={o} transform={`scale(1 ${w})`} />;
  return (<Wrap x={x} y={y} s={s} dir={dir}><g transform={`translate(0 ${-480 + bob})`}><Halo cx={0} cy={0} r={560} c="#ff6a1c" o={0.35} />
    <g transform="scale(-1 1)">{tail(0, '#d8340c', 1, 0.8)}{tail(1, '#ff7a1c', 0.7, 0.8)}{tail(2, '#ffc04a', 0.4, 0.85)}</g>
    <path d={lick(14, 150, 1)} fill="#c42a0a" /><path d={lick(12, 130, 2)} fill="#ff6a1c" /><path d={lick(10, 108, 3)} fill="#ffb02c" />
    <circle cx={0} cy={0} r={112} fill="#ff6a1c" /><circle cx={0} cy={0} r={98} fill="#2a0804" /><circle cx={0} cy={0} r={98} fill="none" stroke="#ffb02c" strokeWidth={6} opacity={0.8} /><Halo cx={0} cy={10} r={90} c="#ff5a1c" o={0.5} />
    <path d="M -80 -34 L -20 -8 M 80 -34 L 20 -8" {...st('#0a0200', 14, 1)} />
    <Eye cx={-44} cy={-14} c="#ffb02c" r={17} slit /><Eye cx={44} cy={-14} c="#ffb02c" r={17} slit />
    <path d="M -8 8 L -14 40 L 6 40" {...st('#0a0200', 5, 0.9)} />
    <path d="M -60 40 C -26 90 26 90 60 40 C 26 24 -26 24 -60 40 Z" fill="#ff7a1c" /><path d="M -50 44 C -22 76 22 76 50 44 C 22 34 -22 34 -50 44 Z" fill="#1a0402" />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-46 + i * 15.3} 42 l 3 ${i % 2 ? 24 : 16} l 4 -16 Z`} fill="#fff3d0" />)}
    <path d="M -90 -60 q 10 40 -4 90 M 90 -60 q -10 40 4 90" {...st('#7a2a0c', 4, 0.6)} />
  </g></Wrap>); };
