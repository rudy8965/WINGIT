import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import timings from '../bubrah/timings.json';
import { W, H, SC, KDefs, Finish, R, LayerCtx, Tekstur } from './art';
import { SCENES, Hantu, CastItem } from './scenes';
import { Orang, handPos } from './orang';
import { KS, KShot } from './kshots';

export const KEL_DUR = 242.49, DIS = 0.45;
type TT = { k: number; start: number; end: number; text: string; speech: [number, number] };
const T = timings as TT[];
const INT = new Set(['kamar', 'kamarh', 'belakang']);
const EXT = new Set(['desa', 'luar', 'halaman', 'pagi', 'bambu']);
const DIALOG = new Set<number>([17, 27, 34, 41, 44, 51]);
const LABEL: Record<number, string> = { 17: 'SUARA', 27: 'PEREMPUAN TUA', 34: 'WIRYO', 41: 'PEREMPUAN TUA', 44: 'PEREMPUAN TUA', 51: 'TULISAN' };
const wrap = (s: string): string[] => { const w = s.split(' '), o: string[] = []; let x = ''; for (const a of w) { if ((x + ' ' + a).trim().length > 36 && x) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o; };
const clean = (s: string) => s.replace(/^"|"$/g, '');
// transisi: potong langsung, kecuali pindah luar<->dalam rumah (lompatan ruang/waktu) -> sekilas gelap
const OUTDOOR = new Set(['desa', 'luar', 'halaman', 'pagi', 'bambu', 'ttanah']);
const dipBetween = (a: string, b: string) => OUTDOOR.has(a) !== OUTDOOR.has(b);
const KABUT = new Set(['desa', 'luar', 'halaman', 'pagi', 'bambu', 'lorong']);
const sA = (k: number) => { const i = Math.min(T.length - 1, Math.floor(k)), a = T[i]; return a.start + (k - i) * (a.end - a.start); };
const cl = (v: number) => Math.min(1, Math.max(0, v));
export const SPAN: [number, number][] = KS.map((sh) => [sA(sh.r[0]), sh.r[1] >= T.length ? KEL_DUR : sA(sh.r[1])]);
const rv = (t: number, r: [number, number]) => cl((t - sA(r[0])) / Math.max(0.05, sA(r[1]) - sA(r[0])));

const resolveOpts = (o: Record<string, any>, t: number) => { const q: Record<string, any> = { ...o }; for (const key of Object.keys(o)) { if (key.endsWith('R') && Array.isArray(o[key])) { const base = key.slice(0, -1), v = rv(t, o[key] as [number, number]); if (base === 'retak') q.retak = 0.2 + 0.6 * v; else if (base === 'open') q.open = 0.4 * v; else q[base] = v; } } return q; };

const Cast: React.FC<{ c: CastItem; t: number; p: number }> = ({ c, t, p }) => {
  const vis = c.vis ? cl((t - sA(c.vis[0])) / 0.4) * cl((sA(c.vis[1]) - t) / 0.4) : 1;
  if (vis <= 0) return null;
  const x = Array.isArray(c.x) ? c.x[0] + (c.x[1] - c.x[0]) * p : c.x, s = (c.s ?? 1) * (c.k === 'duduk' ? 1.4 : c.k === 'nenek' ? 1.45 : c.k === 'hantu' ? 1 : 0.8), dir = (c.dir ?? 1) as 1 | -1;
  if (c.k === 'hantu') return <g opacity={vis}><Hantu x={x} y={c.y} s={s} t={t} /></g>;
  if (c.k === 'duduk') { const sU = s * 0.42, seat = c.y - 202 * sU; return <g opacity={vis}><g fill="#050302"><rect x={x - 250 * sU} y={seat} width={380 * sU} height={26 * sU} rx={4} /><rect x={x - 230 * sU} y={seat} width={22 * sU} height={c.y - seat} /><rect x={x + 90 * sU} y={seat} width={22 * sU} height={c.y - seat} /><rect x={x - 230 * sU} y={seat + 110 * sU} width={340 * sU} height={12 * sU} /></g><Orang k="wiryo" x={x} y={c.y} s={s} dir={-1} t={t} pose="duduk" arm={[18 + (c.lean ?? 0) * 0.4, 58]} lean={c.lean ?? 0} rim={c.rim ?? 'f'} /></g>; }
  if (c.k === 'tidur') return <g opacity={vis}><g transform={`translate(${x} ${c.y}) rotate(-90)`}><Orang k="wiryo" x={0} y={0} s={s} dir={1} t={t} pose="berdiri" rim={c.rim ?? 'f'} arm={[4, 6]} /></g></g>;
  if (c.k === 'nenek') {
    const inW = c.palu && t >= sA(c.palu[0]) && t <= sA(c.palu[1]), sw = inW ? 0.5 + 0.5 * Math.sin((t - sA(c.palu![0])) * 3.6) : 0.12, turn = Array.isArray(c.turn) ? cl((t - sA(c.turn[0])) / Math.max(0.05, sA(c.turn[1]) - sA(c.turn[0]))) : (c.turn ?? 0);
    return <g opacity={vis}><Orang k="nenek" x={x} y={c.y} s={s} dir={dir} t={t} pose="berdiri" rim={c.rim ?? 'f'} turn={turn} hold={c.point ? 'none' : 'palu'} arm={c.point ? [88, 0] : inW ? [152 - 86 * sw, -8] : [24, 6]} /></g>;
  }
  const wIn = c.palu && t >= sA(c.palu[0]) && t <= sA(c.palu[1]), wsw = wIn ? 0.5 + 0.5 * Math.sin((t - sA(c.palu![0])) * 3.6) : 0.12;
  const hp = { k: 'wiryo' as const, x, y: c.y, s, dir, arm: (c.palu ? [152 - 86 * wsw, -8] : c.torch ? [78, 6] : c.lantern ? [40, 26] : [5, 8]) as [number, number], pose: (c.walk ? 'jalan' : 'berdiri') as 'jalan' | 'berdiri' }, hand = handPos(hp);
  return (<g opacity={vis}>
    <Orang {...hp} t={t} walk={c.walk ?? 0} fear={c.fear ?? 0} rim={c.rim ?? 'f'} hold={c.palu ? 'palu' : c.torch ? 'senter' : c.lantern && !c.sh ? 'lampu' : 'none'} look={c.look ?? 0} />
    {c.torch && !c.sh && <g><path d={`M ${hand.x + dir * 8} ${hand.y + 4} L ${hand.x + dir * 520 * s} ${hand.y - 110 * s} L ${hand.x + dir * 520 * s} ${hand.y + 130 * s} Z`} fill="#ffe9a8" opacity={0.26} style={{ mixBlendMode: 'screen' }} /><circle cx={hand.x + dir * 10} cy={hand.y + 4} r={22 * s} fill="#fff0c0" opacity={0.95} /><circle cx={hand.x + dir * 10} cy={hand.y + 4} r={90 * s} fill="url(#kglow)" opacity={0.5} style={{ mixBlendMode: 'screen' }} /></g>}
  </g>);
};

const KShotView: React.FC<{ sh: KShot; t: number; g: number; dur: number }> = ({ sh, t, g, dur }) => {
  const p = cl((t - g) / Math.max(0.1, dur)), zz = sh.z ?? [1, 1.05], dz = Math.max(-0.024 * dur, Math.min(0.024 * dur, zz[1] - zz[0])), pe = p * p * (3 - 2 * p), z = Math.max(1.025, zz[0]) + dz * (0.5 * p + 0.5 * pe) + 0.004 * Math.sin(t * 0.7), ox = sh.ox ?? 540, oy = sh.oy ?? 700, dx = 10 * Math.sin(t * 0.55 + sh.r[0]) + 4 * Math.sin(t * 1.3), dy = 7 * Math.sin(t * 0.42 + 1 + sh.r[0]) + 2 * Math.sin(t * 1.9), pan: [number, number] = sh.pan ?? (EXT.has(sh.sc) ? [(sh.r[0] % 2 ? -1 : 1) * Math.min(26, Math.abs(dz) * 540 * 0.85), 0] : [0, 0]);
  const Sc = SCENES[sh.sc], o = resolveOpts(sh.o ?? {}, t), dim = sh.dim ? cl((t - sA(sh.dim)) / 1.2) : 0;
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute' }}><KDefs />
    <defs><filter id="kwob" filterUnits="userSpaceOnUse" x={-300} y={-300} width={W + 600} height={H + 600}><feTurbulence type="fractalNoise" baseFrequency="0.011 0.016" numOctaves={2} seed={4} result="n0" /><feOffset in="n0" dx={26 * Math.sin(t * 0.45)} dy={20 * Math.cos(t * 0.37)} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={7} xChannelSelector="R" yChannelSelector="G" /></filter></defs>
    <g filter="url(#kwob)"><g transform={`translate(${pan[0] * pe + dx} ${pan[1] * pe + dy}) translate(${ox} ${oy}) scale(${z}) translate(${-ox} ${-oy})`}>
      <LayerCtx.Provider value={{ z, ox, oy, px: pan[0] * pe + dx, py: pan[1] * pe + dy, sm: z }}><Sc t={t} o={o} /></LayerCtx.Provider>
      {(sh.lum ?? 0) > 0 && <rect x={-200} y={-200} width={W + 400} height={SC + 400} fill="#080402" opacity={(sh.lum ?? 0) * (1 + 0.05 * Math.sin(t * 9.5) + 0.03 * Math.sin(t * 17))} />}
      {o.lampu && (sh.lum ?? 0) > 0.2 && <circle cx={940} cy={830} r={360} fill="url(#kglow)" opacity={0.5 + 0.07 * Math.sin(t * 13) + 0.04 * Math.sin(t * 23)} style={{ mixBlendMode: 'screen' }} />}
      {INT.has(sh.sc) && sh.c?.map((c, i) => { const tc = sh.c?.find((q) => q.torch), cxn = Array.isArray(c.x) ? c.x[0] + (c.x[1] - c.x[0]) * p : c.x, tx = tc ? (Array.isArray(tc.x) ? tc.x[0] + (tc.x[1] - tc.x[0]) * p : tc.x) + (tc.dir ?? 1) * 98 * (tc.s ?? 1) : o.lampu ? 940 : sh.sc === 'kamar' ? 180 : 150, dx = c.torch ? -(c.dir ?? 1) * 46 : Math.max(-130, Math.min(130, (cxn - tx) * 0.22)); return <g key={'sh' + i} transform={`translate(${dx} -4) scale(1.02)`} opacity={0.26}><Cast c={{ ...c, s: (c.s ?? 1) * 1.4, sh: true }} t={t} p={p} /></g>; })}
      {sh.c?.map((c, i) => <Cast key={i} c={{ ...(INT.has(sh.sc) ? { ...c, s: (c.s ?? 1) * 1.4 } : c), ...((sh.sc === 'kamarh' || sh.sc === 'kamar' || sh.sc === 'belakang') ? { rim: 'none' as const } : {}) }} t={t} p={p} />)}
    </g></g>
    <rect y={SC - 30} width={W} height={H - SC + 30} fill="url(#kground)" /><Finish lum={0} /><Tekstur t={t} kabut={KABUT.has(sh.sc) ? 1 : 0.5} sinar={sh.sc === 'kamarh' || sh.sc === 'kamar' || sh.sc === 'belakang' || sh.sc.startsWith('t') || sh.sc === 'wajah' || sh.sc === 'atas' ? 0 : 1} />{dim > 0 && <rect width={W} height={H} fill="#000" opacity={dim} />}</svg>);
};

