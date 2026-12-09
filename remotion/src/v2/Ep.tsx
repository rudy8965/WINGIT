import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import timings from '../../../docs/timings-desa-magrib.json';
import { W, H, cl, sm, sn, mixc, CamCtx, Defs, Finish } from './base';
import { build, Shot, TRD } from './shots';
import './dress1';
import './dress2';
import './dress3';
import { SETS } from './registry';

export const V2_DUR = 611.2;
type TT = { wt: [number, number][]; k: number; start: number; end: number; text: string; speaker: string; speech: [number, number] };
const T = timings as unknown as TT[];
const SHOTS: Shot[] = build();
const tAt = (a: TT, f: number) => { const w = a.wt; if (f <= 0) return w[0][1]; for (let j = 1; j < w.length; j++) if (f <= w[j][0]) { const u = (f - w[j - 1][0]) / Math.max(1e-6, w[j][0] - w[j - 1][0]); return w[j - 1][1] + u * (w[j][1] - w[j - 1][1]); } return w[w.length - 1][1]; };
const sA = (k: number) => { const i = Math.min(T.length - 1, Math.floor(k)), a = T[i], f = k - i; return f < 1e-6 ? a.start : tAt(a, f); };
export const SPAN: [number, number][] = SHOTS.map((s) => [sA(s.r[0]), s.r[1] >= T.length ? 607.91 : sA(s.r[1])]);
const OPAQ = (i: number) => SHOTS[i]?.tr ?? 'HARD';

const ease = (e: 'io' | 'out' | 'lin', p: number) => { const q = cl(p), ex = p < 0 ? p : p > 1 ? p - 1 : 0; if (e === 'lin') return p; if (e === 'out') return 1 - Math.pow(1 - q, 3) + ex * 0.25; return 0.5 * q + 0.5 * sm(q) + ex * 0.5; };
const resolve = (o: Record<string, any>, p: number) => { const q: Record<string, any> = { ...o }; for (const k of Object.keys(o)) if (k.endsWith('R') && Array.isArray(o[k])) q[k.slice(0, -1)] = mixc(o[k][0], o[k][1], cl(p)); return q; };

const ShotView: React.FC<{ s: Shot; t: number; a: number; b: number }> = ({ s, t, a, b }) => {
  const p = (t - a) / Math.max(0.1, b - a), e = ease(s.cam.ease, p), c = s.cam;
  const z = mixc(c.z[0], c.z[1], e), fx = c.f[0], fy = c.f[1];
  const sh = c.shake, cx = mixc(c.pan[0], c.pan[2], e) + 3 * sn(t * 0.7 + s.no) + sh * (7 * sn(t * 19 + s.no) + 4 * sn(t * 31)), cy = mixc(c.pan[1], c.pan[3], e) + 2.5 * sn(t * 0.55 + s.no * 2) + sh * (6 * sn(t * 23) + 3 * sn(t * 37));
  const cam = { z, fx, fy, cx, cy, fd: mixc(c.fd[0], c.fd[1], cl(e)), rk: c.rk, t };
  const Set = SETS[s.set] ?? SETS.X, o = { ...resolve(s.o, p), _p: cl(p), cast: s.cast };
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute' }}><Defs />
    <g transform={`translate(${fx} ${fy}) scale(${z}) translate(${-fx} ${-fy}) translate(${-cx / z} ${-cy / z})`}><CamCtx.Provider value={cam}><Set t={t} o={o} /></CamCtx.Provider></g>
    <Finish /></svg>);
};

