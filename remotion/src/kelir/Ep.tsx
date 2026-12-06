import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import timings from '../bubrah/timings.json';
import { W, H, SC, KDefs, Finish, R, LayerCtx } from './art';
import { SCENES, Wiryo, Duduk, Nenek, Hantu, CastItem } from './scenes';
import { KS, KShot } from './kshots';

export const KEL_DUR = 242.49, DIS = 0.45;
type TT = { k: number; start: number; end: number; text: string; speech: [number, number] };
const T = timings as TT[];
const INT = new Set(['kamar', 'belakang']);
const EXT = new Set(['desa', 'luar', 'halaman', 'pagi', 'bambu']);
const DIALOG = new Set<number>([17, 27, 34, 41, 44, 51]);
const LABEL: Record<number, string> = { 17: 'SUARA', 27: 'PEREMPUAN TUA', 34: 'WIRYO', 41: 'PEREMPUAN TUA', 44: 'PEREMPUAN TUA', 51: 'TULISAN' };
const wrap = (s: string): string[] => { const w = s.split(' '), o: string[] = []; let x = ''; for (const a of w) { if ((x + ' ' + a).trim().length > 36 && x) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o; };
const clean = (s: string) => s.replace(/^"|"$/g, '');
const sA = (k: number) => { const i = Math.min(T.length - 1, Math.floor(k)), a = T[i]; return a.start + (k - i) * (a.end - a.start); };
const cl = (v: number) => Math.min(1, Math.max(0, v));
export const SPAN: [number, number][] = KS.map((sh) => [T[sh.r[0]].start, sh.r[1] + 1 < T.length ? T[sh.r[1] + 1].start : KEL_DUR]);
const rv = (t: number, r: [number, number]) => cl((t - sA(r[0])) / Math.max(0.05, sA(r[1]) - sA(r[0])));

const resolveOpts = (o: Record<string, any>, t: number) => { const q: Record<string, any> = { ...o }; for (const key of Object.keys(o)) { if (key.endsWith('R') && Array.isArray(o[key])) { const base = key.slice(0, -1), v = rv(t, o[key] as [number, number]); if (base === 'retak') q.retak = 0.2 + 0.6 * v; else if (base === 'open') q.open = 0.4 * v; else q[base] = v; } } return q; };

const Cast: React.FC<{ c: CastItem; t: number; p: number }> = ({ c, t, p }) => {
  const vis = c.vis ? cl((t - sA(c.vis[0])) / 0.4) * cl((sA(c.vis[1]) - t) / 0.4) : 1;
  if (vis <= 0) return null;
  const x = Array.isArray(c.x) ? c.x[0] + (c.x[1] - c.x[0]) * p : c.x;
  const inner = c.k === 'wiryo' ? <Wiryo x={x} y={c.y} s={c.s} dir={c.dir} t={t} torch={c.torch} lantern={c.lantern} walk={c.walk ?? 0} fear={c.fear ?? 0} />
    : c.k === 'duduk' ? <Duduk x={x} y={c.y} s={c.s} lean={c.lean ?? 0} t={t} />
    : c.k === 'nenek' ? <Nenek x={x} y={c.y} s={c.s} t={t} point={c.point} turn={Array.isArray(c.turn) ? cl((t - sA(c.turn[0])) / Math.max(0.05, sA(c.turn[1]) - sA(c.turn[0]))) : c.turn ?? 0}
        swing={c.palu && t >= sA(c.palu[0]) && t <= sA(c.palu[1]) ? 0.5 + 0.5 * Math.sin((t - sA(c.palu[0])) * 3.6) : 0.1} />
    : <Hantu x={x} y={c.y} s={c.s} t={t} />;
  return <g opacity={vis}>{inner}</g>;
};

const KShotView: React.FC<{ sh: KShot; t: number; g: number; dur: number }> = ({ sh, t, g, dur }) => {
  const p = cl((t - g) / Math.max(0.1, dur)), zz = sh.z ?? [1, 1.05], dz = Math.max(-0.013 * dur, Math.min(0.013 * dur, zz[1] - zz[0])), pe = p * p * (3 - 2 * p), z = zz[0] + dz * (0.5 * p + 0.5 * pe), ox = sh.ox ?? 540, oy = sh.oy ?? 700, pan: [number, number] = sh.pan ?? (EXT.has(sh.sc) ? [(sh.r[0] % 2 ? -1 : 1) * Math.min(26, Math.abs(dz) * 540 * 0.85), 0] : [0, 0]);
  const Sc = SCENES[sh.sc], o = resolveOpts(sh.o ?? {}, t), dim = sh.dim ? cl((t - sA(sh.dim)) / 1.2) : 0;
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute' }}><KDefs />
    <g transform={`translate(${pan[0] * pe} ${pan[1] * pe}) translate(${ox} ${oy}) scale(${z}) translate(${-ox} ${-oy})`}>
      <LayerCtx.Provider value={{ z, ox, oy, px: pan[0] * pe, py: pan[1] * pe, sm: z }}><Sc t={t} o={o} /></LayerCtx.Provider>
      {(sh.lum ?? 0) > 0 && <rect x={-200} y={-200} width={W + 400} height={SC + 400} fill="#080402" opacity={sh.lum} />}
      {o.lampu && (sh.lum ?? 0) > 0.2 && <circle cx={940} cy={830} r={360} fill="url(#kglow)" opacity={0.55} style={{ mixBlendMode: 'screen' }} />}
      {INT.has(sh.sc) && sh.c?.map((c, i) => { const tc = sh.c?.find((q) => q.torch), cxn = Array.isArray(c.x) ? c.x[0] + (c.x[1] - c.x[0]) * p : c.x, tx = tc ? (Array.isArray(tc.x) ? tc.x[0] + (tc.x[1] - tc.x[0]) * p : tc.x) + (tc.dir ?? 1) * 98 * (tc.s ?? 1) : o.lampu ? 940 : sh.sc === 'kamar' ? 180 : 150, dx = c.torch ? -(c.dir ?? 1) * 46 : Math.max(-130, Math.min(130, (cxn - tx) * 0.22)); return <g key={'sh' + i} transform={`translate(${dx} -4) scale(1.02)`} opacity={0.26}><Cast c={{ ...c, s: (c.s ?? 1) * 1.4 }} t={t} p={p} /></g>; })}
      {sh.c?.map((c, i) => <Cast key={i} c={INT.has(sh.sc) ? { ...c, s: (c.s ?? 1) * 1.4 } : c} t={t} p={p} />)}
    </g>
    <rect y={SC - 30} width={W} height={H - SC + 30} fill="url(#kground)" /><Finish lum={0} />{dim > 0 && <rect width={W} height={H} fill="#000" opacity={dim} />}</svg>);
};

