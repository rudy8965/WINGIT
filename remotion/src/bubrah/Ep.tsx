import React from 'react';
import { Cine, ghostJitter } from './Cine';
import { KelirDefs } from './Kelir';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { W, H, Grain, VignetteSvg } from '../jono/lib';
import { Motes } from '../taliref/fig';
import { ShotView, T, SPK, ghostFactor } from './engine';
import { SHOTS } from './shots';

export const BUB_DUR = 242.49, DIS = 0.8;
const DIALOG = new Set<number>([17, 27, 34, 41, 44, 51]);
const LABEL: Record<number, string> = { 17: 'SUARA', 27: 'PEREMPUAN TUA', 34: 'WIRYO', 41: 'PEREMPUAN TUA', 44: 'PEREMPUAN TUA', 51: 'TULISAN' };
const wrap = (s: string): string[] => { const w = s.split(' '), o: string[] = []; let x = ''; for (const a of w) { if ((x + ' ' + a).trim().length > 36 && x) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o; };
const wrap2 = (s: string): string[] => { const w = s.split(' '), o: string[] = []; let x = ''; for (const a of w) { if ((x + ' ' + a).trim().length > 64 && x) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o; };
const clean = (s: string) => s.replace(/^"|"$/g, '');
export const SPAN: [number, number][] = SHOTS.map(sh => [T[sh.r[0]].start, sh.r[1] + 1 < T.length ? T[sh.r[1] + 1].start : BUB_DUR]);

export const BubrahEp: React.FC<{ wide?: boolean }> = ({ wide = false }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps;
  const ci = Math.max(0, T.findIndex((c, i) => t >= c.start && (t < c.end || i === T.length - 1))), c = T[ci];
  const s0 = c.speech[0] - 0.12, s1 = Math.min(c.end + 0.05, c.speech[1] + 0.55);
  const sub = Math.min(1, Math.max(0, (t - s0) / 0.22)) * Math.min(1, Math.max(0, (s1 - t) / 0.22)) * (t > 241.4 ? 0 : 1);
  const end = Math.min(1, Math.max(0, (t - 240.0) / 2.4));
  const act = SHOTS.map((sh, i) => ({ sh, i, a: SPAN[i][0], b: SPAN[i][1] })).filter(q => t >= q.a - 0.5 && t < q.b + DIS + 0.5);
  const cs = act.filter(q => t >= q.a).slice(-1)[0]?.sh ?? act[0]?.sh, gh = cs ? ghostFactor(cs, t) : 0, mood = cs?.m ?? 'night', jx = ghostJitter(t, gh);
  return (<AbsoluteFill style={{ background: '#090603' }}>
    <KelirDefs />
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`}</style>
    {wide ? (<>
    <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 0.27) * 6 + jx}px, ${Math.cos(t * 0.21) * 5}px) scale(1.02)`, filter: 'url(#kelirG) contrast(1.06)' }}>
      {act.map(({ sh, i, a, b }) => { const d = sh.hard || i === 0 ? 0 : DIS, op = d ? Math.min(1, Math.max(0, (t - a) / d)) : 1, nextHard = SHOTS[i + 1]?.hard, ext = i < SHOTS.length - 1 && !nextHard ? DIS : 0;
        return (<Sequence key={i} from={Math.round(a * fps)} durationInFrames={Math.round((b - a + ext) * fps)}><svg width={1920} height={1080} viewBox="-420 230 1920 1080" style={{ position: 'absolute', opacity: op }}><ShotView sh={sh} i={i} g={a} durS={b - a} wide /></svg></Sequence>); })}
      <svg width={1920} height={1080} style={{ position: 'absolute', mixBlendMode: 'screen' }}>{Array.from({ length: 60 }, (_, i) => { const y = (((Math.abs(Math.sin(i * 12.9)) * 1200 - t * (6 + (i % 7) * 2)) % 1100) + 1100) % 1100, x = Math.abs(Math.sin(i * 7.7 + 1)) * 1920 + Math.sin(t * 0.4 + i) * 20; return <circle key={i} cx={x} cy={y} r={1.4 + (i % 4)} fill="#ffe3b0" opacity={0.1 + (i % 5) * 0.05} />; })}</svg></AbsoluteFill>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(8,4,1,0.62) 100%)' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(9,6,3,0) 72%, rgba(9,6,3,0.88) 100%)' }} />
    <AbsoluteFill style={{ background: '#000', opacity: end }} />
    </>) : (<>
    <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 0.27) * 5 + jx}px, ${Math.cos(t * 0.21) * 4}px) scale(1.02)`, filter: 'url(#kelirG) contrast(1.06)' }}>
      {act.map(({ sh, i, a, b }) => { const d = sh.hard || i === 0 ? 0 : DIS, op = d ? Math.min(1, Math.max(0, (t - a) / d)) : 1, nextHard = SHOTS[i + 1]?.hard, ext = i < SHOTS.length - 1 && !nextHard ? DIS : 0;
        return (<Sequence key={i} from={Math.round(a * fps)} durationInFrames={Math.round((b - a + ext) * fps)}><svg width={W} height={H} style={{ position: 'absolute', opacity: op }}><ShotView sh={sh} i={i} g={a} durS={b - a} /></svg></Sequence>); })}
      <svg width={W} height={H} style={{ position: 'absolute', mixBlendMode: 'screen' }}><Motes t={t} /></svg></AbsoluteFill>
    <svg width={W} height={H} style={{ position: 'absolute' }}><defs><linearGradient id="bot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#090603" stopOpacity="0" /><stop offset="0.12" stopColor="#090603" stopOpacity="0.96" /><stop offset="1" stopColor="#090603" /></linearGradient></defs>
      <rect y={1200} width={W} height={H - 1200} fill="url(#bot)" /><VignetteSvg /><rect width={W} height={H} fill="#000" opacity={end} /></svg>
    </>)}
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 36%, rgba(255,176,72,${['day', 'dusk', 'warm'].includes(mood) ? 0.09 : 0.04}) 0%, rgba(255,150,40,0) 62%)`, mixBlendMode: 'screen' }} />
    <Cine t={t} mood={mood} gh={gh} W={wide ? 1920 : W} H={wide ? 1080 : H} />
    {!wide && <div style={{ position: 'absolute', left: 0, right: 0, top: 1180, bottom: 0, background: 'linear-gradient(180deg, rgba(9,6,3,0) 0%, #090603 22%)' }} />}
    <Grain f={f} />
    {wide ? (<div style={{ position: 'absolute', left: 0, bottom: 44, width: '100%', textAlign: 'center', opacity: sub, padding: '0 160px', boxSizing: 'border-box' }}>
      {LABEL[ci] && <div style={{ fontFamily: 'Crimson', fontSize: 24, letterSpacing: 5, color: '#c8964f', marginBottom: 4 }}>{LABEL[ci]}</div>}
      {wrap2(clean(c.text)).map((l, i) => <div key={i} style={{ fontFamily: 'Crimson', fontSize: 40, lineHeight: 1.2, color: DIALOG.has(ci) ? '#f0b255' : '#f1e6c8', textShadow: '0 2px 12px #000, 0 0 4px #000' }}>{l}</div>)}</div>) : (<>
    <div style={{ position: 'absolute', top: 1396, width: '100%', textAlign: 'center', opacity: sub, padding: '0 56px', boxSizing: 'border-box' }}>
      {LABEL[ci] && <div style={{ fontFamily: 'Crimson', fontSize: 24, letterSpacing: 5, color: '#c8964f', marginBottom: 8 }}>{LABEL[ci]}</div>}
      {wrap(clean(c.text)).map((l, i) => <div key={i} style={{ fontFamily: 'Crimson', fontSize: 44, lineHeight: 1.22, color: DIALOG.has(ci) ? '#f0b255' : '#f1e6c8', textShadow: '0 2px 10px #000' }}>{l}</div>)}</div>
    </>)}
    <Audio src={staticFile('bubrah.wav')} />
  </AbsoluteFill>);
};

export const BubrahEpWide: React.FC = () => <BubrahEp wide />;
