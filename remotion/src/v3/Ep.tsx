import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import timings from '../../../docs/timings-desa-magrib.json';
import rows from './rows.json';
import { W, H, cl, sm, mix, sn, R } from './base';
import { SETS } from './registry';
import { DRESS, Cam } from './dress';

export const V3_DUR = 611.2;
type TT = { wt: [number, number][]; start: number; end: number; text: string; speaker: string; speech: [number, number] };
const T = timings as unknown as TT[];
const tAt = (a: TT, f: number) => { const w = a.wt; if (f <= 0) return w[0][1]; for (let j = 1; j < w.length; j++) if (f <= w[j][0]) { const u = (f - w[j - 1][0]) / Math.max(1e-6, w[j][0] - w[j - 1][0]); return mix(w[j - 1][1], w[j][1], u); } return w[w.length - 1][1]; };
const sA = (k: number) => { const i = Math.min(T.length - 1, Math.floor(k)), a = T[i], f = k - i; return f < 1e-6 ? a.start : tAt(a, f); };
type Row = { no: number; k: number; idx: number; n: number; set: string; cam: string; isi: string };
const ROWS = rows as Row[];
const SPAN: [number, number][] = ROWS.map((r) => [sA(r.k + r.idx / r.n), r.k + (r.idx + 1) / r.n >= T.length ? 607.91 : sA(r.k + (r.idx + 1) / r.n)]);
// Hasil ukur referensi: zoom linear terhadap waktu; ~25% shot statis, tipikal 1-3 persen per detik, sesekali cepat (8 persen per detik)
const RATES = [0, 0.6, 1.2, 2.4, 3.1, 2.4, 1.5, 4.2, 0.6, 2.8, 0, 1.9];
const camOf = (r: Row, dur: number): Cam => {
  const u = r.cam.toUpperCase(), sg = u.startsWith('DO') ? -1 : 1;
  let rate = RATES[Math.floor(R(r.no, 7) * RATES.length)];
  if (u.startsWith('DI') || u.startsWith('DO')) rate = Math.max(rate, 1.2); if (u.startsWith('CU')) rate = Math.max(rate, 1.5); if (u.startsWith('STATIK')) rate = Math.min(rate, 0.6);
  const tot = Math.min(0.16, (rate / 100) * dur);
  let c: Cam = { z: sg > 0 ? [1, 1 + tot] : [1 + tot, 1], f: [540, 1000], pan: [0, 0, 0, 0], ease: 'lin' };
  if (u.startsWith('PAN')) { const d = u.includes('KIRI') ? -1 : 1; c = { ...c, z: [1.08, 1.08 + tot * 0.5], pan: [-d * 100, 0, d * 100, 0] }; }
  else if (u.startsWith('TILT')) { const d = u.includes('NAIK') ? -1 : 1; c = { ...c, z: [1.08, 1.08 + tot * 0.5], pan: [0, -d * 90, 0, d * 90] }; }
  const dr = DRESS[r.no]?.cam; return { ...c, ...(dr ?? {}) } as Cam;
};
const TD = (r: Row) => (r.cam.toUpperCase().includes('FADE') ? 0.8 : 0.2);

const ShotView: React.FC<{ r: Row; t: number; a: number; b: number }> = ({ r, t, a, b }) => {
  const p = (t - a) / Math.max(0.1, b - a), c = camOf(r, b - a), e = c.ease === 'lin' ? cl(p, -0.1, 1.1) : sm(p), dr = DRESS[r.no]?.o ?? {};
  const o: Record<string, any> = { ...dr, _p: cl(p) }; for (const k of Object.keys(dr)) if (k.endsWith('R') && Array.isArray(dr[k])) o[k.slice(0, -1)] = mix(dr[k][0], dr[k][1], cl(p));
  const z = mix(c.z[0], c.z[1], e), fx = c.f[0], fy = c.f[1], cx = mix(c.pan[0], c.pan[2], e) + 2.5 * sn(t * 0.6 + r.no), cy = mix(c.pan[1], c.pan[3], e) + 2 * sn(t * 0.5 + r.no * 2);
  const Set = SETS[r.set] ?? SETS.S01;
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute' }}><g transform={`translate(${fx} ${fy}) scale(${z}) translate(${-fx} ${-fy}) translate(${-cx / z} ${-cy / z})`}><Set t={t} o={o} /></g></svg>);
};
const LABELS: Record<string, string> = { Jatmiko: 'JATMIKO', Nenek: 'NENEK WARUNG', Petugas: 'PETUGAS', Suara: 'SUARA', Perempuan: 'PEREMPUAN' };
const wrap = (s: string): string[] => { if (s.length <= 34) return [s]; const w = s.split(' '), tgt = s.length / 2; let x = ''; const o: string[] = []; for (const a of w) { if (x && (x + ' ' + a).length > tgt + 4 && o.length < 1) { o.push(x); x = a; } else x = x ? x + ' ' + a : a; } o.push(x); return o; };
const chunks = (s: string): string[] => { if (s.length <= 72) return [s]; const out: string[] = []; let rest = s; while (rest.length > 72) { let cut = -1; for (const m of rest.matchAll(/[.,;:…!?] /g)) { const i = (m.index ?? 0) + 1; if (i >= 24 && i <= 72) cut = i; } if (cut < 0) { cut = rest.lastIndexOf(' ', 60); if (cut < 0) cut = 60; } out.push(rest.slice(0, cut).trim()); rest = rest.slice(cut).trim(); } if (rest) out.push(rest); return out; };
const cue = (c: TT, t: number) => { const ps = chunks(c.text), tot = ps.reduce((a, b) => a + b.length, 0), a0 = c.speech[0] - 0.15, a1 = c.speech[1] + 0.4; const ct = (acc: number) => (acc <= 0 ? a0 : tAt(c, acc / tot) - 0.05); let acc = 0, idx = 0; for (let i = 0; i < ps.length; i++) { if (t >= ct(acc)) idx = i; acc += ps[i].length; } const pre = ps.slice(0, idx).reduce((a, b) => a + b.length, 0), st = ct(pre), en = idx === ps.length - 1 ? a1 : ct(pre + ps[idx].length); return { text: ps[idx], op: cl((t - st) / 0.18) * cl((en - t) / 0.18) * (idx === ps.length - 1 ? cl((a1 - t) / 0.2) : 1) }; };

