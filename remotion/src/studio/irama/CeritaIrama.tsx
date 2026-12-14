import React, { useMemo } from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Kalimat } from '../tipe';
import { rapikan } from '../waktu';
import { garisWaktu, type CeritaIrama, type GarisWaktu, type RentangShot } from './irama';
import { gerakDariKode, poseKamera, transformKamera, zoomAman, type Gerak } from './kamera';

// MESIN VIDEO DENGAN RITME DAN GERAK KAMERA (untuk video sesudah Pak Sastro). File baru; Cerita.tsx lama tidak diubah.
// Sama gayanya dengan mesin lama (subtitle 2 baris, grain, vinyet, debu, judul), ditambah:
//  - garis waktu dari irama.ts: shot ditahan, shot diam di jeda narasi, potongan cepat, hening sebelum kejutan
//  - gerak kamera per shot dari kamera.ts, zoom aman supaya tepi gambar tidak pernah terlihat
//  - potongan keras saat kejutan, kilat cahaya sesaat, vinyet merapat saat hening
// Seluruh gambar satu SVG (subtitle juga), jadi pratinjau tanpa Chrome dan render Remotion memberi gambar yang sama.
// Trek audio (c.audio) harus VO yang SUDAH disisipi jeda + suara latar: lihat scripts/irama/README.md.

const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sm = (u: number) => { const x = cl(u); return x * x * (3 - 2 * x); };
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const R = (a: number, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + 11.3) * 43758.5453; return x - Math.floor(x); };

type K = ReturnType<typeof rapikan>[number];
const tAt = (a: K, f: number) => { const w = a.wt; if (f <= 0) return w[0][1]; for (let j = 1; j < w.length; j++) if (f <= w[j][0]) { const u = (f - w[j - 1][0]) / Math.max(1e-6, w[j][0] - w[j - 1][0]); return mix(w[j - 1][1], w[j][1], u); } return w[w.length - 1][1]; };
const potongTeks = (s: string, maks = 72): string[] => { if (s.length <= maks) return [s]; const out: string[] = []; let rest = s; while (rest.length > maks) { let cut = -1; for (const m of rest.matchAll(/[.,;:…!?] /g)) { const i = (m.index ?? 0) + 1; if (i >= 24 && i <= maks) cut = i; } if (cut < 0) { cut = rest.lastIndexOf(' ', maks - 12); if (cut < 0) cut = maks - 12; } out.push(rest.slice(0, cut).trim()); rest = rest.slice(cut).trim(); } if (rest) out.push(rest); return out; };
const bungkus = (s: string, lebar: number): string[] => { if (s.length <= lebar) return [s]; const w = s.split(' '), tgt = s.length / 2; let x = ''; const o: string[] = []; for (const a of w) { if (x && (x + ' ' + a).length > tgt + 4 && o.length < 1) { o.push(x); x = a; } else x = x ? x + ' ' + a : a; } o.push(x); return o; };
const cue = (c: K, t: number) => { const ps = potongTeks(c.text), tot = ps.reduce((a, b) => a + b.length, 0), a0 = c.speech[0] - 0.15, a1 = c.speech[1] + 0.4; const ct = (acc: number) => (acc <= 0 ? a0 : tAt(c, acc / tot) - 0.05); let acc = 0, idx = 0; for (let i = 0; i < ps.length; i++) { if (t >= ct(acc)) idx = i; acc += ps[i].length; } const pre = ps.slice(0, idx).reduce((a, b) => a + b.length, 0), st = ct(pre), en = idx === ps.length - 1 ? a1 : ct(pre + ps[idx].length); return { text: ps[idx], op: cl((t - st) / 0.18) * cl((en - t) / 0.18) * (idx === ps.length - 1 ? cl((a1 - t) / 0.2) : 1) }; };

const cacheAman = new Map<string, number>();
/** gerak kamera akhir satu shot: gerak storyboard (atau dari kode cam) + getar dan hentak bila kejut */
export const gerakShot = (c: CeritaIrama, r: RentangShot, W: number, H: number): Gerak[] => {
  const s = c.shots[r.no - 1], g = s.gerak ?? gerakDariKode(s.cam, r.b - r.a, W, H);
  if (!s.kejut) return g;
  const ada = (j: Gerak['jenis']) => g.some((x) => x.jenis === j);
  return [...g, ...(ada('getar') ? [] : [{ jenis: 'getar', pada: 0, kuat: 14 } as Gerak]), ...(ada('hentak') ? [] : [{ jenis: 'hentak', pada: 0, z: 0.05 } as Gerak])];
};

