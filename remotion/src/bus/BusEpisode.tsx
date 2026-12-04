import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import timings from './timings.json';
import { BUS_SCENES } from './scenes';
import { K } from './art';

const FPS = 30, XF = 10;
const CREAM = '#f1e8d0', AMBER = '#eaa84a';
const fonts = `@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`;
const wrap = (t: string, max = 36): string[] => { const w = t.split(' '), out: string[] = []; let c = ''; for (const x of w) { if ((c + ' ' + x).trim().length > max && c) { out.push(c); c = x; } else c = (c + ' ' + x).trim(); } if (c) out.push(c); return out.length > 2 ? [out.slice(0, Math.ceil(out.length / 2)).join(' '), out.slice(Math.ceil(out.length / 2)).join(' ')] : out; };
const marks = ['@kelirmalam', '@kelirmalamid'];

export const BusEpisode: React.FC<{ series?: string; part?: string }> = ({ series = 'PAK JONO', part = 'BAGIAN 1' }) => {
  const f = useCurrentFrame(), t = f / FPS;
  const cur = timings.findIndex((c, i) => t >= c.start && (t < c.end || i === timings.length - 1));
  const c = timings[Math.max(0, cur)], lf = f - c.start * FPS, dur = (c.end - c.start) * FPS;
  const sub = Math.min(1, lf / 8) * Math.min(1, (dur - lf) / 6 + 0.2);
  const wm = marks[Math.floor(t / 9) % 2], top = Math.floor(t / 18) % 2 === 0;
  return (
    <AbsoluteFill style={{ background: '#030405' }}>
      <style>{fonts}</style>
      {timings.map((s, i) => { const From = Math.round(s.start * FPS) - (i ? XF : 0), D = Math.round((s.end - s.start) * FPS) + (i ? XF : 0); const C = BUS_SCENES[i];
        return (<Sequence key={i} from={From} durationInFrames={D}><Fade><C dur={D} /></Fade></Sequence>); })}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.65) 100%)' }} />
      <AbsoluteFill style={{ opacity: 0.1, mixBlendMode: 'overlay' }}><svg width="100%" height="100%"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed={f % 6} /></filter><rect width="100%" height="100%" filter="url(#g)" /></svg></AbsoluteFill>
      <div style={{ position: 'absolute', top: 64, width: '100%', textAlign: 'center', fontFamily: 'Crimson', color: '#b9ab8a', fontSize: 30, letterSpacing: 7, opacity: 0.85 }}>{series} · {part}</div>
      <div style={{ position: 'absolute', [top ? 'top' : 'bottom']: top ? 112 : 130, left: 46, fontFamily: 'Crimson', color: '#cfc7b0', fontSize: 30, opacity: 0.5 }}>{wm}</div>
      <div style={{ position: 'absolute', top: 1380, height: 540, width: '100%', background: 'linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.75) 45%)' }} />
      <div style={{ position: 'absolute', top: 1500, width: '100%', textAlign: 'center', opacity: sub, padding: '0 90px', boxSizing: 'border-box' }}>
        {wrap(c.text).map((l, i) => <div key={i} style={{ fontFamily: 'Crimson', fontSize: 44, lineHeight: 1.25, color: c.k === 'd' ? AMBER : CREAM, textShadow: '0 2px 10px #000' }}>{l}</div>)}
      </div>
      <Audio src={staticFile('pakjono.wav')} />
    </AbsoluteFill>
  );
};
const Fade: React.FC<{ children: React.ReactNode }> = ({ children }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: interpolate(f, [0, XF], [0, 1], { extrapolateRight: 'clamp' }) }}>{children}</AbsoluteFill>; };
