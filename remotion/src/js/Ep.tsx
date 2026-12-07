import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import timings from './timings.json';
import { W, H, SC, KDefs, Finish, R, LayerCtx, Tekstur } from '../kelir/art';
import { SCENES as KSC } from '../kelir/scenes';
import { JSCENES } from './scenes';
const SCENES = { ...KSC, ...JSCENES } as typeof KSC;
import { Tokoh } from '../kelir/tokoh';
import { JS as KS, JShot as KShot, Cast as CastItem } from './shots';

export const JNG_DUR = 238.73, DIS = 0.45;
type TT = { k: number; start: number; end: number; text: string; speech: [number, number] };
const T = timings as TT[];
const INT = new Set(['kamar', 'kamarh', 'belakang']);
const EXT = new Set(['desa', 'luar', 'halaman', 'pagi', 'bambu']);
const DIALOG = new Set<number>([7, 8, 9, 22, 32, 34, 35, 37, 38, 39, 44, 55, 58]);
const LABEL: Record<number, string> = { 7: 'DODI', 8: 'DODI', 9: 'BU SUMI', 22: 'SUARA', 32: 'DODI', 34: 'PAK RT', 35: 'PAK RT', 37: 'DODI', 38: 'PAK NARTO', 39: 'DODI', 44: 'BU SUMI', 55: 'DODI', 58: 'BU SUMI' };
const wrap = (s: string): string[] => { const w = s.split(' '), o: string[] = []; let x = ''; for (const a of w) { if ((x + ' ' + a).trim().length > 42 && x) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o; };
const clean = (s: string) => s.replace(/^"|"$/g, '');
// subtitle ala referensi: satu klausa pendek per cue, waktunya sebanding panjang teks dalam rentang bicara
const chunks = (txt: string): string[] => { const p = clean(txt).split(/(?<=[,.?!…:;])\s+/).filter(Boolean), o: string[] = []; for (const a of p) { if (o.length && (o[o.length - 1].length < 14 || a.length < 9)) o[o.length - 1] += ' ' + a; else o.push(a); } return o; };
const cueAt = (c: TT, t: number) => { const cs = chunks(c.text), tot = cs.reduce((n, a) => n + a.length, 0), a0 = c.speech[0] - 0.08, a1 = c.speech[1] + 0.35; let x = a0; for (let i = 0; i < cs.length; i++) { const d = (a1 - a0) * cs[i].length / tot, e = x + d; if (t < e || i === cs.length - 1) { const gap = 0.05; return { text: cs[i], op: cl((t - x) / 0.14) * cl((e - gap - t) / 0.15) * (i === cs.length - 1 ? cl((c.end + 0.05 - t) / 0.15) : 1) }; } x = e; } return { text: '', op: 0 }; };
// transisi: potong langsung, kecuali pindah luar<->dalam rumah (lompatan ruang/waktu) -> sekilas gelap
const OUTDOOR = new Set(['jrumah', 'jjalan', 'jwarung', 'jrangka', 'jbata']);
const dipBetween = (a: string, b: string) => OUTDOOR.has(a) !== OUTDOOR.has(b);
const KABUT = new Set(['jrumah', 'jjalan', 'jwarung']);
const sA = (k: number) => { const i = Math.min(T.length - 1, Math.floor(k)), a = T[i]; return a.start + (k - i) * (a.end - a.start); };
const cl = (v: number) => Math.min(1, Math.max(0, v));
export const SPAN: [number, number][] = KS.map((sh) => [sA(sh.r[0]), sh.r[1] >= T.length ? JNG_DUR : sA(sh.r[1])]);
const rv = (t: number, r: [number, number]) => cl((t - sA(r[0])) / Math.max(0.05, sA(r[1]) - sA(r[0])));

const resolveOpts = (o: Record<string, any>, t: number) => { const q: Record<string, any> = { ...o }; for (const key of Object.keys(o)) { if (key.endsWith('R') && Array.isArray(o[key])) { const base = key.slice(0, -1), v = rv(t, o[key] as [number, number]); if (base === 'retak') q.retak = 0.2 + 0.6 * v; else if (base === 'open') q.open = 0.4 * v; else q[base] = v; } } return q; };

const Cast: React.FC<{ c: CastItem; t: number; p: number }> = ({ c, t, p }) => {
  const vis = c.vis ? cl((t - sA(c.vis[0])) / 0.4) * cl((sA(c.vis[1]) - t) / 0.4) : 1;
  if (vis <= 0) return null;
  const { x: cx, y, s, vis: _v, tidur, giant, k: _k, ...rest } = c as any;
  const x = Array.isArray(cx) ? cx[0] + (cx[1] - cx[0]) * (p * p * (3 - 2 * p) * 0.35 + p * 0.65) : cx;
  const walk = rest.walk ? rest.walk * (0.6 + 0.4 * Math.min(1, p * 8)) : 0;
  if (tidur) return <g opacity={vis}><g transform={`translate(${x} ${y}) rotate(-90)`}><Tokoh x={0} y={0} s={s} dir={1} t={t} utama arm={[4, 6]} /></g></g>;
  const g = giant ? { hat: 'none' as const, fat: 1.2, tall: 1.1 } : {};
  return <g opacity={vis}><Tokoh x={x} y={y} t={t} s={s} {...g} {...rest} walk={walk} /></g>;
};

const KShotView: React.FC<{ sh: KShot; t: number; g: number; dur: number }> = ({ sh, t, g, dur }) => {
  const p = cl((t - g) / Math.max(0.1, dur)), zz = sh.z ?? [1, 1.05], dz = Math.max(-0.024 * dur, Math.min(0.024 * dur, zz[1] - zz[0])), pe = p * p * (3 - 2 * p), z = Math.max(1.025, zz[0]) + dz * (0.5 * p + 0.5 * pe) + 0.004 * Math.sin(t * 0.7), ox = sh.ox ?? 540, oy = sh.oy ?? 700, dx = 10 * Math.sin(t * 0.55 + sh.r[0]) + 4 * Math.sin(t * 1.3), dy = 7 * Math.sin(t * 0.42 + 1 + sh.r[0]) + 2 * Math.sin(t * 1.9), pan: [number, number] = sh.pan ?? [(sh.r[0] % 2 ? -1 : 1) * Math.min(64, 11 * dur), 0];
  const Sc = SCENES[sh.sc], o = resolveOpts(sh.o ?? {}, t), dim = sh.dim ? cl((t - sA(sh.dim)) / 1.2) : 0;
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute' }}><KDefs />
    <defs><filter id="kwob" filterUnits="userSpaceOnUse" x={-300} y={-300} width={W + 600} height={H + 600}><feTurbulence type="fractalNoise" baseFrequency="0.011 0.016" numOctaves={2} seed={4} result="n0" /><feOffset in="n0" dx={26 * Math.sin(t * 0.45)} dy={20 * Math.cos(t * 0.37)} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={7} xChannelSelector="R" yChannelSelector="G" /></filter></defs>
    <g filter="url(#kwob)"><g transform={`translate(${pan[0] * p + dx} ${pan[1] * p + dy}) translate(${ox} ${oy}) scale(${z}) translate(${-ox} ${-oy})`}>
      <LayerCtx.Provider value={{ z, ox, oy, px: pan[0] * p + dx, py: pan[1] * p + dy, sm: z, out: OUTDOOR.has(sh.sc) }}><Sc t={t} o={o} /></LayerCtx.Provider>
      {(sh.lum ?? 0) > 0 && <rect x={-200} y={-200} width={W + 400} height={SC + 400} fill="#080402" opacity={(sh.lum ?? 0) * (1 + 0.05 * Math.sin(t * 9.5) + 0.03 * Math.sin(t * 17))} />}
      {o.lampu && (sh.lum ?? 0) > 0.2 && <circle cx={940} cy={830} r={360} fill="url(#kglow)" opacity={0.5 + 0.07 * Math.sin(t * 13) + 0.04 * Math.sin(t * 23)} style={{ mixBlendMode: 'screen' }} />}
      {sh.c?.map((c, i) => <Cast key={i} c={c} t={t} p={p} />)}
    </g></g>
    <rect y={SC - 30} width={W} height={H - SC + 30} fill="url(#kground)" /><Finish lum={0} /><Tekstur t={t} kabut={KABUT.has(sh.sc) ? 1 : 0.5} sinar={sh.sc === 'jpolos' || sh.sc === 'jbingkai' || sh.sc === 'jtoko' || sh.sc === 'jgelap' || sh.sc === 'kamarh' || sh.sc === 'kamar' || sh.sc === 'belakang' || sh.sc.startsWith('t') || sh.sc === 'wajah' || sh.sc === 'atas' ? 0 : 1} />{dim > 0 && <rect width={W} height={H} fill="#000" opacity={dim} />}</svg>);
};

