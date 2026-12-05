import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { W } from '../jono/lib';
import amp from './amp.json';
import { rnd, clamp, sm, mix, INK, Fig, Bg, Ground, Banana, Palm, Steam, Stamp } from './fig';

const useT = () => { const f = useCurrentFrame(), { fps } = useVideoConfig(); return f / fps; };
type V = [number, number];
const Cam: React.FC<{ z?: number; ox?: number; oy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z = 1, ox = 540, oy = 900, dx = 0, dy = 0, children }) => (<g transform={`translate(${ox} ${oy}) scale(${z}) translate(${-ox + dx} ${-oy + dy})`}>{children}</g>);
const flick = (t: number) => 1 + Math.sin(t * 13.1) * 0.035 + Math.sin(t * 31.7) * 0.025;
const FL = 1190;
const A = (sec: number) => (amp as number[])[Math.min(amp.length - 1, Math.max(0, Math.round(sec * 60)))] || 0;
type P = { g?: number };

// ───────── kamar ─────────
const Room: React.FC<{ t: number; bedX?: number; bedW?: number; pillow?: boolean; window?: boolean; children?: React.ReactNode }> = ({ t, bedX = 70, bedW = 620, pillow = true, window = true, children }) => (<g>
  <Bg gx={200} gy={640} gr={820} top="#1c0f07" mid="#7a4a22" bot="#a8703a" glow={flick(t)} />
  <rect x={0} y={0} width={W} height={1300} fill="#000" opacity={0.08} />{Array.from({ length: 13 }, (_, i) => <rect key={i} x={i * 84} y={0} width={4} height={FL} fill="#000" opacity={0.1} />)}
  {window && <g><rect x={640} y={330} width={250} height={380} fill="#e2a85a" opacity={0.9} /><rect x={640} y={330} width={250} height={380} fill="none" stroke={INK} strokeWidth={14} />
    {[702, 765, 828].map(x => <rect key={x} x={x - 6} y={330} width={12} height={380} fill={INK} />)}</g>}
  <rect x={70} y={560} width={210} height={12} fill={INK} /><path d="M135 560 Q175 480 215 560 Z" fill={INK} /><rect x={170} y={470} width={10} height={16} fill={INK} /><circle cx={175} cy={540} r={46 * flick(t)} fill="#ffdb94" opacity={0.28} />
  <Ground y={FL} />
  <rect x={bedX} y={1118} width={bedW} height={30} fill={INK} /><rect x={bedX + 20} y={1146} width={22} height={FL + 20 - 1146} fill={INK} /><rect x={bedX + bedW - 42} y={1146} width={22} height={FL + 20 - 1146} fill={INK} />
  {pillow && <rect x={bedX + 70} y={1062} width={240} height={62} rx={30} fill={INK} />}
  {children}</g>);

