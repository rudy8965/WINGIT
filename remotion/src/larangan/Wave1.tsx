import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import timings from '../bus/larangan.timings.json';
import { C, W, H, rnd, mix, sm, clamp, Sky, Forest, Mist, Grain, VignetteSvg } from '../jono/lib';
import { Walker } from '../pintu/Walker';
import { WoodWall, Floor, Clock, DoorIn, BoySit, Bed, House } from './parts';

export const FLOOR = 1590;
export const Frame: React.FC<{ z?: number; ox?: number; oy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z = 1, ox = 540, oy = 1000, dx = 0, dy = 0, children }) => (
  <AbsoluteFill><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><g transform={`translate(${dx} ${dy}) translate(${ox} ${oy}) scale(${z}) translate(${-ox} ${-oy})`}>{children}</g></svg></AbsoluteFill>);
export const useT = () => { const f = useCurrentFrame(), { fps } = useVideoConfig(); return { f, t: f / fps }; };

// Kamar Rian: dinding kayu, jendela berbulan, jam, pintu berpalang, lantai. Anak-anak = isi tambahan.
export const Room: React.FC<{ t: number; shake?: number; bar?: number; gap?: number; children?: React.ReactNode; clockM?: number; clockH?: number; noDoor?: boolean }> = ({ t, shake = 0, bar = 1, gap = 1, children, clockM = 0, clockH = 3, noDoor = false }) => (<g>
  <rect y={-600} width={W} height={H + 1200} fill="#07090b" /><g transform="translate(0 -230)">
  <WoodWall y={-600} h={FLOOR + 600} tone={0.9} /><rect width={W} height={FLOOR} fill="#0a1218" opacity={0.35} />
  <rect x={70} y={410} width={240} height={360} fill="#0b0705" /><rect x={82} y={422} width={216} height={336} fill="#25363f" /><rect x={82} y={422} width={216} height={336} fill="#bcd0d4" opacity={0.2} />
  <rect x={186} y={422} width={8} height={336} fill="#0b0705" /><rect x={82} y={586} width={216} height={8} fill="#0b0705" /><circle cx={230} cy={520} r={26} fill={C.moon} opacity={0.85} />
  <path d={`M82 758 L298 758 L560 ${FLOOR} L-60 ${FLOOR} Z`} fill="#9fb4ba" opacity={0.08} />
  <Clock x={420} y={500} r={62} t={t} h={clockH} m={clockM} />
  {!noDoor && <DoorIn x={690} y={FLOOR - 860} w={330} h={860} bar={bar} gap={gap} shake={shake} t={t} />}
  <Floor y={FLOOR} />
  {children}
</g></g>);

// L0 judul: rumah kayu di bawah bulan.
const L0: React.FC = () => { const { t } = useT(); return (<Frame z={1 + t * 0.01}><Sky mx={540} my={520} /><Forest off={0} base={1230} /><rect y={1230} width={W} height={H - 1230} fill="#080c0f" /><Mist t={t} y={1180} op={0.22} /><House x={540} y={1260} s={1.1} lit={1} door={0.6} t={t} /><Mist t={t + 5} y={1290} op={0.16} /></Frame>); };
// L1 desa terpencil: deretan rumah, warga membawa lampu, pintu-pintu menutup.
const L1: React.FC = () => { const { t } = useT(); const pan = mix(0, 760, clamp(t / 8.4, 0, 1)); return (<Frame><Sky mx={800} my={380} /><Forest off={-pan * 0.3} base={1180} /><rect y={1260} width={W} height={H - 1260} fill="#0a0f12" />
  <g transform={`translate(${-pan} 0)`}>{[0, 1, 2, 3].map(i => <House key={i} x={260 + i * 560} y={1290} s={0.82} lit={1 - sm(t, 3.6 + i * 1.1, 4.6 + i * 1.1) * 0.9} door={1 - sm(t, 3.4 + i * 1.1, 4.4 + i * 1.1)} t={t + i} />)}</g>
  <Mist t={t} y={1280} op={0.2} /><Walker x={mix(1300, -200, clamp(t / 8.4, 0, 1))} y={1560} s={0.8} t={t / 1.1} fl={0.9} /></Frame>); };