export const DesaV3: React.FC = () => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps;
  const ci = Math.max(0, T.findIndex((c, i) => t >= c.start && (t < c.end || i === T.length - 1))), c = T[ci];
  const act: { i: number; a: number; b: number; ws: number; we: number }[] = [];
  ROWS.forEach((r, i) => { const [a, b] = SPAN[i], dIn = i ? TD(r) : 0, dOut = ROWS[i + 1] ? TD(ROWS[i + 1]) : 0, ws = a - dIn / 2, we = b + dOut / 2; if (t >= ws - 0.05 && t < we + 0.05) act.push({ i, a, b, ws, we }); });
  const cu = cue(c, t), dlg = c.speaker !== 'Narator', ghost = c.speaker === 'Suara' || c.speaker === 'Perempuan';
  return (<AbsoluteFill style={{ background: '#030201' }}>
    <style>{`@font-face{font-family:'Alg';src:url(${staticFile('fonts/AlegreyaSans-500.woff2')});}@font-face{font-family:'Lora';src:url(${staticFile('fonts/Lora-Variable.ttf')});font-weight:400 700;}`}</style>
    {act.map(({ i, a, b, ws, we }) => { const r = ROWS[i], d = i ? TD(r) : 0, nx = ROWS[i + 1], dn = nx ? TD(nx) : 0; let op = d ? sm(cl((t - (a - d / 2)) / d)) : 1; if (dn) op *= nx.cam.toUpperCase().includes('FADE') ? 1 - sm(cl((t - (b - dn / 2)) / (dn / 2))) : 1;
      return (<Sequence key={i} from={Math.max(0, Math.round(ws * fps))} durationInFrames={Math.max(1, Math.round((we - ws) * fps) + 2)}><AbsoluteFill style={{ opacity: r.cam.toUpperCase().includes('FADE') ? sm(cl((t - a) / (d / 2))) * (nx && nx.cam.toUpperCase().includes('FADE') ? 1 - sm(cl((t - (b - dn / 2)) / (dn / 2))) : 1) : op }}><ShotView r={r} t={t} a={a} b={b} /></AbsoluteFill></Sequence>); })}
    <svg width={W} height={H} style={{ position: 'absolute', pointerEvents: 'none' }}>
      <defs>
        <linearGradient id="lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#030201" stopOpacity="0.5" /><stop offset="0.1" stopColor="#030201" stopOpacity="0" /><stop offset="0.7" stopColor="#030201" stopOpacity="0" /><stop offset="0.82" stopColor="#030201" stopOpacity="0.9" /><stop offset="0.9" stopColor="#030201" /></linearGradient>
        <filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(f / 6) % 997} /><feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0.9 0 0 0 -0.25" /></filter>
        <radialGradient id="vg" cx="50%" cy="45%" r="75%"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#020101" stopOpacity="0.42" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#vg)" /><rect width={W} height={H} fill="url(#lt)" />
      <rect width={W} height={H} filter="url(#gr)" opacity={0.2} style={{ mixBlendMode: 'overlay' }} />
      {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(R(i, 1) * W + 9 * t * (0.4 + R(i, 5))) % W} cy={(R(i, 2) * 1450 - 8 * t * (0.3 + R(i, 6)) + 1450) % 1450} r={0.9 + R(i, 3) * 1.4} fill="#ffd9a0" opacity={0.12 + 0.25 * R(i, 4)} />)}
      <text x={W / 2} y={136} textAnchor="middle" fontFamily="Alg" fontSize={41} letterSpacing={5} fill="#CEAC7C" opacity={0.9}>DESA YANG HILANG SETELAH MAGRIB</text>
    </svg>
    <div style={{ position: 'absolute', top: 1440, transform: 'translateY(-50%)', width: '100%', textAlign: 'center', opacity: cu.op * (t > 608.4 ? 0 : 1) }}>
      {dlg && !ghost && LABELS[c.speaker] && <div style={{ fontFamily: 'Lora', fontSize: 20, letterSpacing: 6, color: '#EAA04E', marginBottom: 6 }}>{LABELS[c.speaker]}</div>}
      {wrap(cu.text).map((l, i) => <div key={i} style={{ fontFamily: 'Alg', fontSize: 52, lineHeight: 1.25, color: dlg && !ghost ? '#EAA04E' : '#F6EEE0', fontStyle: ghost ? 'italic' : 'normal', textShadow: '0 2px 8px rgba(0,0,0,0.85)' }}>{l}</div>)}
    </div>
    <Audio src={staticFile('desa-magrib.wav')} />
  </AbsoluteFill>);
};
