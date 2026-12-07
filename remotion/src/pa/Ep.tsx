import { TidurYoga } from '../kelir/tokoh3';
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import timings from '../../../docs/timings-panggil-aki.json';
import { W, H, SC, KDefs, Finish, R, LayerCtx, Tekstur } from '../kelir/art';
import { SCENES as KSC } from '../kelir/scenes';
import { PSCENES } from '../pa/scenes';
import { Maung } from '../pa/maung';
const SCENES = { ...KSC, ...PSCENES, jjalan: (JSCENES as any).jjalan } as typeof KSC;
import { Tokoh } from '../kelir/tokoh';
import { JSCENES } from '../js/scenes';
import { PS as KS, PShot as KShot, Cast as CastItem } from '../pa/shots';

export const JNG_DUR = 609.58, DIS = 0.45;
type TT = { k: number; start: number; end: number; text: string; speaker: string; speech: [number, number] };
const T = timings as TT[];
const INT = new Set(['kamar', 'kamarh', 'belakang']);
const EXT = new Set(['desa', 'luar', 'halaman', 'pagi', 'bambu']);
const DIALOG = (c: TT) => c.speaker !== 'Narator';
const LABELS: Record<string, string> = { Yoga: 'YOGA', 'Mang Junet': 'MANG JUNET', 'Bi Ona': 'BI ONA', Abah: 'ABAH ENOH', Aki: 'AKI', Suara: 'SUARA' };
const wrap = (s: string): string[] => { if (s.length <= 32) return [s]; const w = s.split(' ');  const n = Math.ceil(s.length / 32); const tgt = s.length / n; const o: string[] = []; let x = ''; for (const a of w) { if (x && (x + ' ' + a).length > tgt + 4 && o.length < n - 1) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o; };
const clean = (s: string) => s.replace(/^"|"$/g, '');
// subtitle ala referensi: satu klausa pendek per cue, waktunya sebanding panjang teks dalam rentang bicara
const chunks = (txt: string): string[] => [clean(txt)];
const cueAt = (c: TT, t: number) => { const a0 = c.speech[0] - 0.1, a1 = c.speech[1] + 0.4; return { text: clean(c.text), op: cl((t - a0) / 0.15) * cl((a1 - t) / 0.18) }; };
// transisi: potong langsung, kecuali pindah luar<->dalam rumah (lompatan ruang/waktu) -> sekilas gelap
const OUTDOOR = new Set(['pkampung', 'prumah', 'phalaman', 'phutan', 'pmakam', 'pabah', 'jjalan', 'jwarung']);
const DARK = (sh: KShot) => !!(sh.o?.night || ['kamar', 'ppintu', 'plorong', 'pjendela', 'pmakam', 'jgelap'].includes(sh.sc));
const dipBetween = (a: string, b: string) => OUTDOOR.has(a) !== OUTDOOR.has(b);
const KABUT = new Set(['pkampung', 'prumah', 'phalaman', 'phutan', 'pmakam', 'pabah']);
const sA = (k: number) => { const i = Math.min(T.length - 1, Math.floor(k)), a = T[i]; return a.start + (k - i) * (a.end - a.start); };
const cl = (v: number) => Math.min(1, Math.max(0, v));
export const SPAN: [number, number][] = KS.map((sh) => [sA(sh.r[0]), sh.r[1] >= T.length ? JNG_DUR : sA(sh.r[1])]);
const rv = (t: number, r: [number, number]) => cl((t - sA(r[0])) / Math.max(0.05, sA(r[1]) - sA(r[0])));

const resolveOpts = (o: Record<string, any>, t: number) => { const q: Record<string, any> = { ...o }; for (const key of Object.keys(o)) { if (key.endsWith('R') && Array.isArray(o[key])) { const base = key.slice(0, -1), v = rv(t, o[key] as [number, number]); if (base === 'retak') q.retak = 0.2 + 0.6 * v; else if (base === 'open') q.open = 0.4 * v; else q[base] = v; } } return q; };

const Cast: React.FC<{ c: CastItem; t: number; p: number }> = ({ c, t, p }) => {
  const vis = c.vis ? cl((t - sA(c.vis[0])) / 0.4) * cl((sA(c.vis[1]) - t) / 0.4) : 1;
  if (vis <= 0) return null;
  const { x: cx, y, s, vis: _v, tidur, giant, k: _k, maung, op, rim, ...rest } = c as any;
  const x = Array.isArray(cx) ? cx[0] + (cx[1] - cx[0]) * (p * p * (3 - 2 * p) * 0.35 + p * 0.65) : cx;
  const walk = rest.walk ? rest.walk * (0.6 + 0.4 * Math.min(1, p * 8)) : 0;
  if (maung) return <g opacity={vis * (op ?? 1)}><g>{rim && <g filter="url(#prim)"><Maung x={x} y={y} s={s * 1.15} dir={rest.dir} t={t} walk={rest.walk ? 1 : 0} putih={rest.putih} /></g>}<Maung x={x} y={y} s={s * 1.15} dir={rest.dir} t={t} walk={rest.walk ? 1 : 0} putih={rest.putih} /></g></g>;
  if (tidur) return <g opacity={vis}>{rim && <g filter="url(#prim)"><TidurYoga x={x} y={y} s={s} t={t} pose={tidur === true ? 'telentang' : tidur} /></g>}<TidurYoga x={x} y={y} s={s} t={t} pose={tidur === true ? 'telentang' : tidur} /></g>;
  const g = giant ? { hat: 'none' as const, fat: 1.2, tall: 1.1 } : {};
  return <g opacity={vis * (op ?? 1)}><g>{rim && <g filter="url(#prim)"><Tokoh x={x} y={y} t={t} s={s} {...g} {...rest} walk={walk} /></g>}<Tokoh x={x} y={y} t={t} s={s} {...g} {...rest} walk={walk} /></g></g>;
};

const KShotView: React.FC<{ sh: KShot; t: number; g: number; dur: number }> = ({ sh, t, g, dur }) => {
  const p = cl((t - g) / Math.max(0.1, dur)), zz = sh.z ?? [1, 1.05], dz = Math.max(-0.024 * dur, Math.min(0.024 * dur, zz[1] - zz[0])), pe = p * p * (3 - 2 * p), z = Math.max(1.025, zz[0]) + dz * (0.5 * p + 0.5 * pe) + 0.004 * Math.sin(t * 0.7), ox = sh.ox ?? 540, oy = sh.oy ?? 700, dx = 10 * Math.sin(t * 0.55 + sh.r[0]) + 4 * Math.sin(t * 1.3), dy = 7 * Math.sin(t * 0.42 + 1 + sh.r[0]) + 2 * Math.sin(t * 1.9), pan: [number, number] = sh.pan ?? [(sh.r[0] % 2 ? -1 : 1) * Math.min(64, 11 * dur), 0];
  const Sc = SCENES[sh.sc], o = resolveOpts(sh.o ?? {}, t), dim = sh.dim ? cl((t - sA(sh.dim)) / 1.2) : 0;
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute' }}><KDefs /><defs><filter id="prim" x="-20%" y="-10%" width="140%" height="120%"><feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0.86  0 0 0 0 0.92  0 0 0 0 1  0 0 0 1 0" result="w" /><feOffset in="w" dx="-3" dy="3" result="o" /><feComposite in="w" in2="o" operator="out" result="e" /><feGaussianBlur in="e" stdDeviation="1.1" result="e1" /><feGaussianBlur in="e" stdDeviation="3.5" result="e2" /><feColorMatrix in="e2" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.45 0" result="e3" /><feMerge><feMergeNode in="e3" /><feMergeNode in="e1" /></feMerge></filter></defs>
    <defs><filter id="kwob" filterUnits="userSpaceOnUse" x={-300} y={-300} width={W + 600} height={H + 600}><feTurbulence type="fractalNoise" baseFrequency="0.011 0.016" numOctaves={2} seed={4} result="n0" /><feOffset in="n0" dx={26 * Math.sin(t * 0.45)} dy={20 * Math.cos(t * 0.37)} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={7} xChannelSelector="R" yChannelSelector="G" result="kd" /><feGaussianBlur in="kd" stdDeviation="0.65" result="ks" /><feColorMatrix in="ks" type="matrix" values="0.5 0.9 0.16 0 -0.72  0.4 0.72 0.13 0 -0.58  0.25 0.45 0.08 0 -0.36  0 0 0 1 0" result="kb" /><feGaussianBlur in="kb" stdDeviation="22" result="kbl" /><feComponentTransfer in="kbl" result="kbl2"><feFuncR type="linear" slope="1.1" /><feFuncG type="linear" slope="0.95" /><feFuncB type="linear" slope="0.8" /></feComponentTransfer><feBlend in="ks" in2="kbl2" mode="screen" /></filter></defs>
    <g filter="url(#kwob)"><g transform={`translate(${pan[0] * p + dx} ${pan[1] * p + dy}) translate(${ox} ${oy}) scale(${z}) translate(${-ox} ${-oy})`}>
      <LayerCtx.Provider value={{ z, ox, oy, px: pan[0] * p + dx, py: pan[1] * p + dy, sm: z, out: OUTDOOR.has(sh.sc) }}><Sc t={t} o={o} /></LayerCtx.Provider>
      {(sh.lum ?? 0) > 0 && <rect x={-200} y={-200} width={W + 400} height={SC + 400} fill="#080402" opacity={(sh.lum ?? 0) * (1 + 0.05 * Math.sin(t * 9.5) + 0.03 * Math.sin(t * 17))} />}
      {o.lampu && (sh.lum ?? 0) > 0.2 && <circle cx={940} cy={830} r={360} fill="url(#kglow)" opacity={0.5 + 0.07 * Math.sin(t * 13) + 0.04 * Math.sin(t * 23)} style={{ mixBlendMode: 'screen' }} />}
      {sh.c?.map((c, i) => <Cast key={i} c={{ ...c, rim: DARK(sh) } as any} t={t} p={p} />)}
    </g></g>
    <rect y={SC - 30} width={W} height={H - SC + 30} fill="url(#kground)" /><Finish lum={0} /><Tekstur t={t} kabut={KABUT.has(sh.sc) ? 1 : 0.5} sinar={sh.sc === 'jpolos' || sh.sc === 'pfoto' || sh.sc === 'jgelap' || sh.sc === 'ppintu' || sh.sc === 'plorong' || sh.sc === 'pjendela' || sh.sc === 'kamarh' || sh.sc === 'kamar' || sh.sc === 'belakang' || sh.sc.startsWith('t') || sh.sc === 'wajah' || sh.sc === 'atas' ? 0 : 1} />{dim > 0 && <rect width={W} height={H} fill="#000" opacity={dim} />}</svg>);
};

