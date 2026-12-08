import { TidurYoga } from '../kelir/tokoh3';
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import timings from '../../../docs/timings-desa-magrib.json';
import { W, H, SC, DDefs, DFinish, R, LayerCtx, Kabut } from './dart';
import { Truk } from './parts';
import { DSCENES } from './scenes3';
const SCENES = DSCENES as any;
import { Tokoh } from '../kelir/tokoh';
import { PS as KS, PShot as KShot, Cast as CastItem } from './shots';

export const DM_DUR = 611.2, DIS = 0.45;
type TT = { k: number; start: number; end: number; text: string; speaker: string; speech: [number, number] };
const T = timings as unknown as TT[];
const INT = new Set(['kamar', 'kamarh', 'belakang']);
const EXT = new Set(['desa', 'luar', 'halaman', 'pagi', 'bambu']);
const DIALOG = (c: TT) => c.speaker !== 'Narator';
const LABELS: Record<string, string> = { Jatmiko: 'JATMIKO', Nenek: 'NENEK WARUNG', Petugas: 'PETUGAS', Suara: 'SUARA', Perempuan: 'PEREMPUAN' };
const wrap = (s: string): string[] => { if (s.length <= 64) return [s]; const w = s.split(' ');  const n = Math.ceil(s.length / 62); const tgt = s.length / n; const o: string[] = []; let x = ''; for (const a of w) { if (x && (x + ' ' + a).length > tgt + 4 && o.length < n - 1) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o; };
const clean = (s: string) => s.replace(/^"|"$/g, '');
// subtitle ala referensi: satu klausa pendek per cue, waktunya sebanding panjang teks dalam rentang bicara
const MAXC = 112;
const chunks = (txt: string): string[] => { const s = clean(txt); if (s.length <= MAXC) return [s]; const parts: string[] = []; let rest = s; while (rest.length > MAXC) { let cut = -1; for (const m of rest.matchAll(/[.,;:…!?] /g)) { const i = (m.index ?? 0) + 1; if (i >= 36 && i <= MAXC) cut = i; } if (cut < 0) cut = rest.lastIndexOf(' ', MAXC); parts.push(rest.slice(0, cut).trim()); rest = rest.slice(cut).trim(); } if (rest) parts.push(rest); return parts; };
const cueAt = (c: TT, t: number) => { const ps = chunks(c.text), tot = ps.reduce((a, b) => a + b.length, 0), a0 = c.speech[0] - 0.1, a1 = c.speech[1] + 0.4, span = Math.max(0.3, a1 - a0); let acc = 0, idx = 0; for (let i = 0; i < ps.length; i++) { const st = a0 + (acc / tot) * span; if (t >= st) idx = i; acc += ps[i].length; } const st = a0 + (ps.slice(0, idx).reduce((a, b) => a + b.length, 0) / tot) * span, en = idx === ps.length - 1 ? a1 : a0 + (ps.slice(0, idx + 1).reduce((a, b) => a + b.length, 0) / tot) * span; const last = idx === ps.length - 1, first = idx === 0; return { text: ps[idx], op: (first ? cl((t - a0) / 0.15) : cl((t - st) / 0.08)) * (last ? cl((a1 - t) / 0.18) : cl((en - t) / 0.08)) }; };
// transisi: potong langsung, kecuali pindah luar<->dalam rumah (lompatan ruang/waktu) -> sekilas gelap
const OUTDOOR = new Set(['ddesa', 'djalan', 'dwarung', 'dlampu', 'dpom']);
const DARK = (sh: KShot) => !!(sh.o?.night || ['dkabin', 'dponsel', 'dkaca', 'dpom', 'dlampu', 'dwarung', 'ddesa', 'djalan'].includes(sh.sc));
const dipBetween = (a: string, b: string) => OUTDOOR.has(a) !== OUTDOOR.has(b);
const KABUT = new Set<string>([]);
const sA = (k: number) => { const i = Math.min(T.length - 1, Math.floor(k)), a = T[i]; return a.start + (k - i) * (a.end - a.start); };
const cl = (v: number) => Math.min(1, Math.max(0, v));
export const SPAN: [number, number][] = KS.map((sh) => [sA(sh.r[0]), sh.r[1] >= T.length ? 607.91 : sA(sh.r[1])]);
const rv = (t: number, r: [number, number]) => cl((t - sA(r[0])) / Math.max(0.05, sA(r[1]) - sA(r[0])));

const resolveOpts = (o: Record<string, any>, t: number) => { const q: Record<string, any> = { ...o }; for (const key of Object.keys(o)) { if (key.endsWith('R') && Array.isArray(o[key])) { const base = key.slice(0, -1), v = rv(t, o[key] as [number, number]); if (base === 'retak') q.retak = 0.2 + 0.6 * v; else if (base === 'open') q.open = 0.4 * v; else q[base] = v; } } return q; };

const Cast: React.FC<{ c: CastItem; t: number; p: number }> = ({ c, t, p }) => {
  const vis = c.vis ? cl((t - sA(c.vis[0])) / 0.4) * cl((sA(c.vis[1]) - t) / 0.4) : 1;
  if (vis <= 0) return null;
  const { x: cx, y, s, vis: _v, tidur, giant, k: _k, maung, op, rim, truk: isTruk, ...rest } = c as any;
  const x = Array.isArray(cx) ? cx[0] + (cx[1] - cx[0]) * (p * p * (3 - 2 * p) * 0.35 + p * 0.65) : cx;
  const walk = rest.walk ? rest.walk * (0.6 + 0.4 * Math.min(1, p * 8)) : 0;
  if (tidur) return <g opacity={vis}>{rim && <g filter="url(#prim)"><TidurYoga x={x} y={y} s={s} t={t} pose={tidur === true ? 'telentang' : tidur} /></g>}<TidurYoga x={x} y={y} s={s} t={t} pose={tidur === true ? 'telentang' : tidur} /></g>;
  if (isTruk) return <g opacity={vis * (op ?? 1)}><Truk x={x} y={y} s={s} dir={rest.dir} t={t} lampu={rest.lampu} mesin={rest.mesin} /></g>;
  const g = giant ? { hat: 'none' as const, fat: 1.2, tall: 1.1 } : {};
  return <g opacity={vis * (op ?? 1)}><g>{rim && <g filter="url(#prim)"><Tokoh x={x} y={y} t={t} s={s} {...g} {...rest} walk={walk} /></g>}<Tokoh x={x} y={y} t={t} s={s} {...g} {...rest} walk={walk} /></g></g>;
};

const KShotView: React.FC<{ sh: KShot; t: number; g: number; dur: number }> = ({ sh, t, g, dur }) => {
  const p = cl((t - g) / Math.max(0.1, dur)), zz = sh.z ?? [1, 1.05], dz = Math.max(-0.024 * dur, Math.min(0.024 * dur, zz[1] - zz[0])), pe = p * p * (3 - 2 * p), z = Math.max(1.025, zz[0]) + dz * (0.5 * p + 0.5 * pe) + 0.004 * Math.sin(t * 0.7), ox = sh.ox ?? 960, oy = sh.oy ?? 540, dx = 10 * Math.sin(t * 0.55 + sh.r[0]) + 4 * Math.sin(t * 1.3), dy = 7 * Math.sin(t * 0.42 + 1 + sh.r[0]) + 2 * Math.sin(t * 1.9), pan: [number, number] = sh.pan ?? [(sh.r[0] % 2 ? -1 : 1) * Math.min(64, 11 * dur), 0];
  const Sc = SCENES[sh.sc], o = resolveOpts(sh.o ?? {}, t), dim = sh.dim ? cl((t - sA(sh.dim)) / 1.2) : 0;
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute' }}><DDefs /><defs><filter id="prim" x="-20%" y="-10%" width="140%" height="120%"><feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0.86  0 0 0 0 0.92  0 0 0 0 1  0 0 0 1 0" result="w" /><feOffset in="w" dx="-3" dy="3" result="o" /><feComposite in="w" in2="o" operator="out" result="e" /><feGaussianBlur in="e" stdDeviation="1.1" result="e1" /><feGaussianBlur in="e" stdDeviation="3.5" result="e2" /><feColorMatrix in="e2" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.45 0" result="e3" /><feMerge><feMergeNode in="e3" /><feMergeNode in="e1" /></feMerge></filter></defs>
    <defs><filter id="kwob" filterUnits="userSpaceOnUse" x={-300} y={-300} width={W + 600} height={H + 600}><feTurbulence type="fractalNoise" baseFrequency="0.011 0.016" numOctaves={2} seed={4} result="n0" /><feOffset in="n0" dx={26 * Math.sin(t * 0.45)} dy={20 * Math.cos(t * 0.37)} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={7} xChannelSelector="R" yChannelSelector="G" result="kd" /><feGaussianBlur in="kd" stdDeviation="0.65" result="ks" /><feColorMatrix in="ks" type="matrix" values="0.5 0.9 0.16 0 -0.72  0.4 0.72 0.13 0 -0.58  0.25 0.45 0.08 0 -0.36  0 0 0 1 0" result="kb" /><feGaussianBlur in="kb" stdDeviation="22" result="kbl" /><feComponentTransfer in="kbl" result="kbl2"><feFuncR type="linear" slope="1.1" /><feFuncG type="linear" slope="0.95" /><feFuncB type="linear" slope="0.8" /></feComponentTransfer><feBlend in="ks" in2="kbl2" mode="screen" /></filter></defs>
    <g filter="url(#kwob)"><g transform={`translate(${pan[0] * p + dx} ${pan[1] * p + dy}) translate(${ox} ${oy}) scale(${z}) translate(${-ox} ${-oy})`}>
      <LayerCtx.Provider value={{ z, ox, oy, px: pan[0] * p + dx, py: pan[1] * p + dy, sm: z }}><Sc t={t} o={o} /></LayerCtx.Provider>
      {(sh.lum ?? 0) > 0 && <rect x={-200} y={-200} width={W + 400} height={SC + 400} fill="#080402" opacity={(sh.lum ?? 0) * (1 + 0.05 * Math.sin(t * 9.5) + 0.03 * Math.sin(t * 17))} />}
      {o.lampu && (sh.lum ?? 0) > 0.2 && <circle cx={940} cy={830} r={360} fill="url(#kglow)" opacity={0.5 + 0.07 * Math.sin(t * 13) + 0.04 * Math.sin(t * 23)} style={{ mixBlendMode: 'screen' }} />}
      {sh.c?.map((c, i) => <Cast key={i} c={{ ...c, rim: DARK(sh) } as any} t={t} p={p} />)}
    </g></g>
    <DFinish />{dim > 0 && <rect width={W} height={H} fill="#000" opacity={dim} />}</svg>);
};

