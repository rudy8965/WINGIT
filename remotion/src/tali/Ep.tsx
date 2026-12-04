import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import timings from '../bus/tali.timings.json';
import { C, W, H, Grain, VignetteSvg } from '../jono/lib';
import { Fade, FADE } from '../larangan/Wave1';
import { TALI } from './Scenes';

export const TaliEp: React.FC = () => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps, items = timings;
  const ci = items.findIndex((c, i) => t >= c.start && (t < c.end || i === items.length - 1)), c = items[Math.max(0, ci)], lf = t - c.start, dur = c.end - c.start;
  const sub = Math.min(1, lf / 0.25) * Math.min(1, (dur - lf) / 0.2 + 0.1);
  const wrap = (s: string): string[] => { const w = s.split(' '), o: string[] = []; let x = ''; for (const a of w) { if ((x + ' ' + a).trim().length > 44 && x) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o.length > 2 ? [o.slice(0, Math.ceil(o.length / 2)).join(' '), o.slice(Math.ceil(o.length / 2)).join(' ')] : o; };
  return (<AbsoluteFill style={{ background: '#030405' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`}</style>
    {items.map((s, i) => { const st = Math.round((s.start - (i ? FADE : 0)) * fps), D = Math.round((s.end - s.start + (i ? FADE : 0)) * fps), S = TALI[i];
      return (<Sequence key={i} from={st} durationInFrames={D}><Fade fps={fps}><S /></Fade></Sequence>); })}
    <svg width={W} height={H} style={{ position: 'absolute' }}><VignetteSvg /></svg><Grain f={f} />
    <div style={{ position: 'absolute', top: 1380, height: 540, width: '100%', background: 'linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.75) 45%)' }} />
    <div style={{ position: 'absolute', top: 1600, width: '100%', textAlign: 'center', opacity: sub, padding: '0 36px', boxSizing: 'border-box' }}>
      {wrap(c.text).map((l, i) => <div key={i} style={{ fontFamily: 'Crimson', fontSize: 38, lineHeight: 1.25, color: c.k === 'd' ? C.amber : '#f1e8d0', textShadow: '0 2px 10px #000' }}>{l}</div>)}</div>
    <Audio src={staticFile('tali.wav')} />
  </AbsoluteFill>);
};