export const JanganEp: React.FC = () => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps;
  const ci = Math.max(0, T.findIndex((c, i) => t >= c.start && (t < c.end || i === T.length - 1))), c = T[ci];
  const s0 = c.speech[0] - 0.12, s1 = Math.min(c.end + 0.05, c.speech[1] + 0.55);
  const sub = cl((t - s0) / 0.22) * cl((s1 - t) / 0.22) * (t > 237.9 ? 0 : 1), end = cl((t - 236.2) / 2.4);
  const act = KS.map((sh, i) => ({ sh, i, a: SPAN[i][0], b: SPAN[i][1] })).filter((q) => t >= q.a - 0.5 && t < q.b + DIS + 0.5);
  return (<AbsoluteFill style={{ background: '#0a0603' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}@font-face{font-family:'Alegreya';src:url(${staticFile('fonts/AlegreyaSans-500.woff2')});}@font-face{font-family:'IMFell';src:url(${staticFile('fonts/IMFell-Italic.woff2')});}`}</style>
    {act.map(({ sh, i, a, b }) => { const sm = (u: number) => u * u * (3 - 2 * u), same = i > 0 && !dipBetween(KS[i - 1].sc, sh.sc), d = sh.hard || i === 0 || same ? 0 : DIS, noDipNext = !KS[i + 1] || KS[i + 1].hard || !dipBetween(sh.sc, KS[i + 1].sc), op = (d ? sm(cl((t - a - d / 2) / (d / 2))) : 1) * (noDipNext ? 1 : 1 - sm(cl((t - b) / (DIS / 2)))), ext = i < KS.length - 1 && !noDipNext ? DIS : 0;
      return (<Sequence key={i} from={Math.round(a * fps)} durationInFrames={Math.round((b - a + ext) * fps)}><AbsoluteFill style={{ opacity: op }}><KShotView sh={sh} t={t} g={a} dur={b - a} /></AbsoluteFill></Sequence>); })}
    {(() => { const cu = cueAt(c, t), dlg = DIALOG.has(ci), ghost = ci === 22, op = cu.op * (t > 237.9 ? 0 : 1); return (<div style={{ position: 'absolute', top: 1404, width: '100%', textAlign: 'center', opacity: op, padding: '0 70px', boxSizing: 'border-box' }}>
      {LABEL[ci] && !ghost && <div style={{ fontFamily: 'Alegreya', fontSize: 22, letterSpacing: 6, color: '#c8964f', marginBottom: 6, textShadow: '0 2px 8px rgba(20,8,0,0.8)' }}>{LABEL[ci]}</div>}
      {wrap(cu.text).map((l, i) => <div key={i} style={{ fontFamily: ghost ? 'IMFell' : 'Alegreya', fontStyle: ghost ? 'italic' : 'normal', fontSize: ghost ? 46 : 44, lineHeight: 1.2, color: dlg && !ghost ? '#dea34e' : '#f2dbb5', textShadow: '0 2px 10px rgba(20,8,0,0.8), 0 0 16px rgba(255,200,120,0.16)' }}>{l}</div>)}</div>); })()}
    <div style={{ position: 'absolute', top: 96, width: '100%', textAlign: 'center', fontFamily: 'Alegreya', fontSize: 30, letterSpacing: 9, color: '#e9c88e', opacity: 0.8, textShadow: '0 2px 10px rgba(20,8,0,0.8)' }}>JANGAN DISELESAIKAN</div>
    <AbsoluteFill style={{ background: '#000', opacity: end }} />
    <Audio src={staticFile('jangan.mp3')} />
  </AbsoluteFill>);
};