export const DesaEp: React.FC = () => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps;
  const ci = Math.max(0, T.findIndex((c, i) => t >= c.start && (t < c.end || i === T.length - 1))), c = T[ci];
  const s0 = c.speech[0] - 0.12, s1 = Math.min(c.end + 0.05, c.speech[1] + 0.55);
  const sub = cl((t - s0) / 0.22) * cl((s1 - t) / 0.22) * (t > 608.4 ? 0 : 1), end = cl((t - 608.0) / 3.0);
  const act = KS.map((sh, i) => ({ sh, i, a: SPAN[i][0], b: SPAN[i][1] })).filter((q) => t >= q.a - 0.5 && t < q.b + DIS + 0.5);
  return (<AbsoluteFill style={{ background: '#0a0603' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}@font-face{font-family:'Alegreya';src:url(${staticFile('fonts/AlegreyaSans-500.woff2')});}@font-face{font-family:'Special Elite';src:url(${staticFile('fonts/special-elite.woff2')});}@font-face{font-family:'IMFell';src:url(${staticFile('fonts/IMFell-Italic.woff2')});}`}</style>
    {act.map(({ sh, i, a, b }) => { const sm = (u: number) => u * u * (3 - 2 * u), same = i > 0 && !dipBetween(KS[i - 1].sc, sh.sc), d = sh.hard || i === 0 || same ? 0 : DIS, noDipNext = !KS[i + 1] || KS[i + 1].hard || !dipBetween(sh.sc, KS[i + 1].sc), op = (d ? sm(cl((t - a - d / 2) / (d / 2))) : 1) * (noDipNext ? 1 : 1 - sm(cl((t - b) / (DIS / 2)))), ext = i < KS.length - 1 && !noDipNext ? DIS : 0;
      return (<Sequence key={i} from={Math.round(a * fps)} durationInFrames={Math.round((b - a + ext) * fps)}><AbsoluteFill style={{ opacity: op }}><KShotView sh={sh} t={t} g={a} dur={b - a} /></AbsoluteFill></Sequence>); })}
    {(() => { const cu = cueAt(c, t), dlg = DIALOG(c), ghost = c.speaker === 'Suara' || c.speaker === 'Perempuan', op = cu.op * (t > 608.4 ? 0 : 1); return (<div style={{ position: 'absolute', top: 842, width: '100%', textAlign: 'center', opacity: op, padding: '0 180px', boxSizing: 'border-box' }}>
      {dlg && !ghost && LABELS[c.speaker] && <div style={{ fontFamily: 'Alegreya', fontSize: 22, letterSpacing: 6, color: '#c8964f', marginBottom: 6, textShadow: '0 2px 8px rgba(20,8,0,0.8)' }}>{LABELS[c.speaker]}</div>}
      {wrap(cu.text).map((l, i) => <div key={i} style={{ fontFamily: ghost ? 'IMFell' : 'Alegreya', fontStyle: ghost ? 'italic' : 'normal', fontSize: ghost ? 54 : 52, lineHeight: 1.2, color: dlg && !ghost ? '#dea34e' : '#f2dbb5', textShadow: '0 2px 10px rgba(20,8,0,0.8), 0 0 16px rgba(255,200,120,0.16)' }}>{l}</div>)}</div>); })()}
    <AbsoluteFill style={{ background: '#000', opacity: end }} />
    <Audio src={staticFile('desa-magrib.wav')} />
  </AbsoluteFill>);
};
