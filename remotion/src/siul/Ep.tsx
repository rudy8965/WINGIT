import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import timings from './timings.json';
import { W, H, Grain, VignetteSvg } from '../jono/lib';
import { Motes } from '../taliref/fig';
import { SCENES, SPAN } from './scenes';

const DIALOG = new Set([15, 21, 24, 29]);
const LABEL: Record<number, string> = { 15: 'PEMUDA', 21: 'IBU', 24: 'IBU' };
const wrap = (s: string): string[] => { const w = s.split(' '), o: string[] = []; let x = ''; for (const a of w) { if ((x + ' ' + a).trim().length > 38 && x) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o; };
export const SIUL_DUR = 126.68;

export const SiulEp: React.FC = () => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps;
  const T = timings as { k: number; start: number; end: number; text: string; speech: number[] }[];
  const ci = T.findIndex((c, i) => t >= c.start && (t < c.end || i === T.length - 1)), c = T[Math.max(0, ci)];
  const s0 = c.speech[0] - 0.12, s1 = Math.min(c.end + 0.05, c.speech[1] + 0.55);
  const sub = Math.min(1, Math.max(0, (t - s0) / 0.22)) * Math.min(1, Math.max(0, (s1 - t) / 0.22)) * (t > 125.9 ? 0 : 1);
  return (<AbsoluteFill style={{ background: '#050302' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`}</style>
    <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 0.27) * 6}px, ${Math.cos(t * 0.21) * 5}px) scale(1.02)` }}>
      {SCENES.map((S, i) => { const [a, b] = SPAN[i]; return (<Sequence key={i} from={Math.round(a * fps)} durationInFrames={Math.round((b - a) * fps)}><svg width={W} height={H} style={{ position: 'absolute' }}><S g={a} /></svg></Sequence>); })}
      <svg width={W} height={H} style={{ position: 'absolute', mixBlendMode: 'screen' }}><Motes t={t} /></svg></AbsoluteFill>
    <svg width={W} height={H} style={{ position: 'absolute' }}><defs><linearGradient id="bot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050302" stopOpacity="0" /><stop offset="0.12" stopColor="#050302" stopOpacity="0.96" /><stop offset="1" stopColor="#050302" /></linearGradient></defs>
      <rect y={1200} width={W} height={H - 1200} fill="url(#bot)" /><VignetteSvg /></svg>
    <Grain f={f} />
    <div style={{ position: 'absolute', top: 1396, width: '100%', textAlign: 'center', opacity: sub, padding: '0 56px', boxSizing: 'border-box' }}>
      {LABEL[c.k] && <div style={{ fontFamily: 'Crimson', fontSize: 24, letterSpacing: 5, color: '#c8964f', marginBottom: 8 }}>{LABEL[c.k]}</div>}
      {wrap(c.text).map((l, i) => <div key={i} style={{ fontFamily: 'Crimson', fontSize: 44, lineHeight: 1.22, color: DIALOG.has(c.k) ? '#f0b255' : '#f1e6c8', textShadow: '0 2px 10px #000' }}>{l}</div>)}</div>
    <Audio src={staticFile('siul.wav')} />
  </AbsoluteFill>);
};
