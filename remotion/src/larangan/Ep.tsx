import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import timings from '../bus/larangan.timings.json';
import { C, W, H, Grain, VignetteSvg } from '../jono/lib';
import { SC, Fade, FADE } from './Wave1';
import { SC2 } from './Wave2';

export const ALL = [...SC, ...SC2];
export const LaranganEp: React.FC<{ from?: number; to?: number }> = ({ from = 0, to = 32 }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), items = timings.slice(from, to + 1), off = items[0].start, t = f / fps + off;
  const ci = items.findIndex((c, i) => t >= c.start && (t < c.end || i === items.length - 1)), c = items[Math.max(0, ci)], lf = t - c.start, dur = c.end - c.start;
  const sub = Math.min(1, lf / 0.25) * Math.min(1, (dur - lf) / 0.2 + 0.1);
  const wrap = (s: string): string[] => { const w = s.split(' '), o: string[] = []; let x = ''; for (const a of w) { if ((x + ' ' + a).trim().length > 44 && x) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o.length > 2 ? [o.slice(0, Math.ceil(o.length / 2)).join(' '), o.slice(Math.ceil(o.length / 2)).join(' ')] : o; };
  const isTitle = c.k === 't', tt = interpolate(t, [0.3, 1.2], [0, 1], { extrapolateRight: 'clamp' }), last = from + ci === 32;
  return (<AbsoluteFill style={{ background: '#030405' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`}</style>
    {items.map((s, i) => { const gi = from + i, st = Math.round((s.start - off - (i ? FADE : 0)) * fps), D = Math.round((s.end - s.start + (i ? FADE : 0)) * fps), S = ALL[gi];
      return (<Sequence key={i} from={st} durationInFrames={D}><Fade fps={fps}><S /></Fade></Sequence>); })}
    <svg width={W} height={H} style={{ position: 'absolute' }}><VignetteSvg /></svg>
    <Grain f={f} />
    {isTitle ? (<div style={{ position: 'absolute', top: 640, width: '100%', textAlign: 'center', opacity: tt, fontFamily: 'Crimson', color: '#efe3c6', textShadow: '0 4px 24px #000' }}>
      <div style={{ fontSize: 76, letterSpacing: 6, lineHeight: 1.15 }}>LARANGAN MEMBUKA<br />PINTU JAM 3 PAGI</div><div style={{ marginTop: 40, fontSize: 38, letterSpacing: 14, color: '#b9ab8a' }}>EPISODE 1</div></div>) : last ? (
      <div style={{ position: 'absolute', top: 880, width: '100%', textAlign: 'center', fontFamily: 'Crimson', color: '#efe3c6', fontSize: 62, letterSpacing: 12, opacity: interpolate(lf, [0.2, 0.9], [0, 1], { extrapolateRight: 'clamp' }) }}>BERSAMBUNG…</div>) : (<>
      <div style={{ position: 'absolute', top: 64, width: '100%', textAlign: 'center', fontFamily: 'Crimson', color: '#b9ab8a', fontSize: 30, letterSpacing: 7, opacity: 0.85 }}>LARANGAN MEMBUKA PINTU JAM 3 PAGI · EPISODE 1</div>
      <div style={{ position: 'absolute', top: 1380, height: 540, width: '100%', background: 'linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.75) 45%)' }} />
      <div style={{ position: 'absolute', top: 1600, width: '100%', textAlign: 'center', opacity: sub, padding: '0 36px', boxSizing: 'border-box' }}>
        {wrap(c.text).map((l, i) => <div key={i} style={{ fontFamily: 'Crimson', fontSize: 38, lineHeight: 1.25, color: c.k === 'd' ? C.amber : '#f1e8d0', textShadow: '0 2px 10px #000' }}>{l}</div>)}</div></>)}
    <Audio src={staticFile('larangan.wav')} startFrom={Math.round(off * fps)} endAt={Math.round(items[items.length - 1].end * fps)} />
  </AbsoluteFill>);
};
