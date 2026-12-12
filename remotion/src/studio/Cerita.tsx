import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Cerita, Kam, Shot } from './tipe';
import { rapikan } from './waktu';

// Mesin video umum, diturunkan dari Desa V3 (gaya referensi kelir): shot per frasa narasi, kamera hasil ukur referensi,
// crossfade pendek, subtitle kalimat utuh maksimal 2 baris, grain, vinyet, debu melayang, judul di atas.
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sm = (u: number) => { const x = cl(u); return x * x * (3 - 2 * x); };
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const R = (a: number, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + 11.3) * 43758.5453; return x - Math.floor(x); };

type K = ReturnType<typeof rapikan>[number];
const tAt = (a: K, f: number) => { const w = a.wt; if (f <= 0) return w[0][1]; for (let j = 1; j < w.length; j++) if (f <= w[j][0]) { const u = (f - w[j - 1][0]) / Math.max(1e-6, w[j][0] - w[j - 1][0]); return mix(w[j - 1][1], w[j][1], u); } return w[w.length - 1][1]; };

/** rentang waktu [a, b] tiap shot: kalimat k dibagi ke shot-shotnya menurut bobot, mengikuti waktu kata */
export const rentangShot = (c: Cerita) => {
  const T = rapikan(c.kalimat), sA = (x: number) => { const i = Math.min(T.length - 1, Math.floor(x)), f = x - i; return f < 1e-6 ? T[i].start : tAt(T[i], f); };
  const akhir = T[T.length - 1].end + (c.ekor ?? 1.2);
  const pos: number[] = []; const per: Record<number, Shot[]> = {}; c.shots.forEach((s) => (per[s.k] ??= []).push(s));
  c.shots.forEach((s) => { const grp = per[s.k], tot = grp.reduce((a, g) => a + (g.b ?? 1), 0); let acc = 0; for (const g of grp) { if (g === s) break; acc += g.b ?? 1; } pos.push(s.k + acc / tot); });
  return c.shots.map((s, i) => { const a = i === 0 ? 0 : sA(pos[i]), nx = pos[i + 1]; const b = nx === undefined ? akhir : nx >= T.length ? akhir : sA(nx); return [a, b] as [number, number]; });
};
export const durasiCerita = (c: Cerita) => { const T = rapikan(c.kalimat); return T[T.length - 1].end + (c.ekor ?? 1.2); };

// Hasil ukur referensi: zoom linear terhadap waktu; ±25% shot statis, tipikal 1-3%/detik, sesekali cepat.
const RATES = [0, 0.6, 1.2, 2.4, 3.1, 2.4, 1.5, 4.2, 0.6, 2.8, 0, 1.9];
const kamOf = (s: Shot, no: number, dur: number, W: number, H: number): Kam => {
  const u = s.cam.toUpperCase(), sg = u.startsWith('DO') ? -1 : 1;
  let rate = RATES[Math.floor(R(no + 1, 7) * RATES.length)];
  if (u.startsWith('DI') || u.startsWith('DO') || u.startsWith('WIDE')) rate = Math.max(rate, 1.2); if (u.startsWith('CU')) rate = Math.max(rate, 1.5); if (u.startsWith('STATIK')) rate = Math.min(rate, 0.6);
  const tot = Math.min(0.16, (rate / 100) * dur), fx = W / 2, fy = H * 0.52;
  let c: Kam = { z: sg > 0 ? [1, 1 + tot] : [1 + tot, 1], f: [fx, fy], pan: [0, 0, 0, 0], ease: 'lin' };
  if (u.startsWith('PAN')) { const d = u.includes('KIRI') ? -1 : 1; c = { ...c, z: [1.08, 1.08 + tot * 0.5], pan: [-d * W * 0.09, 0, d * W * 0.09, 0] }; }
  else if (u.startsWith('TILT')) { const d = u.includes('NAIK') ? -1 : 1; c = { ...c, z: [1.08, 1.08 + tot * 0.5], pan: [0, -d * H * 0.047, 0, d * H * 0.047] }; }
  return { ...c, ...(s.kam ?? {}) } as Kam;
};
const fade = (s?: Shot) => (s && s.cam.toUpperCase().includes('FADE') ? 0.8 : 0.2);