export const KelirEp: React.FC = () => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps;
  const ci = Math.max(0, T.findIndex((c, i) => t >= c.start && (t < c.end || i === T.length - 1))), c = T[ci];
  const s0 = c.speech[0] - 0.12, s1 = Math.min(c.end + 0.05, c.speech[1] + 0.55);
  const sub = cl((t - s0) / 0.22) * cl((s1 - t) / 0.22) * (t > 241.4 ? 0 : 1), end = cl((t - 240.0) / 2.4);
  const act = KS.map((sh, i) => ({ sh, i, a: SPAN[i][0], b: SPAN[i][1] })).filter((q) => t >= q.a - 0.5 && t < q.b + DIS + 0.5);
  return (<AbsoluteFill style={{ background: '#0a0603' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`}</style>
    {act.map(({ sh, i, a, b }) => { const sm = (u: number) => u * u * (3 - 2 * u), same = i > 0 && KS[i - 1].sc === sh.sc, d = sh.hard || i === 0 || same ? 0 : DIS, noDipNext = !KS[i + 1] || KS[i + 1].hard || KS[i + 1].sc === sh.sc, op = (d ? sm(cl((t - a - d / 2) / (d / 2))) : 1) * (noDipNext ? 1 : 1 - sm(cl((t - b) / (DIS / 2)))), ext = i < KS.length - 1 && !noDipNext ? DIS : 0;
      return (<Sequence key={i} from={Math.round(a * fps)} durationInFrames={Math.round((b - a + ext) * fps)}><AbsoluteFill style={{ opacity: op }}><KShotView sh={sh} t={t} g={a} dur={b - a} /></AbsoluteFill></Sequence>); })}
    <div style={{ position: 'absolute', top: 1396, width: '100%', textAlign: 'center', opacity: sub, padding: '0 56px', boxSizing: 'border-box' }}>
      {LABEL[ci] && <div style={{ fontFamily: 'Crimson', fontSize: 24, letterSpacing: 5, color: '#c8964f', marginBottom: 8 }}>{LABEL[ci]}</div>}
      {wrap(clean(c.text)).map((l, i) => <div key={i} style={{ fontFamily: 'Crimson', fontSize: 44, lineHeight: 1.22, color: DIALOG.has(ci) ? '#f0b255' : '#f1e6c8', textShadow: '0 2px 10px #000' }}>{l}</div>)}</div>
    <AbsoluteFill style={{ background: '#000', opacity: end }} />
    <Audio src={staticFile('bubrah.wav')} />
  </AbsoluteFill>);
};