export const PanggilEp: React.FC = () => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps;
  const ci = Math.max(0, T.findIndex((c, i) => t >= c.start && (t < c.end || i === T.length - 1))), c = T[ci];
  const s0 = c.speech[0] - 0.12, s1 = Math.min(c.end + 0.05, c.speech[1] + 0.55);
  const sub = cl((t - s0) / 0.22) * cl((s1 - t) / 0.22) * (t > 607.5 ? 0 : 1), end = cl((t - 605.5) / 3.5);
  const act = KS.map((sh, i) => ({ sh, i, a: SPAN[i][0], b: SPAN[i][1] })).filter((q) => t >= q.a - 0.5 && t < q.b + DIS + 0.5);
  return (<AbsoluteFill style={{ background: '#0a0603' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}@font-face{font-family:'Alegreya';src:url(${staticFile('fonts/AlegreyaSans-500.woff2')});}@font-face{font-family:'IMFell';src:url(${staticFile('fonts/IMFell-Italic.woff2')});}`}</style>
    {act.map(({ sh, i, a, b }) => { const sm = (u: number) => u * u * (3 - 2 * u), same = i > 0 && !dipBetween(KS[i - 1].sc, sh.sc), d = sh.hard || i === 0 || same ? 0 : DIS, noDipNext = !KS[i + 1] || KS[i + 1].hard || !dipBetween(sh.sc, KS[i + 1].sc), op = (d ? sm(cl((t - a - d / 2) / (d / 2))) : 1) * (noDipNext ? 1 : 1 - sm(cl((t - b) / (DIS / 2)))), ext = i < KS.length - 1 && !noDipNext ? DIS : 0;
      return (<Sequence key={i} from={Math.round(a * fps)} durationInFrames={Math.round((b - a + ext) * fps)}><AbsoluteFill style={{ opacity: op }}><KShotView sh={sh} t={t} g={a} dur={b - a} /></AbsoluteFill></Sequence>); })}
    {(() => { const cu = cueAt(c, t), dlg = DIALOG(c), ghost = c.speaker === 'Aki' || c.speaker === 'Suara', op = cu.op * (t > 607.5 ? 0 : 1); return (<div style={{ position: 'absolute', top: 1404, width: '100%', textAlign: 'center', opacity: op, padding: '0 70px', boxSizing: 'border-box' }}>
      {dlg && !ghost && LABELS[c.speaker] && <div style={{ fontFamily: 'Alegreya', fontSize: 22, letterSpacing: 6, color: '#c8964f', marginBottom: 6, textShadow: '0 2px 8px rgba(20,8,0,0.8)' }}>{LABELS[c.speaker]}</div>}
      {wrap(cu.text).map((l, i) => <div key={i} style={{ fontFamily: ghost ? 'IMFell' : 'Alegreya', fontStyle: ghost ? 'italic' : 'normal', fontSize: ghost ? 50 : 48, lineHeight: 1.2, color: dlg && !ghost ? '#dea34e' : '#f2dbb5', textShadow: '0 2px 10px rgba(20,8,0,0.8), 0 0 16px rgba(255,200,120,0.16)' }}>{l}</div>)}</div>); })()}
    <div style={{ position: 'absolute', top: 96, width: '100%', textAlign: 'center', fontFamily: 'Alegreya', fontSize: 30, letterSpacing: 9, color: '#e9c88e', opacity: 0.8, textShadow: '0 2px 10px rgba(20,8,0,0.8)' }}>PANGGIL AKI</div>
    <AbsoluteFill style={{ background: '#000', opacity: end }} />
    <Audio src={staticFile('panggil-aki.mp3')} />
  </AbsoluteFill>);
};