const ShotView: React.FC<{ c: Cerita; i: number; t: number; a: number; b: number; W: number; H: number }> = ({ c, i, t, a, b, W, H }) => {
  const s = c.shots[i], p = (t - a) / Math.max(0.1, b - a), k = kamOf(s, i, b - a, W, H), e = k.ease === 'lin' ? cl(p, -0.1, 1.1) : sm(p), dr = s.o ?? {};
  const o: Record<string, any> = { ...dr, _p: cl(p), _dur: b - a }; for (const key of Object.keys(dr)) if (key.endsWith('R') && Array.isArray(dr[key])) o[key.slice(0, -1)] = mix(dr[key][0], dr[key][1], cl(p));
  const z = mix(k.z[0], k.z[1], e), [fx, fy] = k.f, cx = mix(k.pan[0], k.pan[2], e) + 2.5 * Math.sin(t * 0.6 + i), cy = mix(k.pan[1], k.pan[3], e) + 2 * Math.sin(t * 0.5 + i * 2);
  const Set = c.sets[s.set];
  if (!Set) return <AbsoluteFill style={{ background: '#300', color: '#fff', fontSize: 40, padding: 60 }}>Set "{s.set}" belum ada (shot {i + 1})</AbsoluteFill>;
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute' }}><g transform={`translate(${fx} ${fy}) scale(${z}) translate(${-fx} ${-fy}) translate(${-cx / z} ${-cy / z})`}><Set t={t} o={o} /></g></svg>);
};

/** pecah teks panjang jadi potongan ≤72 huruf di tanda baca; tiap potongan dibungkus ≤2 baris */
const potong = (s: string, maks = 72): string[] => { if (s.length <= maks) return [s]; const out: string[] = []; let rest = s; while (rest.length > maks) { let cut = -1; for (const m of rest.matchAll(/[.,;:…!?] /g)) { const i = (m.index ?? 0) + 1; if (i >= 24 && i <= maks) cut = i; } if (cut < 0) { cut = rest.lastIndexOf(' ', maks - 12); if (cut < 0) cut = maks - 12; } out.push(rest.slice(0, cut).trim()); rest = rest.slice(cut).trim(); } if (rest) out.push(rest); return out; };
const bungkus = (s: string, lebar: number): string[] => { if (s.length <= lebar) return [s]; const w = s.split(' '), tgt = s.length / 2; let x = ''; const o: string[] = []; for (const a of w) { if (x && (x + ' ' + a).length > tgt + 4 && o.length < 1) { o.push(x); x = a; } else x = x ? x + ' ' + a : a; } o.push(x); return o; };
const cue = (c: K, t: number) => { const ps = potong(c.text), tot = ps.reduce((a, b) => a + b.length, 0), a0 = c.speech[0] - 0.15, a1 = c.speech[1] + 0.4; const ct = (acc: number) => (acc <= 0 ? a0 : tAt(c, acc / tot) - 0.05); let acc = 0, idx = 0; for (let i = 0; i < ps.length; i++) { if (t >= ct(acc)) idx = i; acc += ps[i].length; } const pre = ps.slice(0, idx).reduce((a, b) => a + b.length, 0), st = ct(pre), en = idx === ps.length - 1 ? a1 : ct(pre + ps[idx].length); return { text: ps[idx], op: cl((t - st) / 0.18) * cl((en - t) / 0.18) * (idx === ps.length - 1 ? cl((a1 - t) / 0.2) : 1) }; };