// L2 jangan membuka pintu jam 3: tangan memasang palang kayu di pintu.
const L2: React.FC = () => { const { t } = useT(); const bar = sm(t, 1.0, 2.8), w = 560, x0 = 250, y0 = 520, h = 1000; const tipX = x0 + w + 30 + (1 - bar) * -w * 0.9, by = y0 + h * 0.42 + 22;
  return (<Frame z={1 + t * 0.012}><rect width={W} height={H} fill="#07090b" /><WoodWall h={H} tone={0.8} />
    <g><rect x={x0 - 18} y={y0 - 18} width={w + 36} height={h + 18} fill="#1d140d" /><rect x={x0} y={y0} width={w} height={h} fill="#33241a" />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={x0 + i * (w / 7)} y={y0} width={4} height={h} fill="#000" opacity={0.4} />)}
      <rect x={x0 + w * 0.82} y={y0 + h * 0.5} width={24} height={100} rx={8} fill="#0f0a07" />
      <g transform={`translate(${(1 - bar) * -w * 0.9} 0)`}><rect x={x0 - 30} y={y0 + h * 0.42} width={w + 60} height={48} fill="#1a110b" /><rect x={x0 - 30} y={y0 + h * 0.42} width={w + 60} height={8} fill="#6a4d30" opacity={0.6} /></g>
      <path d={`M${tipX + 20} ${by} L${tipX + 320} ${by + 40} L${tipX + 520} ${by + 200} L1200 ${by + 260} L1200 ${by + 80} Z`} fill={C.ink} /><ellipse cx={tipX + 10} cy={by + 4} rx={30} ry={24} fill={C.ink} /></g>
    <Clock x={540} y={380} r={78} t={t} h={3} m={0} glow /></Frame>); };
// L3 yang mengetuk bukan manusia: bayangan tinggi di celah bawah pintu.
const L3: React.FC = () => { const { t } = useT(); const sw = Math.sin(t * 1.3) * 8; return (<Frame z={1.0 + t * 0.015} oy={1100}><Room t={t} bar={1} gap={1}>
  <path d={`M690 ${FLOOR} L1020 ${FLOOR} L1180 ${H} L520 ${H} Z`} fill="#cfd8d6" opacity={0.12} />
  <g opacity={0.85} transform={`translate(${sw} 0)`}><rect x={780} y={FLOOR + 4} width={22} height={300} fill="#020304" /><rect x={860} y={FLOOR + 4} width={22} height={300} fill="#020304" /></g>
  <Mist t={t} y={FLOOR + 20} op={0.3} /></Room></Frame>); };
// L4 Rian tidak percaya: duduk di tepi ranjang, menggeleng.
const L4: React.FC = () => { const { t } = useT(); const hd = Math.sin(t * 3.4) * 9 * sm(t, 0.4, 0.9) * (1 - sm(t, 2.6, 3.2)); return (<Frame z={1.05 + t * 0.01} ox={560} oy={1300}><Room t={t}><Bed x={-60} y={1510} t={t} /><BoySit x={470} y={1425} s={1.05} t={t} head={hd} lean={-4} /></Room></Frame>); };
// L5 tidur lalu mendengar ketukan: berbaring, kepala terangkat.
const L5: React.FC = () => { const { t } = useT(); return (<Frame z={1.04}><Room t={t}><Bed x={-60} y={1510} t={t} lying lift={sm(t, 4.6, 5.6)} /></Room></Frame>); };
// L6 TOK TOK TOK: pintu bergetar tiap ketukan.
const L6: React.FC = () => { const { t } = useT(); const k = [0.25, 1.15, 2.1].map(a => t > a ? Math.exp(-(t - a) * 9) : 0).reduce((a, b) => a + b, 0); return (<Frame dy={Math.sin(t * 70) * 5 * k} z={1.02}><Room t={t} shake={k} bar={1} gap={1}><Bed x={-60} y={1510} t={t} lying lift={1} />
  {[0.25, 1.15, 2.1].map((a, i) => t > a && <circle key={i} cx={860} cy={1100} r={(t - a) * 420} fill="none" stroke={C.cream} strokeWidth={4} opacity={Math.max(0, 0.5 - (t - a) * 0.6)} />)}</Room></Frame>); };