const ShotGambar: React.FC<{ c: CeritaIrama; r: RentangShot; t: number; W: number; H: number }> = ({ c, r, t, W, H }) => {
  const s = c.shots[r.no - 1], dur = Math.max(0.1, r.b - r.a), ts = t - r.a, p = cl(ts / dur), dr = s.o ?? {};
  const o: Record<string, any> = { ...dr, _p: p, _dur: dur, _ts: ts };
  for (const key of Object.keys(dr)) if (key.endsWith('R') && Array.isArray(dr[key])) o[key.slice(0, -1)] = mix(dr[key][0], dr[key][1], p);
  const g = gerakShot(c, r, W, H), kunci = `${c.id}|${r.no}|${dur.toFixed(3)}`;
  if (!cacheAman.has(kunci)) cacheAman.set(kunci, zoomAman(g, dur, W, H));
  const q = poseKamera(g, cl(ts, 0, dur), dur, W, H), Set = c.sets[s.set];
  if (!Set) return <text x={60} y={200} fill="#fff" fontSize={40}>Set "{s.set}" belum ada (shot {r.no})</text>;
  return <g transform={transformKamera(q, W, H, cacheAman.get(kunci))}><Set t={t} o={o} /></g>;
};

/** satu frame utuh (SVG murni) pada detik t */
export const BingkaiIrama: React.FC<{ c: CeritaIrama; g: GarisWaktu; t: number; W: number; H: number; frame?: number }> = ({ c, g, t, W, H, frame = 0 }) => {
  const tegak = H > W, u = H / 1920, T = rapikan(g.kalimat as Kalimat[]);
  const ci = Math.max(0, T.findIndex((k, i) => t >= k.start && (t < k.end || i === T.length - 1))), k = T[ci];
  const cu = cue(k, t), dlg = k.speaker !== 'Narator', gaib = (c.gaib ?? ['Suara']).includes(k.speaker);
  const S = g.shot, ekor = c.ekor ?? 1.2;
  // shot yang tampak + opasitasnya
  const tampak: { r: RentangShot; op: number }[] = [];
  S.forEach((r, i) => {
    const nx = S[i + 1], m = r.masuk, mn = nx?.masuk ?? 0;
    const dari = r.potong === 'gelap' || r.potong === 'keras' ? r.a : r.a - m / 2;
    const sampai = !nx ? r.b + 0.05 : nx.potong === 'gelap' || nx.potong === 'keras' ? nx.a : r.b + mn / 2;
    if (t < dari - 1e-6 || t >= sampai) return;
    let op = 1;
    if (i && r.potong === 'gelap') op = sm((t - r.a) / (m / 2));
    else if (i && m > 0) op = sm((t - (r.a - m / 2)) / m);
    if (nx?.potong === 'gelap') op *= 1 - sm((t - (nx.a - mn / 2)) / (mn / 2));
    tampak.push({ r, op });
  });
  // hening: vinyet merapat; kejut: kilat cahaya sesaat
  const hen = S.reduce((a, r) => (r.hening && t >= r.hening[0] && t < r.hening[1] + 0.08 ? Math.max(a, sm((t - r.hening[0]) / Math.max(0.2, r.hening[1] - r.hening[0]))) : a), 0);
  const kilat = S.reduce((a, r) => (r.kejut !== undefined && t >= r.kejut && t < r.kejut + 0.3 ? Math.max(a, Math.exp(-(t - r.kejut) / 0.06)) : a), 0);
  const subY = tegak ? 1440 * u : H * 0.86, fs = tegak ? 52 * u : 44 * (H / 1080), lebar = tegak ? 34 : 56;
  const garis = bungkus(cu.text, lebar), warnaSub = dlg && !gaib ? '#EAA04E' : '#F6EEE0', label = dlg && !gaib ? c.label?.[k.speaker] : undefined;
  const opSub = cu.op * (t > g.durasi - 0.6 ? 0 : 1);
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ir-lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#030201" stopOpacity="0.5" /><stop offset="0.1" stopColor="#030201" stopOpacity="0" /><stop offset={tegak ? 0.7 : 0.78} stopColor="#030201" stopOpacity="0" /><stop offset={tegak ? 0.82 : 0.95} stopColor="#030201" stopOpacity={tegak ? 0.9 : 0.6} /><stop offset={tegak ? 0.9 : 1} stopColor="#030201" stopOpacity={tegak ? 1 : 0.7} /></linearGradient>
      <filter id="ir-gr" x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={Math.floor(frame / 6) % 997} /><feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0.9 0 0 0 -0.25" /></filter>
      <radialGradient id="ir-vg" cx="50%" cy="45%" r="75%"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#020101" stopOpacity="0.42" /></radialGradient>
      <radialGradient id="ir-hn" cx="50%" cy="42%" r="62%"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.85" /></radialGradient>
      <filter id="ir-bs" x="-10%" y="-40%" width="120%" height="180%"><feDropShadow dx="0" dy={2 * u} stdDeviation={4 * u} floodColor="#000" floodOpacity="0.85" /></filter>
    </defs>
    <rect width={W} height={H} fill="#030201" />
    {tampak.map(({ r, op }) => <g key={r.no} opacity={op}><ShotGambar c={c} r={r} t={t} W={W} H={H} /></g>)}
    {hen > 0 && <rect width={W} height={H} fill="url(#ir-hn)" opacity={0.75 * hen} />}
    {kilat > 0.01 && <rect width={W} height={H} fill="#ffe8c0" opacity={0.28 * kilat} style={{ mixBlendMode: 'screen' }} />}
    <rect width={W} height={H} fill="url(#ir-vg)" /><rect width={W} height={H} fill="url(#ir-lt)" />
    <rect width={W} height={H} filter="url(#ir-gr)" opacity={0.2} style={{ mixBlendMode: 'overlay' }} />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(R(i, 1) * W + 9 * t * (0.4 + R(i, 5))) % W} cy={(R(i, 2) * H * 0.75 - 8 * t * (0.3 + R(i, 6)) + H * 0.75) % (H * 0.75)} r={(0.9 + R(i, 3) * 1.4) * u} fill="#ffd9a0" opacity={(0.12 + 0.25 * R(i, 4)) * (1 - 0.7 * hen)} />)}
    {c.judulAtas !== false && <g opacity={0.92 * cl(t / 0.8)}>
      <text x={W / 2} y={tegak ? 130 * u : 66 * (H / 1080)} textAnchor="middle" fontFamily="SE, 'Special Elite'" fontSize={tegak ? 40 * u : 30 * (H / 1080)} letterSpacing={4} fill="#E3CFA8">{c.judul.toUpperCase()}</text>
      {c.bagian && <text x={W / 2} y={(tegak ? 184 : 108) * u} textAnchor="middle" fontFamily="SE, 'Special Elite'" fontSize={(tegak ? 24 : 20) * u} letterSpacing={3} fill="#E3CFA8" opacity={0.75}>{c.bagian.toUpperCase()}</text>}
    </g>}
    {c.penutup && t > g.durasi - ekor + 0.2 && <text x={W / 2} y={subY} textAnchor="middle" dominantBaseline="middle" fontFamily="SE, 'Special Elite'" fontSize={46 * u} letterSpacing={6} fill="#E3CFA8" opacity={cl((t - (g.durasi - ekor + 0.2)) / 0.6)}>{c.penutup.toUpperCase()}</text>}
    {opSub > 0.005 && <g opacity={opSub} filter="url(#ir-bs)">
      {label && <text x={W / 2} y={subY - (garis.length * fs * 1.25) / 2 - 10 * u} textAnchor="middle" fontFamily="SE, 'Special Elite'" fontSize={22 * u} letterSpacing={6} fill="#EAA04E">{label}</text>}
      {garis.map((l, i) => <text key={i} x={W / 2} y={subY + (i - (garis.length - 1) / 2) * fs * 1.25 + fs * 0.35} textAnchor="middle" fontFamily="Alg, 'Alegreya Sans', 'Alegreya Sans Medium'" fontWeight={500} fontSize={fs} fontStyle={gaib ? 'italic' : 'normal'} fill={warnaSub}>{l}</text>)}
    </g>}
  </svg>);
};

export const durasiIrama = (c: CeritaIrama) => garisWaktu(c).durasi;

/** komposisi Remotion */
export const CeritaIramaVideo: React.FC<{ c: CeritaIrama }> = ({ c }) => {
  const { fps, width: W, height: H } = useVideoConfig(), f = useCurrentFrame();
  const g = useMemo(() => garisWaktu(c), [c]);
  return (<AbsoluteFill style={{ background: '#030201' }}>
    <style>{`@font-face{font-family:'Alg';src:url(${staticFile('fonts/AlegreyaSans-500.woff2')});}@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
    <BingkaiIrama c={c} g={g} t={f / fps} W={W} H={H} frame={f} />
    {c.audio && <Audio src={staticFile(c.audio)} />}
  </AbsoluteFill>);
};