export const CeritaVideo: React.FC<{ c: Cerita }> = ({ c }) => {
  const { fps, width: W, height: H } = useVideoConfig(), f = useCurrentFrame(), t = f / fps, tegak = H > W, u = H / 1920;
  const T = rapikan(c.kalimat), SPAN = rentangShot(c), akhir = durasiCerita(c);
  const ci = Math.max(0, T.findIndex((k, i) => t >= k.start && (t < k.end || i === T.length - 1))), k = T[ci];
  const cu = cue(k, t), dlg = k.speaker !== 'Narator', gaib = (c.gaib ?? ['Suara']).includes(k.speaker);
  const act: { i: number; a: number; b: number; ws: number; we: number }[] = [];
  c.shots.forEach((s, i) => { const [a, b] = SPAN[i], dIn = i ? fade(s) : 0, dOut = c.shots[i + 1] ? fade(c.shots[i + 1]) : 0, ws = a - dIn / 2, we = b + dOut / 2; if (t >= ws - 0.05 && t < we + 0.05) act.push({ i, a, b, ws, we }); });
  const subY = tegak ? 1440 * u : H * 0.86, fs = tegak ? 52 * u : 44 * (H / 1080), lebar = tegak ? 34 : 56;
  return (<AbsoluteFill style={{ background: '#030201' }}>
    <style>{`@font-face{font-family:'Alg';src:url(${staticFile('fonts/AlegreyaSans-500.woff2')});}@font-face{font-family:'Lora';src:url(${staticFile('fonts/Lora-Variable.ttf')});font-weight:400 700;}@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
    {act.map(({ i, a, b, ws, we }) => {
      const s = c.shots[i], nx = c.shots[i + 1], d = i ? fade(s) : 0, dn = nx ? fade(nx) : 0;
      let op = d ? sm(cl((t - (a - d / 2)) / d)) : 1; if (nx && nx.cam.toUpperCase().includes('FADE')) op *= 1 - sm(cl((t - (b - dn / 2)) / (dn / 2)));
      return (<Sequence key={i} from={Math.max(0, Math.round(ws * fps))} durationInFrames={Math.max(1, Math.round((we - ws) * fps) + 2)}><AbsoluteFill style={{ opacity: op }}><ShotView c={c} i={i} t={t} a={a} b={b} W={W} H={H} /></AbsoluteFill></Sequence>);
    })}
    <svg width={W} height={H} style={{ position: 'absolute', pointerEvents: 'none' }}>
      <defs>
        <linearGradient id="st-lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#030201" stopOpacity="0.5" /><stop offset="0.1" stopColor="#030201" stopOpacity="0" /><stop offset={tegak ? 0.7 : 0.78} stopColor="#030201" stopOpacity="0" /><stop offset={tegak ? 0.82 : 0.95} stopColor="#030201" stopOpacity={tegak ? 0.9 : 0.6} /><stop offset={tegak ? 0.9 : 1} stopColor="#030201" stopOpacity={tegak ? 1 : 0.7} /></linearGradient>
        <filter id="st-gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(f / 6) % 997} /><feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0.9 0 0 0 -0.25" /></filter>
        <radialGradient id="st-vg" cx="50%" cy="45%" r="75%"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#020101" stopOpacity="0.42" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#st-vg)" /><rect width={W} height={H} fill="url(#st-lt)" />
      <rect width={W} height={H} filter="url(#st-gr)" opacity={0.2} style={{ mixBlendMode: 'overlay' }} />
      {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(R(i, 1) * W + 9 * t * (0.4 + R(i, 5))) % W} cy={(R(i, 2) * H * 0.75 - 8 * t * (0.3 + R(i, 6)) + H * 0.75) % (H * 0.75)} r={(0.9 + R(i, 3) * 1.4) * u} fill="#ffd9a0" opacity={0.12 + 0.25 * R(i, 4)} />)}
      {c.judulAtas !== false && <g opacity={0.92 * cl(t / 0.8)}>
        <text x={W / 2} y={tegak ? 130 * u : 66 * (H / 1080)} textAnchor="middle" fontFamily="SE" fontSize={tegak ? 40 * u : 30 * (H / 1080)} letterSpacing={4} fill="#E3CFA8">{c.judul.toUpperCase()}</text>
        {c.bagian && <g><line x1={W / 2 - 120 * u} x2={W / 2 - 46 * u} y1={(tegak ? 176 : 100) * u} y2={(tegak ? 176 : 100) * u} stroke="#E3CFA8" strokeWidth={1.5} opacity={0.5} /><line x1={W / 2 + 46 * u} x2={W / 2 + 120 * u} y1={(tegak ? 176 : 100) * u} y2={(tegak ? 176 : 100) * u} stroke="#E3CFA8" strokeWidth={1.5} opacity={0.5} />
          <text x={W / 2} y={(tegak ? 184 : 108) * u} textAnchor="middle" fontFamily="SE" fontSize={(tegak ? 24 : 20) * u} letterSpacing={3} fill="#E3CFA8" opacity={0.75}>{c.bagian.toUpperCase()}</text></g>}
      </g>}
      {c.penutup && t > akhir - (c.ekor ?? 1.2) + 0.2 && <text x={W / 2} y={subY} textAnchor="middle" dominantBaseline="middle" fontFamily="SE" fontSize={46 * u} letterSpacing={6} fill="#E3CFA8" opacity={cl((t - (akhir - (c.ekor ?? 1.2) + 0.2)) / 0.6)}>{c.penutup.toUpperCase()}</text>}
    </svg>
    <div style={{ position: 'absolute', top: subY, transform: 'translateY(-50%)', width: '100%', textAlign: 'center', opacity: cu.op * (t > akhir - 0.6 ? 0 : 1) }}>
      {dlg && !gaib && c.label?.[k.speaker] && <div style={{ fontFamily: 'SE', fontSize: 22 * u, letterSpacing: 6, color: '#EAA04E', marginBottom: 6 }}>{c.label[k.speaker]}</div>}
      {bungkus(cu.text, lebar).map((l, i) => <div key={i} style={{ fontFamily: 'Alg', fontSize: fs, lineHeight: 1.25, color: dlg && !gaib ? '#EAA04E' : '#F6EEE0', fontStyle: gaib ? 'italic' : 'normal', textShadow: '0 2px 8px rgba(0,0,0,0.85)' }}>{l}</div>)}
    </div>
    {c.audio && <Audio src={staticFile(c.audio)} />}
  </AbsoluteFill>);
};
