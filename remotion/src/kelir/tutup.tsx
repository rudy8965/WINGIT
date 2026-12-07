import React from 'react';
import { W, SC, R, DindingAnyam, Retak, Lubang, Motes } from './art';
type Opt = Record<string, any>;
const INK = '#000000';
const sm = (u: number) => { const c = Math.min(1, Math.max(0, u)); return c * c * (3 - 2 * c); };

// Close-up: palu memukul dinding berplester (gerak siklus 1.25 dtk + serpihan + getar)
export const TPalu: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const T = 1.25, ph = (t % T) / T, e = Math.pow(0.5 + 0.5 * Math.cos(2 * Math.PI * ph), 2.2), th = -36 - 46 * e;
  const age = ph >= 0.5 ? (ph - 0.5) * T : (ph + 0.5) * T, hit = age < 0.5, shk = hit ? 9 * Math.exp(-age * 11) * Math.sin(age * 90) : 0, HX = 700, HY = 580;
  return (<g transform={`translate(${shk} ${shk * 0.6})`}><DindingAnyam gx={0} /><rect width={W} height={SC} fill="#2a1204" opacity={0.2} />
    <Retak cx={HX} cy={HY} k={1} n={16} s={1.5} /><Lubang cx={HX} cy={HY} s={1.7 + (o.grow ?? 0) * 0.3} />
    {hit && Array.from({ length: 16 }, (_, i) => { const a = -Math.PI * (0.05 + 0.9 * R(i, 3)) - 0.2, sp = 320 + R(i, 5) * 620, x = HX + Math.cos(a) * sp * age, y = HY + Math.sin(a) * sp * age + 1100 * age * age, sz = 7 + R(i, 7) * 14; return <polygon key={i} points={`${x},${y - sz} ${x + sz},${y + sz * 0.4} ${x - sz * 0.8},${y + sz * 0.8}`} fill={i % 3 ? '#e4c490' : '#3a2412'} opacity={Math.max(0, 1 - age / 0.55)} />; })}
    {hit && <circle cx={HX} cy={HY} r={90 + age * 520} fill="#d8b888" opacity={Math.max(0, 0.38 - age * 0.9)} />}
    <g transform={`translate(80 1090) rotate(${th})`}><rect x={0} y={-52} width={430} height={104} rx={48} fill={INK} /><ellipse cx={430} cy={0} rx={58} ry={50} fill={INK} /><rect x={410} y={-15} width={340} height={30} rx={9} fill={INK} /><rect x={724} y={-76} width={96} height={152} rx={12} fill="#8a8882" /><rect x={724} y={-76} width={96} height={34} rx={12} fill="#d4d0c4" opacity={0.85} /><path d="M 820 -60 C 870 -50 900 -20 910 20 L 820 20 Z" fill="#6f6d68" /><path d="M 20 -52 L 410 -52" stroke="#ffd596" strokeWidth={3} opacity={0.5} /></g>
    <Motes t={t} n={14} y0={200} y1={1100} /></g>);
};

// Close-up: lampu minyak, api berkedip
export const TLampu: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const on = o.on ?? 1, fl = 1 + 0.09 * Math.sin(t * 17) + 0.05 * Math.sin(t * 29 + 1) + 0.03 * Math.sin(t * 43), fh = 200 * fl * on;
  return (<g><rect width={W} height={SC} fill="#140a04" /><rect width={W} height={SC} fill="url(#kweave)" opacity={0.25} />
    {Array.from({ length: 16 }, (_, i) => { const x = R(i, 1) * W + Math.sin(t * 0.3 + i) * 14, y = 160 + R(i, 2) * 900, r = 36 + R(i, 3) * 90; return <circle key={i} cx={x} cy={y} r={r} fill="url(#kglow)" opacity={(0.1 + R(i, 4) * 0.22) * (0.5 + 0.5 * on)} style={{ mixBlendMode: 'screen' }} />; })}
    <circle cx={540} cy={640} r={620} fill="url(#kglow)" opacity={0.95 * on * (0.92 + 0.08 * fl)} style={{ mixBlendMode: 'screen' }} />
    <g transform="translate(540 0)"><path d="M -150 960 C -150 880 -110 800 -80 780 L 80 780 C 110 800 150 880 150 960 Z" fill="#050302" /><rect x={-170} y={950} width={340} height={46} rx={10} fill="#050302" /><rect x={-70} y={1000} width={140} height={110} fill="#050302" /><rect x={-210} y={1100} width={420} height={36} rx={10} fill="#050302" />
      <path d="M 150 860 C 250 840 260 960 160 940" fill="none" stroke="#050302" strokeWidth={22} /><rect x={-34} y={740} width={68} height={50} fill="#0a0604" />
      <path d="M -84 740 C -128 640 -112 480 -50 440 L 50 440 C 112 480 128 640 84 740 Z" fill="#ffdf9a" opacity={0.1 + 0.14 * on} stroke="#e6c48a" strokeWidth={4} />
      {on > 0 && <g><path d={`M 0 ${740 - fh} C 40 ${740 - fh * 0.5} 36 730 0 736 C -36 730 -40 ${740 - fh * 0.5} 0 ${740 - fh} Z`} fill="#ffb347" opacity={0.95} /><path d={`M 0 ${740 - fh * 0.62} C 22 ${740 - fh * 0.3} 18 730 0 734 C -18 730 -22 ${740 - fh * 0.3} 0 ${740 - fh * 0.62} Z`} fill="#fff2c4" /></g>}
      <path d="M -84 740 C -128 640 -112 480 -50 440" fill="none" stroke="#fff0c0" strokeWidth={3} opacity={0.5} /></g>
    <Motes t={t} n={10} y0={300} y1={1000} /></g>);
};