const Rope: React.FC<{ a: V; b: V }> = ({ a, b }) => (<g><path d={`M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2 - 12} ${(a[1] + b[1]) / 2 + 6} ${b[0]} ${b[1]}`} stroke="#f6f0df" strokeWidth={13} strokeLinecap="round" fill="none" /><path d={`M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2 - 12} ${(a[1] + b[1]) / 2 + 6} ${b[0]} ${b[1]}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.8} /></g>);
const BigArm: React.FC<{ sh: V; hand: V; w?: number; up?: number }> = ({ sh, hand, w = 70, up = 1 }) => {
  const d = clamp(Math.hypot(hand[0] - sh[0], hand[1] - sh[1]), 10, 1030), a = Math.atan2(hand[1] - sh[1], hand[0] - sh[0]), c = Math.acos(clamp((d * d) / (2 * 520 * d), -1, 1));
  const e: V = [sh[0] + 520 * Math.cos(a + up * c), sh[1] + 520 * Math.sin(a + up * c)];
  return (<g stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none"><polyline points={`${sh} ${e}`} strokeWidth={w} /><polyline points={`${e} ${hand}`} strokeWidth={w * 0.7} /><ellipse cx={hand[0]} cy={hand[1]} rx={w * 0.34} ry={w * 0.4} fill={INK} stroke="none" /></g>);
};

// 1. Wahyu menyimpan tali di bawah bantal
export const S1: React.FC = () => { const t = useT();
  const k = [[0, 840, 760], [0.5, 826, 790], [1.1, 760, 930], [1.8, 650, 1085], [2.2, 622, 1104], [2.82, 920, 880]];
  let i = 0; while (i < k.length - 2 && t > k[i + 1][0]) i++; const u = sm(t, k[i][0], k[i + 1][0]);
  const hand: V = [mix(k[i][1], k[i + 1][1], u), mix(k[i][2], k[i + 1][2], u)];
  const held = t < 2.25, tail: V = [hand[0] - 36, Math.min(hand[1] + 190, 1116)];
  return (<Cam z={1 + t * 0.012} ox={640} oy={900}><Room t={t}><Rope a={[556, 1119]} b={[646, 1112]} />
    {held && <Rope a={hand} b={tail} />}<BigArm sh={[1230, 250]} hand={hand} /></Room></Cam>); };

// ───────── gerobak bakso ─────────
const Cart: React.FC<{ x: number; y: number; s: number; t: number; sign: boolean; steam: boolean }> = ({ x, y, s, t, sign, steam }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <rect x={-232} y={-424} width={464} height={24} fill={INK} /><rect x={-218} y={-402} width={9} height={160} fill={INK} /><rect x={208} y={-402} width={9} height={160} fill={INK} />
  <rect x={-200} y={-250} width={400} height={170} fill={INK} /><rect x={-210} y={-262} width={420} height={16} fill={INK} />
  <path d="M-200 -170 L-262 -104" stroke={INK} strokeWidth={10} />
  <rect x={50} y={-316} width={104} height={56} rx={10} fill={INK} /><rect x={60} y={-334} width={84} height={20} rx={8} fill={INK} /><circle cx={102} cy={-338} r={7} fill={INK} />
  {[-150, 140].map(cx => <g key={cx}><circle cx={cx} cy={-44} r={40} fill="none" stroke={INK} strokeWidth={9} />{[0, 60, 120].map(a => <line key={a} x1={cx - 40 * Math.cos(a * Math.PI / 180)} y1={-44 - 40 * Math.sin(a * Math.PI / 180)} x2={cx + 40 * Math.cos(a * Math.PI / 180)} y2={-44 + 40 * Math.sin(a * Math.PI / 180)} stroke={INK} strokeWidth={4} />)}</g>)}
  {[-120, -60, 0].map(px => <rect key={px} x={px - 22} y={-290} width={44} height={36} rx={6} fill={INK} />)}
  {steam && <Steam x={102} y={-345} t={t} n={3} op={0.35} />}
  {sign && <g><rect x={-90} y={-398} width={180} height={64} rx={6} fill={INK} /><text x={0} y={-352} textAnchor="middle" fontFamily="Crimson" fontSize={46} letterSpacing={8} fill="#e9b56a">HABIS</text></g>}
</g>);

// 2. warung bakso diserbu pembeli, lalu habis
export const S2: React.FC = () => { const t = useT(); const habis = t >= 4.42;
  const cust = [0, 1, 2, 3].map(i => { const tx = [60, 150, 240, 335][i], a0 = 0.2 + i * 0.75, arr = a0 + (tx + 120) / 150, leave = 4.7 + i * 0.28;
    if (t < leave) { const x = t < arr ? mix(-120, tx, clamp((t - a0) / (arr - a0), 0, 1)) : tx, walking = t >= a0 && t < arr;
      return <Fig key={i} x={x} y={FL + 6 + i * 4} s={1.12 - i * 0.02} dir={1} t={t} walk={walking ? 1.7 : 0} stride={0.9} hat={i === 2 ? 'peci' : 'none'} bun={i === 1} skirt={i === 1 ? 'long' : 'none'}
        armF={!walking ? [95, -205 + Math.sin(t * 2.4 + i) * 12] : undefined} holdF={!walking ? (h => <ellipse cx={h[0] + 8} cy={h[1] + 10} rx={20} ry={10} fill={INK} />) : undefined} />; }
    const x = tx - (t - leave) * 120; return x > -140 ? <Fig key={i} x={x} y={FL + 6 + i * 4} s={1.1} dir={-1} t={t} walk={1.5} stride={0.9} hat={i === 2 ? 'peci' : 'none'} bun={i === 1} skirt={i === 1 ? 'long' : 'none'} head={6} /> : null; });
  return (<Cam z={1 + t * 0.008} ox={600} oy={1000}><Bg gx={700} gy={740} gr={820} top="#3b2210" mid="#b97631" bot="#e8b068" />
    <Palm x={930} y={FL} s={1.3} t={t} /><Palm x={1040} y={FL} s={0.9} t={t + 2} /><path d="M20 0 Q50 600 30 1190 L-20 1190 L-20 0 Z" fill={INK} opacity={0.9} /><Ground y={FL} />
    {cust}<Cart x={640} y={FL + 4} s={1.25} t={t} sign={habis} steam={!habis} />
    <Fig x={940} y={FL + 6} s={1.12} dir={-1} t={t} hat="peci" head={habis ? 10 : 0} armF={habis ? undefined : [96 + Math.sin(t * 3.2) * 10, -196 + Math.sin(t * 3.2) * 14]} holdF={habis ? undefined : (h => <path d={`M${h[0]} ${h[1] + 6} l30 -18 l6 8 z`} fill={INK} />)} /></Cam>); };

// ───────── rumah ─────────
const House: React.FC<{ x: number; y: number; s: number; lit?: boolean }> = ({ x, y, s, lit = true }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-330 -292 L-210 -440 L210 -440 L330 -292 Z" fill={INK} /><rect x={-250} y={-300} width={500} height={300} fill={INK} />
  <rect x={-62} y={-250} width={124} height={250} fill={lit ? '#cf8d45' : '#0d0805'} opacity={lit ? 0.9 : 1} />
  <rect x={130} y={-230} width={90} height={110} fill="#cf8d45" opacity={0.85} />{[150, 176, 200].map(px => <rect key={px} x={px - 3} y={-230} width={6} height={110} fill={INK} />)}
  <rect x={-262} y={0} width={524} height={14} fill={INK} /></g>);

// 3. teman datang membayar utang
export const S3: React.FC = () => { const t = useT(); const arr = 3.3, fx = t < arr ? mix(-120, 380, t / arr) : 380, give = sm(t, 3.5, 4.3), shake = sm(t, 4.7, 5.2);
  return (<Cam z={1.03} ox={700} oy={1000}><Bg gx={560} gy={720} top="#3a2111" mid="#b0702f" bot="#e5ac63" /><Banana x={150} y={FL} s={1.4} t={t} /><Ground y={FL} /><House x={990} y={FL} s={1.3} />
    <Fig x={600} y={FL + 4} s={1.2} dir={-1} t={t} hat="peci" armF={give > 0 ? [mix(14, 100, give), mix(-140, -168, give) + shake * 8] : undefined} />
    <Stamp text="MINGGU KEDUA" t={t} />
    <Fig x={fx} y={FL + 6} s={1.18} dir={1} t={t} walk={t < arr ? 1.7 : 0} stride={0.9} armF={t >= arr ? [mix(40, 100, give), mix(-200, -170, give) + shake * 8] : [60, -170]} holdF={t < 3.6 ? (h => <rect x={h[0] - 4} y={h[1] - 4} width={36} height={26} rx={3} fill={INK} />) : undefined} /></Cam>); };

// 4. cicilan rumah ibu beres: surat diserahkan di pagar
export const S4: React.FC = () => { const t = useT(); const hand = sm(t, 1.4, 2.4);
  return (<Cam z={1.02 + t * 0.006} ox={600} oy={1000}><Bg gx={420} gy={720} top="#38200f" mid="#b0702f" bot="#e5ac63" /><Banana x={140} y={FL} s={1.5} t={t} />
    <path d="M880 330 L1120 330 L1120 1190 L880 1190 Z" fill={INK} /><path d="M840 340 L1000 250 L1120 250 L1120 340 Z" fill={INK} /><rect x={900} y={520} width={60} height={110} fill="#cf8d45" opacity={0.8} />
    <Ground y={FL} />
    <g fill={INK}>{Array.from({ length: 22 }, (_, i) => { const x = 20 + i * 38, h = i > 7 && i < 15 ? 330 : 270; return <path key={i} d={`M${x} ${FL + 2} L${x} ${FL - h} L${x + 7} ${FL - h - 16} L${x + 14} ${FL - h} L${x + 14} ${FL + 2} Z`} />; })}
      <rect x={10} y={FL - 80} width={850} height={12} /><rect x={10} y={FL - 200} width={850} height={12} /><rect x={310} y={FL - 130} width={210} height={150} fill="none" stroke={INK} strokeWidth={10} /></g>
    <rect x={398} y={FL - 150} width={34} height={28} rx={5} fill="#ecc27d" opacity={0.9} /><path d="M406 -150 a10 10 0 0 1 20 0" transform={`translate(0 ${FL})`} stroke="#ecc27d" strokeWidth={5} fill="none" opacity={0.9} />
    <Stamp text="MINGGU KEEMPAT" t={t} />
    <Fig x={230} y={FL + 10} s={1.2} dir={1} t={t} hat="peci" armF={[mix(20, 118, hand), mix(-150, -196, hand)]} holdF={h => <rect x={h[0] - 2} y={h[1] - 22} width={34} height={44} fill="#f1e6c6" transform={`translate(${hand > 0.9 ? 0 : 0} 0)`} opacity={t < 2.3 ? 1 : 0} />} />
    <Fig x={640} y={FL + 10} s={1.12} dir={-1} t={t} bun skirt="long" head={t > 2.4 ? 8 : 0} armF={[mix(24, 100, hand), mix(-150, -196, hand)]} holdF={h => <rect x={h[0] - 2} y={h[1] - 22} width={34} height={44} fill="#f1e6c6" opacity={t >= 2.3 ? 1 : 0} />} /></Cam>); };

// 5. dialog di teras
export const S5: React.FC<P> = ({ g: g0 = 0 }) => { const t = useT(), tk = A(g0 + t); const a = t < 3.06;
  return (<Cam z={1.05} ox={540} oy={900}><Bg gx={540} gy={780} gr={700} top="#150a05" mid="#80501f" bot="#c98a46" glow={flick(t)} />
    <rect x={0} y={0} width={W} height={150} fill={INK} /><rect x={0} y={150} width={34} height={1100} fill={INK} /><rect x={1046} y={150} width={34} height={1100} fill={INK} />
    <line x1={540} y1={150} x2={540} y2={330} stroke={INK} strokeWidth={5} /><path d="M520 340 Q540 300 560 340 L554 372 L526 372 Z" fill={INK} /><circle cx={540} cy={360} r={64 * flick(t)} fill="#ffe0a4" opacity={0.35} />
    <Ground y={FL} />
    <Fig x={300} y={FL} s={1.2} dir={1} t={t} walk={0} talk={a ? tk : 0} head={a ? Math.sin(t * 2) * 2 : 4} armF={a ? [78 + Math.sin(t * 3) * 14, -250 + Math.sin(t * 2.2) * 38] : [40, -180]} />
    <Fig x={780} y={FL} s={1.2} dir={-1} t={t} hat="peci" talk={a ? 0 : tk} head={a ? 0 : 6} lean={a ? 0 : -2} armF={a ? undefined : [60 + Math.sin(t * 2.5) * 8, -198 + Math.sin(t * 2) * 16]} /></Cam>); };

// 6. kamar jam 2: bau, lalu suara kain diseret
export const S6: React.FC = () => { const t = useT(); const cut = 8.2, post = t > cut + 0.5;
  const z = post ? mix(1.4, 1.5, clamp((t - cut) / 9, 0, 1)) : 1.0, dark = 0.92 * Math.sin(clamp((t - (cut - 0.7)) / 1.5, 0, 1) * Math.PI);
  const back = sm(t, 13.2, 14.2) * (1 - sm(t, 16.6, 17.4)), cloth = sm(t, 13.6, 16.2);
  const wx = (kk: number, i: number): V => { const p0: V = [660, 520 + i * 70], p1: V = [520, 560 + i * 60], p2: V = [640, 700 - i * 30], p3: V = [600, 800 + i * 10]; const u = 1 - kk; return [u * u * u * p0[0] + 3 * u * u * kk * p1[0] + 3 * u * kk * kk * p2[0] + kk * kk * kk * p3[0], u * u * u * p0[1] + 3 * u * u * kk * p1[1] + 3 * u * kk * kk * p2[1] + kk * kk * kk * p3[1] + Math.sin(kk * 14 + t * 3) * 10]; };
  const smell = sm(t, cut + 0.8, cut + 2);
  return (<g><Cam z={z} ox={560} oy={860}><Room t={t} bedX={40} bedW={700}>
    {t > cut + 0.8 && [0, 1, 2].map(i => <polyline key={i} points={Array.from({ length: 26 }, (_, j) => wx(j / 25, i).join(',')).join(' ')} fill="none" stroke="#2a1608" strokeWidth={5} opacity={0.4 * smell} strokeDasharray="22 14" strokeDashoffset={-t * 40} strokeLinecap="round" />)}
    {t > cut + 1.2 && Array.from({ length: 5 }, (_, i) => { const kk = ((t * 0.12 + i / 5) % 1), p = wx(kk, i % 3); return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${i * 40 + t * 30})`} opacity={Math.sin(kk * Math.PI) * smell}>{[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx={0} cy={-9} rx={5} ry={9} fill="#f6e8c6" transform={`rotate(${a})`} />)}<circle r={3.5} fill="#d9a24d" /></g>; })}
    <clipPath id="wc"><rect x={640} y={330} width={250} height={380} /></clipPath>
    <g clipPath="url(#wc)">{cloth > 0 && cloth < 1 && <path d={`M${mix(930, 600, cloth)} 330 L${mix(930, 600, cloth) + 50} 330 Q${mix(930, 600, cloth) + 30 + Math.sin(t * 6) * 8} 520 ${mix(930, 600, cloth) + 54} 710 L${mix(930, 600, cloth)} 710 Q${mix(930, 600, cloth) + 20} 520 ${mix(930, 600, cloth)} 330 Z`} fill="#f4eddb" />}</g>
    <Fig x={530} y={1120} s={1.5} dir={1} t={t} pose="sit" hat="peci" lean={back * -9 + (t > cut ? 3 : 0)} head={t < cut ? Math.sin(t * 0.9) * 3 : t < 13 ? -7 + Math.sin(t * 1.5) * 3 : back * 14 - 4} armF={[70, -150]} armB={[40, -134]} />
    <Stamp text="JAM 02.00" t={t} x={70} y={365} /></Room></Cam>
    <rect width={W} height={1300} fill="#000" opacity={dark} /></g>); };