// L7 melihat jam dinding: Rian menoleh, lalu close jam 03.00 tepat.
const L7: React.FC = () => { const { t } = useT(); const close = sm(t, 1.5, 2.1); return (<AbsoluteFill>
  <AbsoluteFill style={{ opacity: 1 - close }}><Frame z={1.1} ox={420} oy={700}><Room t={t}><Bed x={-60} y={1510} t={t} /><BoySit x={470} y={1425} s={1.05} t={t} head={-sm(t, 0.2, 1) * 14} lean={4} /></Room></Frame></AbsoluteFill>
  <AbsoluteFill style={{ opacity: close }}><Frame><rect width={W} height={H} fill="#080a0c" /><WoodWall h={H} tone={0.6} /><Clock x={540} y={900} r={300} t={Math.floor(t)} h={3} m={0} glow /></Frame></AbsoluteFill></AbsoluteFill>); };
// L8 Siapa malam-malam begini?: Rian duduk tegak, menatap pintu.
const L8: React.FC = () => { const { t } = useT(); return (<Frame z={1.12} ox={600} oy={1200}><Room t={t}><Bed x={-60} y={1510} t={t} /><BoySit x={470} y={1425} s={1.05} t={t} head={4 * Math.sin(t * 5)} lean={12} /></Room></Frame>); };

export const SC = [L0, L1, L2, L3, L4, L5, L6, L7, L8];
export const FADE = 0.2;
export const LaranganWave1: React.FC<{ n?: number }> = ({ n = 9 }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps, items = timings.slice(0, n);
  const cur = items.findIndex((c, i) => t >= c.start && (t < c.end || i === items.length - 1)), c = items[Math.max(0, cur)], lf = t - c.start, dur = c.end - c.start;
  const sub = Math.min(1, lf / 0.25) * Math.min(1, (dur - lf) / 0.2 + 0.1);
  const wrap = (s: string): string[] => { const w = s.split(' '), o: string[] = []; let x = ''; for (const a of w) { if ((x + ' ' + a).trim().length > 44 && x) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o.length > 2 ? [o.slice(0, Math.ceil(o.length / 2)).join(' '), o.slice(Math.ceil(o.length / 2)).join(' ')] : o; };
  const isTitle = c.k === 't', tt = interpolate(t, [0.3, 1.2], [0, 1], { extrapolateRight: 'clamp' });
  return (<AbsoluteFill style={{ background: '#030405' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`}</style>
    {items.map((s, i) => { const from = Math.round((s.start - (i ? FADE : 0)) * fps), D = Math.round((s.end - s.start + (i ? FADE : 0)) * fps), S = SC[i];
      return (<Sequence key={i} from={from} durationInFrames={D}><Fade fps={fps}><S /></Fade></Sequence>); })}
    <svg width={W} height={H} style={{ position: 'absolute' }}><VignetteSvg /></svg>
    <Grain f={f} />
    {isTitle ? (<div style={{ position: 'absolute', top: 640, width: '100%', textAlign: 'center', opacity: tt, fontFamily: 'Crimson', color: '#efe3c6', textShadow: '0 4px 24px #000' }}>
      <div style={{ fontSize: 76, letterSpacing: 6, lineHeight: 1.15 }}>LARANGAN MEMBUKA<br />PINTU JAM 3 PAGI</div><div style={{ marginTop: 40, fontSize: 38, letterSpacing: 14, color: '#b9ab8a' }}>EPISODE 1</div></div>) : (<>
      <div style={{ position: 'absolute', top: 64, width: '100%', textAlign: 'center', fontFamily: 'Crimson', color: '#b9ab8a', fontSize: 30, letterSpacing: 7, opacity: 0.85 }}>LARANGAN MEMBUKA PINTU JAM 3 PAGI · EPISODE 1</div>
      <div style={{ position: 'absolute', top: 1380, height: 540, width: '100%', background: 'linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.75) 45%)' }} />
      <div style={{ position: 'absolute', top: 1600, width: '100%', textAlign: 'center', opacity: sub, padding: '0 36px', boxSizing: 'border-box' }}>
        {wrap(c.text).map((l, i) => <div key={i} style={{ fontFamily: 'Crimson', fontSize: 38, lineHeight: 1.25, color: c.k === 'd' ? C.amber : '#f1e8d0', textShadow: '0 2px 10px #000' }}>{l}</div>)}</div></>)}
    <Audio src={staticFile('larangan.wav')} endAt={Math.round(items[items.length - 1].end * fps)} />
  </AbsoluteFill>);
};
export const Fade: React.FC<{ fps: number; children: React.ReactNode }> = ({ fps, children }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: interpolate(f, [0, FADE * fps], [0, 1], { extrapolateRight: 'clamp' }) }}>{children}</AbsoluteFill>; };