// Close-up: gagang/palang pintu dengan tangan menjangkau
export const TGagang: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const r = sm(o.reach ?? (0.5 + 0.5 * Math.sin(t * 0.6)));
  return (<g><rect width={W} height={SC} fill="#2a1a0c" />
    {Array.from({ length: 7 }, (_, i) => <g key={i}><rect x={i * 160 - 20} y={0} width={156} height={SC} fill={i % 2 ? '#3a2412' : '#2e1c0e'} />{Array.from({ length: 9 }, (_, q) => <path key={q} d={`M ${i * 160 + 14 + q * 16} 0 q ${(R(i, q) - 0.5) * 24} ${SC / 2} 0 ${SC}`} stroke="#1a0e06" strokeWidth={2} fill="none" opacity={0.6} />)}<rect x={i * 160 - 22} y={0} width={5} height={SC} fill="#0a0502" /></g>)}
    <rect x={528} y={0} width={24} height={SC} fill="#ffcf7a" opacity={(o.glow ?? 0.5)} /><rect x={540} y={0} width={4} height={SC} fill="#fff2c4" opacity={(o.glow ?? 0.5) * 0.9} />
    <rect x={0} y={1200} width={W} height={90} fill="#ffcf7a" opacity={0.25 * (o.glow ?? 0.5)} />
    <g transform="translate(640 600)"><rect x={-200} y={-30} width={400} height={60} rx={8} fill="#0a0604" /><rect x={-196} y={-26} width={392} height={6} fill="#6a5a46" opacity={0.5} />{[-170, 170].map((x) => <circle key={x} cx={x} cy={0} r={10} fill="#3a3028" />)}<circle cx={0} cy={0} r={44} fill="#0a0604" stroke="#6a5a46" strokeWidth={5} /><circle cx={0} cy={4} r={26} fill="none" stroke="#050302" strokeWidth={14} /><ellipse cx={0} cy={86} rx={14} ry={22} fill="#030201" /><rect x={-5} y={92} width={10} height={40} fill="#030201" /></g>
    <g transform={`translate(${-420 + 560 * r} ${760 - 120 * r})`}><path d="M -300 560 L 0 40 " stroke={INK} strokeWidth={120} strokeLinecap="round" /><ellipse cx={30} cy={20} rx={74} ry={52} transform="rotate(-30 30 20)" fill={INK} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${70 + i * 6} ${-6 + i * 22} q ${54 - r * 16} ${-10 + i * 4} ${96 - r * 30} ${4 + i * 10}`} stroke={INK} strokeWidth={26} strokeLinecap="round" fill="none" />)}<path d="M -300 520 L 20 -10" stroke="#ffd596" strokeWidth={3} opacity={0.4} /></g>
    <Motes t={t} n={10} y0={300} y1={1100} /></g>);
};

// Close-up: tanah retak, cahaya samar berdenyut dari dalam (kalimat 7)
export const TTanah: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const pulse = 0.55 + 0.45 * Math.sin(t * 1.7) * Math.sin(t * 0.6 + 1), cx = 540, cy = 1000;
  const pts: [number, number][][] = [[[0, 0], [-60, 30], [-130, 18], [-220, 70], [-340, 60], [-470, 120]], [[0, 0], [70, -20], [150, 20], [260, -10], [380, 40], [540, 20]], [[0, 0], [20, 70], [-30, 150], [10, 250], [-40, 360], [0, 470]], [[0, 0], [30, -80], [90, -150], [60, -240], [120, -330], [100, -430]], [[-60, 30], [-90, 110], [-170, 150]], [[150, 20], [190, 90], [280, 130]]];
  return (<g><rect width={W} height={SC} fill="#1a0d05" />
    <rect width={W} height={SC} fill="url(#kground)" opacity={0.6} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M0 ${200 + i * 120} Q ${300 + R(i) * 200} ${190 + i * 120 + R(i, 2) * 40} ${W} ${210 + i * 120 + R(i, 3) * 30}`} stroke="#0a0502" strokeWidth={5 + R(i, 4) * 6} fill="none" opacity={0.7} />)}
    {Array.from({ length: 22 }, (_, i) => <ellipse key={'b' + i} cx={R(i, 5) * W} cy={R(i, 6) * SC} rx={14 + R(i, 7) * 34} ry={9 + R(i, 8) * 20} fill="#050302" opacity={0.85} />)}
    <circle cx={cx} cy={cy} r={520} fill="#ff8a2a" opacity={0.18 * pulse} style={{ mixBlendMode: 'screen' }} />
    <circle cx={cx} cy={cy} r={220} fill="#ffb347" opacity={0.35 * pulse} style={{ mixBlendMode: 'screen' }} />
    <g transform={`translate(${cx} ${cy})`} fill="none" strokeLinejoin="round">{pts.map((p, i) => <g key={i}><polyline points={p.map((q) => q.join(',')).join(' ')} stroke="#ffcf7a" strokeWidth={14} opacity={0.5 * pulse} /><polyline points={p.map((q) => q.join(',')).join(' ')} stroke="#050302" strokeWidth={8} /></g>)}</g>
    <path d={`M${cx - 30} ${cy} L${cx - 90} ${cy - 900} L${cx + 90} ${cy - 900} L${cx + 30} ${cy} Z`} fill="#ffb347" opacity={0.1 * pulse} style={{ mixBlendMode: 'screen' }} />
    <Motes t={t} n={18} y0={200} y1={1100} /></g>);
};