// 7. malam ke-39: Wahyu menuju rumah Mbah Karto
export const S7: React.FC = () => { const t = useT(); const wx = mix(-60, 400, t / 5.1);
  const Bloom: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>{[-70, -40, -10, 20, 50, 80].map((a, i) => <ellipse key={i} cx={0} cy={-34} rx={14} ry={38} fill={INK} transform={`rotate(${a})`} />)}<path d="M-50 20 q50 30 100 0" stroke={INK} strokeWidth={8} fill="none" /></g>);
  return (<Cam z={1 + t * 0.004} ox={540} oy={1000}><Bg gx={660} gy={560} gr={700} top="#2b190b" mid="#a96a2c" bot="#dca25a" />
    <path d="M-20 420 Q260 380 420 220 Q560 90 760 60" stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M200 330 Q330 330 420 220" stroke={INK} strokeWidth={14} fill="none" />
    <Bloom x={420} y={236} s={1.1} /><Bloom x={640} y={96} s={0.9} /><Bloom x={170} y={380} s={0.8} />
    <Palm x={90} y={FL} s={1.0} t={t} /><Ground y={FL} />
    <g transform={`translate(820 ${FL}) scale(1.05)`}><path d="M-300 -150 L-190 -270 L190 -270 L300 -150 Z" fill={INK} /><path d="M-130 -270 L-70 -400 L70 -400 L130 -270 Z" fill={INK} /><rect x={-230} y={-160} width={460} height={160} fill={INK} /><rect x={80} y={-120} width={64} height={52} fill="#e2a85a" opacity={0.9} /></g>
    <Stamp text="MALAM KE-39" t={t} />
    <Fig x={wx} y={FL + 14} s={0.62} dir={1} t={t} walk={1.5} stride={0.8} hat="peci" lean={3} /></Cam>); };