export const KelirEp: React.FC = () => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps;
  const ci = Math.max(0, T.findIndex((c, i) => t >= c.start && (t < c.end || i === T.length - 1))), c = T[ci];
  const s0 = c.speech[0] - 0.12, s1 = Math.min(c.end + 0.05, c.speech[1] + 0.55);
  const sub = cl((t - s0) / 0.22) * cl((s1 - t) / 0.22) * (t > 241.4 ? 0 : 1), end = cl((t - 240.0) / 2.4);
  const act = KS.map((sh, i) => ({ sh, i, a: SPAN[i][0], b: SPAN[i][1] })).filter((q) => t >= q.a - 0.5 && t < q.b + DIS + 0.5);
  return (<AbsoluteFill style={{ background: '#0a0603' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`}</style>
    {act.map(({ sh, i, a, b }) => { const sm = (u: number) => u * u * (3 - 2 * u), same = i > 0 && !dipBetween(KS[i - 1].sc, sh.sc), d = sh.hard || i === 0 || same ? 0 : DIS, noDipNext = !KS[i + 1] || KS[i + 1].hard || !dipBetween(sh.sc, KS[i + 1].sc), op = (d ? sm(cl((t - a - d / 2) / (d / 2))) : 1) * (noDipNext ? 1 : 1 - sm(cl((t - b) / (DIS / 2)))), ext = i < KS.length - 1 && !noDipNext ? DIS : 0;
      return (<Sequence key={i} from={Math.round(a * fps)} durationInFrames={Math.round((b - a + ext) * fps)}><AbsoluteFill style={{ opacity: op }}><KShotView sh={sh} t={t} g={a} dur={b - a} /></AbsoluteFill></Sequence>); })}
    <div style={{ position: 'absolute', top: 1396, width: '100%', textAlign: 'center', opacity: sub, padding: '0 56px', boxSizing: 'border-box' }}>
      {LABEL[ci] && <div style={{ fontFamily: 'Crimson', fontSize: 24, letterSpacing: 5, color: '#c8964f', marginBottom: 8 }}>{LABEL[ci]}</div>}
      {wrap(clean(c.text)).map((l, i) => <div key={i} style={{ fontFamily: 'Crimson', fontSize: 44, lineHeight: 1.22, color: DIALOG.has(ci) ? '#f0b255' : '#f1e6c8', textShadow: '0 2px 10px #000' }}>{l}</div>)}</div>
    <AbsoluteFill style={{ background: '#000', opacity: end }} />
    <Audio src={staticFile('bubrah.wav')} />
  </AbsoluteFill>);
};
