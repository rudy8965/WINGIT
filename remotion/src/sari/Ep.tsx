import React from 'react';
import { Cine, ghostJitter } from './Cine';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { W, H, Grain, VignetteSvg } from '../jono/lib';
import { Motes } from '../taliref/fig';
import { ShotView, T, SPK, ghostFactor } from './engine';
import { SHOTS } from './shots';

export const SARI_DUR = 1070.0, DIS = 0.8;
const DIALOG = new Set<number>([19, 31, 32, 35, 38, 40, 42, 44, 46, 48, 63, 66, 68, 75, 92, 94, 95, 96, 112, 116, 119, 186, 193, 195, 197, 201, 205, 211, 224, 226, 228, 230, 232, 234, 245, 257, 259, 263, 278, 288, 294]);
for (let k = 145; k <= 158; k++) DIALOG.add(k); DIALOG.add(166);
const LABEL: Record<number, string> = { 19: 'ARDI', 31: 'PAK WIRYO', 32: 'ARDI', 35: 'PAK WIRYO', 38: 'PAK WIRYO', 40: 'ARDI', 42: 'PAK WIRYO', 44: 'PAK WIRYO', 46: 'ARDI', 48: 'PAK WIRYO', 63: 'SUARA', 66: 'SUARA', 68: 'ARDI', 75: 'SUARA', 92: 'ARDI', 94: 'PAK WIRYO', 95: 'ARDI', 96: 'PAK WIRYO', 112: 'SUARA', 116: 'SUARA', 119: 'SUARA', 145: 'SURAT IBU', 166: 'TULISAN', 186: 'SARI', 193: 'SARI', 195: 'ARDI', 197: 'SARI', 201: 'SARI', 205: 'SUARA', 211: 'PAK WIRYO', 224: 'ARDI', 226: 'PAK WIRYO', 228: 'ARDI', 230: 'PAK WIRYO', 232: 'ARDI', 234: 'PAK WIRYO', 245: 'TULISAN', 257: 'NINGSIH', 259: 'ARDI', 263: 'SARI', 278: 'PESAN', 288: 'PESAN', 294: 'SARI' };
const wrap = (s: string): string[] => { const w = s.split(' '), o: string[] = []; let x = ''; for (const a of w) { if ((x + ' ' + a).trim().length > 36 && x) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o; };
const wrap2 = (s: string): string[] => { const w = s.split(' '), o: string[] = []; let x = ''; for (const a of w) { if ((x + ' ' + a).trim().length > 64 && x) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o; };
const clean = (s: string) => s.replace(/^"|"$/g, '');
export const SPAN: [number, number][] = SHOTS.map(sh => [T[sh.r[0]].start, sh.r[1] + 1 < T.length ? T[sh.r[1] + 1].start : SARI_DUR]);

export const SariEp: React.FC<{ wide?: boolean }> = ({ wide = false }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps;
  const ci = Math.max(0, T.findIndex((c, i) => t >= c.start && (t < c.end || i === T.length - 1))), c = T[ci];
  const s0 = c.speech[0] - 0.12, s1 = Math.min(c.end + 0.05, c.speech[1] + 0.55);
  const sub = Math.min(1, Math.max(0, (t - s0) / 0.22)) * Math.min(1, Math.max(0, (s1 - t) / 0.22)) * (t > 1068.9 ? 0 : 1);
  const end = Math.min(1, Math.max(0, (t - 1067.4) / 2.4));
  const act = SHOTS.map((sh, i) => ({ sh, i, a: SPAN[i][0], b: SPAN[i][1] })).filter(q => t >= q.a - 0.5 && t < q.b + DIS + 0.5);
  const cs = act.filter(q => t >= q.a).slice(-1)[0]?.sh ?? act[0]?.sh, gh = cs ? ghostFactor(cs, t) : 0, mood = cs?.m ?? 'night', jx = ghostJitter(t, gh);
  return (<AbsoluteFill style={{ background: '#030204' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`}</style>
    {wide ? (<>
    <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 0.27) * 6 + jx}px, ${Math.cos(t * 0.21) * 5}px) scale(1.02)`, filter: 'contrast(1.07) saturate(0.9)' }}>
      {act.map(({ sh, i, a, b }) => { const d = sh.hard || i === 0 ? 0 : DIS, op = d ? Math.min(1, Math.max(0, (t - a) / d)) : 1, nextHard = SHOTS[i + 1]?.hard, ext = i < SHOTS.length - 1 && !nextHard ? DIS : 0;
        return (<Sequence key={i} from={Math.round(a * fps)} durationInFrames={Math.round((b - a + ext) * fps)}><svg width={1920} height={1080} viewBox="-420 230 1920 1080" style={{ position: 'absolute', opacity: op }}><ShotView sh={sh} i={i} g={a} durS={b - a} wide /></svg></Sequence>); })}
      <svg width={1920} height={1080} style={{ position: 'absolute', mixBlendMode: 'screen' }}>{Array.from({ length: 60 }, (_, i) => { const y = (((Math.abs(Math.sin(i * 12.9)) * 1200 - t * (6 + (i % 7) * 2)) % 1100) + 1100) % 1100, x = Math.abs(Math.sin(i * 7.7 + 1)) * 1920 + Math.sin(t * 0.4 + i) * 20; return <circle key={i} cx={x} cy={y} r={1.4 + (i % 4)} fill="#ffe3b0" opacity={0.1 + (i % 5) * 0.05} />; })}</svg></AbsoluteFill>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.7) 100%)' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(3,2,4,0) 72%, rgba(3,2,4,0.88) 100%)' }} />
    <AbsoluteFill style={{ background: '#000', opacity: end }} />
    </>) : (<>
    <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 0.27) * 5 + jx}px, ${Math.cos(t * 0.21) * 4}px) scale(1.02)`, filter: 'contrast(1.07) saturate(0.9)' }}>
      {act.map(({ sh, i, a, b }) => { const d = sh.hard || i === 0 ? 0 : DIS, op = d ? Math.min(1, Math.max(0, (t - a) / d)) : 1, nextHard = SHOTS[i + 1]?.hard, ext = i < SHOTS.length - 1 && !nextHard ? DIS : 0;
        return (<Sequence key={i} from={Math.round(a * fps)} durationInFrames={Math.round((b - a + ext) * fps)}><svg width={W} height={H} style={{ position: 'absolute', opacity: op }}><ShotView sh={sh} i={i} g={a} durS={b - a} /></svg></Sequence>); })}
      <svg width={W} height={H} style={{ position: 'absolute', mixBlendMode: 'screen' }}><Motes t={t} /></svg></AbsoluteFill>
    <svg width={W} height={H} style={{ position: 'absolute' }}><defs><linearGradient id="bot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#030204" stopOpacity="0" /><stop offset="0.12" stopColor="#030204" stopOpacity="0.96" /><stop offset="1" stopColor="#030204" /></linearGradient></defs>
      <rect y={1200} width={W} height={H - 1200} fill="url(#bot)" /><VignetteSvg /><rect width={W} height={H} fill="#000" opacity={end} /></svg>
    </>)}
    <Cine t={t} mood={mood} gh={gh} W={wide ? 1920 : W} H={wide ? 1080 : H} />
    <Grain f={f} />
    {wide ? (<div style={{ position: 'absolute', left: 0, bottom: 44, width: '100%', textAlign: 'center', opacity: sub, padding: '0 160px', boxSizing: 'border-box' }}>
      {LABEL[ci] && <div style={{ fontFamily: 'Crimson', fontSize: 24, letterSpacing: 5, color: '#c8964f', marginBottom: 4 }}>{LABEL[ci]}</div>}
      {wrap2(clean(c.text)).map((l, i) => <div key={i} style={{ fontFamily: 'Crimson', fontSize: 40, lineHeight: 1.2, color: DIALOG.has(ci) ? '#f0b255' : '#f1e6c8', textShadow: '0 2px 12px #000, 0 0 4px #000' }}>{l}</div>)}</div>) : (<>
    <div style={{ position: 'absolute', top: 1396, width: '100%', textAlign: 'center', opacity: sub, padding: '0 56px', boxSizing: 'border-box' }}>
      {LABEL[ci] && <div style={{ fontFamily: 'Crimson', fontSize: 24, letterSpacing: 5, color: '#c8964f', marginBottom: 8 }}>{LABEL[ci]}</div>}
      {wrap(clean(c.text)).map((l, i) => <div key={i} style={{ fontFamily: 'Crimson', fontSize: 44, lineHeight: 1.22, color: DIALOG.has(ci) ? '#f0b255' : '#f1e6c8', textShadow: '0 2px 10px #000' }}>{l}</div>)}</div>
    </>)}
    <Audio src={staticFile('sari.wav')} />
  </AbsoluteFill>);
};

export const SariEpWide: React.FC = () => <SariEp wide />;
