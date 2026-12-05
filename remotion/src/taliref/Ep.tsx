import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import timings from '../bus/tali.timings.json';
import { W, H, Grain, VignetteSvg } from '../jono/lib';
import { SCENES, SPAN } from './scenes';
import { Motes } from './fig';

const LABEL: Record<number, string> = { 6: 'BUDI', 7: 'WAHYU', 11: 'WAHYU', 12: 'MBAH KARTO', 13: 'WAHYU', 14: 'MBAH KARTO' };
const wrap = (s: string): string[] => { const w = s.split(' '), o: string[] = []; let x = ''; for (const a of w) { if ((x + ' ' + a).trim().length > 40 && x) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o; };

export const TaliRefEp: React.FC = () => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps;
  const ci = timings.findIndex((c, i) => t >= c.start && (t < c.end || i === timings.length - 1)), c = timings[Math.max(0, ci)], lf = t - c.start, dur = c.end - c.start;
  const sub = t > 88.4 ? 0 : Math.min(1, lf / 0.25) * Math.min(1, Math.max(0, (dur - lf) / 0.2 + 0.1));
  const lab = LABEL[ci];
  return (<AbsoluteFill style={{ background: '#050302' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`}</style>
    <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 0.27) * 6}px, ${Math.cos(t * 0.21) * 5}px) scale(1.02)` }}>{SCENES.map((S, i) => { const [a, b] = SPAN[i]; return (<Sequence key={i} from={Math.round(a * fps)} durationInFrames={Math.round((b - a) * fps)}><svg width={W} height={H} style={{ position: 'absolute' }}><S g={a} /></svg></Sequence>); })}
    <svg width={W} height={H} style={{ position: 'absolute', mixBlendMode: 'screen' }}><Motes t={t} /></svg></AbsoluteFill>
    <svg width={W} height={H} style={{ position: 'absolute' }}><defs><linearGradient id="bot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050302" stopOpacity="0" /><stop offset="0.12" stopColor="#050302" stopOpacity="0.96" /><stop offset="1" stopColor="#050302" /></linearGradient></defs>
      <rect y={1200} width={W} height={H - 1200} fill="url(#bot)" /><VignetteSvg /></svg>
    <Grain f={f} />
    <div style={{ position: 'absolute', top: 1396, width: '100%', textAlign: 'center', opacity: sub, padding: '0 56px', boxSizing: 'border-box' }}>
      {lab && <div style={{ fontFamily: 'Crimson', fontSize: 24, letterSpacing: 5, color: '#c8964f', marginBottom: 8 }}>{lab}</div>}
      {wrap(c.text).map((l, i) => <div key={i} style={{ fontFamily: 'Crimson', fontSize: 44, lineHeight: 1.22, color: c.k === 'd' ? '#f0b255' : '#f1e6c8', textShadow: '0 2px 10px #000' }}>{l}</div>)}</div>
    <Audio src={staticFile('tali.wav')} />
  </AbsoluteFill>);
};