const wrap = (s: string): string[] => { if (s.length <= 64) return [s]; const w = s.split(' '), n = Math.ceil(s.length / 62), tgt = s.length / n, o: string[] = []; let x = ''; for (const a of w) { if (x && (x + ' ' + a).length > tgt + 4 && o.length < n - 1) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o; };
const MAXC = 112;
const chunks = (s: string): string[] => { if (s.length <= MAXC) return [s]; const parts: string[] = []; let rest = s; while (rest.length > MAXC) { let cut = -1; for (const m of rest.matchAll(/[.,;:…!?] /g)) { const i = (m.index ?? 0) + 1; if (i >= 36 && i <= MAXC) cut = i; } if (cut < 0) cut = rest.lastIndexOf(' ', MAXC); parts.push(rest.slice(0, cut).trim()); rest = rest.slice(cut).trim(); } if (rest) parts.push(rest); return parts; };
const cueAt = (c: TT, t: number) => { const ps = chunks(c.text), tot = ps.reduce((a, b) => a + b.length, 0), a0 = c.speech[0] - 0.1, a1 = c.speech[1] + 0.4, span = Math.max(0.3, a1 - a0); const ct = (acc: number) => (acc <= 0 ? a0 : tAt(c, acc / tot) - 0.05); let acc = 0, idx = 0; for (let i = 0; i < ps.length; i++) { if (t >= ct(acc)) idx = i; acc += ps[i].length; } const pre = ps.slice(0, idx).reduce((a, b) => a + b.length, 0), st = ct(pre), en = idx === ps.length - 1 ? a1 : ct(pre + ps[idx].length), last = idx === ps.length - 1, first = idx === 0; return { text: ps[idx], op: (first ? cl((t - a0) / 0.15) : cl((t - st) / 0.08)) * (last ? cl((a1 - t) / 0.18) : cl((en - t) / 0.08)) }; };
const LABELS: Record<string, string> = { Jatmiko: 'JATMIKO', Nenek: 'NENEK WARUNG', Petugas: 'PETUGAS', Suara: 'SUARA', Perempuan: 'PEREMPUAN' };

export const DesaV2: React.FC = () => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps;
  const ci = Math.max(0, T.findIndex((c, i) => t >= c.start && (t < c.end || i === T.length - 1))), c = T[ci];
  const end = cl((t - 608.0) / 3.0);
  // jendela transisi: shot i terlihat dari (a - dIn/2) sampai (b + dOut/2)
  const act: { i: number; a: number; b: number; ws: number; we: number }[] = [];
  SHOTS.forEach((s, i) => { const [a, b] = SPAN[i], dIn = TRD[s.tr], dOut = SHOTS[i + 1] ? TRD[SHOTS[i + 1].tr] : 0, ws = s.tr === 'GELAP' ? a : a - dIn / 2, we = SHOTS[i + 1]?.tr === 'GELAP' ? b : b + dOut / 2; if (t >= ws - 0.05 && t < we + 0.05) act.push({ i, a, b, ws, we }); });
  // efek lapisan atas pada transisi aktif
  let fog = 0, flash = 0;
  SHOTS.forEach((s, i) => { if (i === 0) return; const d = TRD[s.tr], a = SPAN[i][0], u = d ? (t - (a - d / 2)) / d : -1; if (u >= 0 && u <= 1) { if (s.tr === 'KABUT') fog = Math.max(fog, Math.sin(Math.PI * u) * 0.9); if (s.tr === 'LAMPU') flash = Math.max(flash, Math.pow(Math.sin(Math.PI * u), 2) * 0.85); } });
  return (<AbsoluteFill style={{ background: '#050403' }}>
    <style>{`@font-face{font-family:'Alegreya';src:url(${staticFile('fonts/AlegreyaSans-500.woff2')});}@font-face{font-family:'Special Elite';src:url(${staticFile('fonts/special-elite.woff2')});}@font-face{font-family:'IMFell';src:url(${staticFile('fonts/IMFell-Italic.woff2')});}`}</style>
    {act.map(({ i, a, b, ws, we }) => { const s = SHOTS[i], d = TRD[s.tr], nx = SHOTS[i + 1], dn = nx ? TRD[nx.tr] : 0;
      let op = 1; if (d) { op = s.tr === 'GELAP' ? sm(cl((t - a) / (d / 2))) : sm(cl((t - (a - d / 2)) / d)); }
      if (nx && nx.tr === 'GELAP' && dn) op *= 1 - sm(cl((t - (b - dn / 2)) / (dn / 2)));
      const wu = s.tr === 'WHIP' && d ? cl((t - (a - d / 2)) / d) : 1, wo = nx && nx.tr === 'WHIP' && dn ? cl((t - (b - dn / 2)) / dn) : 0, tx = (1 - wu) * 320 - wo * 320, bl = s.tr === 'WHIP' && wu < 1 ? 16 * Math.sin(Math.PI * wu) : nx && nx.tr === 'WHIP' && wo > 0 ? 16 * Math.sin(Math.PI * wo) : 0;
      return (<Sequence key={i} from={Math.max(0, Math.round(ws * fps))} durationInFrames={Math.max(1, Math.round((we - ws) * fps) + 2)}><AbsoluteFill style={{ opacity: op, transform: `translateX(${tx}px)`, filter: bl > 0.5 ? `blur(${bl.toFixed(1)}px)` : undefined }}><ShotView s={s} t={t} a={a} b={b} /></AbsoluteFill></Sequence>); })}
    {fog > 0 && <AbsoluteFill style={{ opacity: fog, background: 'radial-gradient(ellipse at 50% 60%, rgba(176,190,215,0.9), rgba(70,84,112,0.85) 70%)', mixBlendMode: 'screen' }} />}
    {flash > 0 && <AbsoluteFill style={{ opacity: flash, background: 'radial-gradient(ellipse at 50% 55%, #fff6d0, #ffb040 70%)', mixBlendMode: 'screen' }} />}
    {(() => { const cu = cueAt(c, t), dlg = c.speaker !== 'Narator', ghost = c.speaker === 'Suara' || c.speaker === 'Perempuan', op = cu.op * (t > 608.4 ? 0 : 1); return (<div style={{ position: 'absolute', top: 842, width: '100%', textAlign: 'center', opacity: op, padding: '0 180px', boxSizing: 'border-box' }}>
      {dlg && !ghost && LABELS[c.speaker] && <div style={{ fontFamily: 'Alegreya', fontSize: 22, letterSpacing: 6, color: '#c8964f', marginBottom: 6, textShadow: '0 2px 8px rgba(20,8,0,0.8)' }}>{LABELS[c.speaker]}</div>}
      {wrap(cu.text).map((l, i) => <div key={i} style={{ fontFamily: ghost ? 'IMFell' : 'Alegreya', fontStyle: ghost ? 'italic' : 'normal', fontSize: ghost ? 54 : 52, lineHeight: 1.2, color: dlg && !ghost ? '#dea34e' : '#f2dbb5', textShadow: '0 2px 10px rgba(20,8,0,0.8), 0 0 16px rgba(255,200,120,0.16)' }}>{l}</div>)}</div>); })()}
    <AbsoluteFill style={{ background: '#000', opacity: end }} />
    <Audio src={staticFile('desa-magrib.wav')} />
  </AbsoluteFill>);
};