// ───────── Mbah Karto ─────────
const Incense: React.FC<{ x: number; y: number; s?: number; t: number; h?: number }> = ({ x, y, s = 1, t, h = 470 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 0 L-20 -30 L20 -30 L34 0 Z" fill={INK} /><path d={`M0 -30 ${Array.from({ length: 24 }, (_, i) => `L${Math.sin(i * 0.6 + t * 1.4) * (3 + i * 0.5)} ${-30 - (i / 23) * h}`).join(' ')}`} stroke="#3a2210" strokeWidth={7} fill="none" opacity={0.55} strokeLinecap="round" /></g>);
const Mbah = (t: number, g: number, tk: number) => [
  <Fig key="w" x={300} y={FL + 10} s={1.5} dir={1} t={t} pose="kneel" hat="peci" talk={g === 0 || g === 2 ? tk : 0} head={g === 1 ? Math.sin(t * 2) * 2 : g === 2 ? 5 : 0} armF={g === 0 ? [80 + Math.sin(t * 2.6) * 14, -150 + Math.sin(t * 2.6) * 44] : g === 2 ? [86, -168 + Math.sin(t * 3) * 36] : [42, -110]} armB={[30, -92]} />,
  <Fig key="m" x={800} y={FL + 10} s={1.55} dir={-1} t={t} pose="kneel" hat="udeng" beard talk={g === 1 ? tk : 0} head={g === 0 ? 6 : 0} armF={g === 1 ? [112, -146] : [44, -108]} armB={[28, -92]} />];
export const S8: React.FC<P> = ({ g: g0 = 0 }) => { const t = useT(), tk = A(g0 + t); const g = t < 5.9 ? 0 : t < 8.1 ? 1 : 2;
  return (<Cam z={1 + t * 0.004} ox={540} oy={950}><Bg gx={540} gy={740} gr={760} top="#180c06" mid="#965c28" bot="#cf9850" glow={flick(t)} />
    <rect x={0} y={190} width={W} height={20} fill={INK} />{[150, 235].map(x => <g key={x}><line x1={x} y1={210} x2={x} y2={262} stroke={INK} strokeWidth={4} /><ellipse cx={x} cy={276} rx={10} ry={16} fill={INK} /></g>)}
    <rect x={970} y={210} width={110} height={1000} fill={INK} /><Ground y={FL} />
    <Incense x={540} y={FL + 2} t={t} />{Mbah(t, g, tk)}</Cam>); };

// 9. Mbah menegur: dekat
export const S9: React.FC<P> = ({ g: g0 = 0 }) => { const t = useT(), tk = A(g0 + t); const a = t < 2.3, b = t < 4.7;
  const arm: V = a ? [mix(30, 44, sm(t, 0, 0.5)), mix(-90, -150, sm(t, 0, 0.6)) - 100 + Math.sin(t * 3) * 14] : b ? [mix(60, 160, sm(t, 2.3, 2.9)), -150 + Math.sin(t * 5) * 5] : [150, -112 + Math.sin(t * 2) * 8];
  return (<Cam z={1 + t * 0.012} ox={520} oy={820}><Bg gx={520} gy={700} gr={800} top="#170b05" mid="#90561f" bot="#c98c45" glow={flick(t)} />
    <Ground y={FL} /><Incense x={900} y={FL + 2} t={t} h={600} />
    <Fig x={420} y={FL + 20} s={2.7} dir={1} t={t} pose="kneel" hat="udeng" beard talk={tk} lean={t > 4.7 ? sm(t, 4.7, 5.6) * 10 : 0} head={t > 4.7 ? 6 : 0} armF={arm} armB={[26, -96]} /></Cam>); };

// 10. Wahyu pulang, tanah basah di depan pintu
export const S10: React.FC = () => { const t = useT(); const wx = t < 3.0 ? mix(-80, 400, sm(t, 0, 3.0) * 0.6 + (t / 3.0) * 0.4) : 400, walking = t < 3.0, ring = sm(t, 3.7, 4.8);
  return (<Cam z={1 + t * 0.006} ox={560} oy={1000}><Bg gx={420} gy={700} top="#2a170a" mid="#a96a2c" bot="#d99d57" />
    <Banana x={110} y={FL} s={1.5} t={t} /><path d="M560 330 L1100 330 L1100 1190 L560 1190 Z" fill={INK} /><path d="M520 350 L700 240 L1100 240 L1100 350 Z" fill={INK} />
    <rect x={700} y={640} width={200} height={550} fill="#0c0705" stroke="#d9a15a" strokeWidth={4} /><rect x={560} y={1190} width={540} height={14} fill={INK} /><Ground y={FL + 14} />
    {[[630, 1236, 70], [790, 1262, 86], [930, 1232, 64]].map(([x, y, r], i) => <g key={i} opacity={ring * 0.8}><ellipse cx={x} cy={y} rx={r} ry={r * 0.24} fill="#090503" /><ellipse cx={x} cy={y} rx={r} ry={r * 0.24} fill="none" stroke="#c88a46" strokeWidth={3} /></g>)}
    <Stamp text="" t={t} />
    <Fig x={wx} y={FL + 8} s={1.25} dir={1} t={t} walk={walking ? 1.6 : 0} stride={0.9} lean={walking ? 3 : 7} head={walking ? 0 : 14 * sm(t, 3.0, 3.6)} /></Cam>); };

// 11. bekas dua lingkaran: sesuatu mendarat berulang kali
export const S11: React.FC = () => { const t = useT(); const rows = [[600, 0.5, 0], [710, 0.66, 0.4], [850, 0.86, 3.9], [1020, 1.12, 5.6], [1220, 1.5, 7.3]];
  const thump = rows.reduce((m, r) => { const d = t - r[2]; return d > 0 && d < 0.45 && r[2] > 3 ? Math.max(m, (1 - d / 0.45) * 12) : m; }, 0);
  return (<Cam z={1.02} ox={540} oy={900} dy={Math.sin(t * 70) * thump}><rect width={W} height={1300} fill="#1a0e07" /><Ground y={420} top="#2c1a0d" bot="#0a0604" />
    <rect x={0} y={0} width={W} height={330} fill={INK} /><rect x={300} y={70} width={470} height={190} fill="#d89c52" opacity={0.9} /><rect x={525} y={70} width={14} height={190} fill={INK} /><rect x={300} y={70} width={470} height={190} fill="none" stroke={INK} strokeWidth={12} />
    <rect x={0} y={330} width={W} height={46} fill="#e2a65a" opacity={0.55} />
    {rows.map(([y, k, t0], i) => { const a = sm(t, t0, t0 + 0.5), d = t - t0; return (<g key={i} opacity={a}>{[-1, 1].map(sd => <g key={sd}><ellipse cx={540 + sd * 100 * k} cy={y} rx={66 * k} ry={20 * k} fill="#0b0603" /><ellipse cx={540 + sd * 100 * k} cy={y} rx={66 * k} ry={20 * k} fill="none" stroke="#cf8e48" strokeWidth={4 * k} /><ellipse cx={540 + sd * 100 * k} cy={y + 3 * k} rx={50 * k} ry={13 * k} fill="none" stroke="#6b4423" strokeWidth={2.5 * k} opacity={0.7} /></g>)}
      {t0 > 3 && d > 0 && d < 0.9 && Array.from({ length: 12 }, (_, j) => { const an = (j / 12) * Math.PI * 2, rr = (20 + d * 150) * k; return <circle key={j} cx={540 + Math.cos(an) * rr * 2 + (j % 2 ? 100 * k : -100 * k)} cy={y + Math.sin(an) * rr * 0.4 - d * 40} r={(5 + rnd(j) * 5) * k} fill="#6b4423" opacity={(1 - d / 0.9) * 0.6} />; })}</g>); })}</Cam>); };

// 12. Wahyu berlari ke kamar, mengangkat bantal
export const S12: React.FC = () => { const t = useT(); const bx = 300, fx = t < 1.4 ? mix(-140, 300, sm(t, 0, 1.4) * 0.35 + (t / 1.4) * 0.65) : 300, run = t < 1.4, grab = sm(t, 1.5, 2.0), lift = sm(t, 2.0, 2.8);
  const pil: V = [bx + 70 + 120 + 0, 1090], hand: V = [mix(pil[0], 400 + 40, lift), mix(pil[1], 790, lift)];
  const tg: V = [((run ? 0 : mix(fx + 90, hand[0], 1)) - fx) / 1.5, (hand[1] - 1200) / 1.5];
  return (<Cam z={1.03} ox={540} oy={1000}><Room t={t} bedX={bx} bedW={680} pillow={false}>
    <g transform={`translate(${mix(pil[0], hand[0], lift)} ${mix(pil[1], hand[1], lift)}) rotate(${-lift * 22})`}><rect x={-120} y={-32} width={240} height={62} rx={30} fill={INK} /></g>
    <Fig x={fx} y={1200} s={1.5} dir={1} t={t} walk={run ? 3.0 : 0} stride={1.5} lean={run ? 14 : 16 - lift * 10} head={run ? 0 : 6} hat="peci" armF={run ? undefined : [Math.max(60, tg[0] + (hand[0] - hand[0])), tg[1]]} /></Room></Cam>); };

// 13. bantal terangkat: tali sudah tidak ada
export const S13: React.FC = () => { const t = useT(); const out = sm(t, 1.6, 3.2);
  return (<g><Cam z={1.18} ox={640} oy={900}><Room t={t} bedX={-100} bedW={1000} pillow={false}>
    <ellipse cx={590} cy={1128} rx={140} ry={12} fill="#6a4020" opacity={0.7} /><ellipse cx={590} cy={1124} rx={120} ry={8} fill="#e7b56c" opacity={0.28} />
    <g transform={`translate(${650 + Math.sin(t * 1.4) * 3} ${860 + Math.sin(t * 2) * 3}) rotate(-17)`}><rect x={-170} y={-44} width={340} height={92} rx={44} fill={INK} /></g>
    <BigArm sh={[1380, 430]} hand={[770 + Math.sin(t * 1.4) * 3, 820]} /></Room></Cam>
    <rect width={W} height={1300} fill="#000" opacity={out} /></g>); };

export const SCENES: React.FC<P>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13];
// [mulai(s), selesai(s)] dari WAV pengguna
export const SPAN: [number, number][] = [[0, 2.82], [2.82, 9.83], [9.83, 16.23], [16.23, 20.36], [20.36, 26.5], [26.5, 44.04], [44.04, 49.14], [49.14, 59.57], [59.57, 67.24], [67.24, 72.1], [72.1, 81.9], [81.9, 85.0], [85.0, 89.25]];
