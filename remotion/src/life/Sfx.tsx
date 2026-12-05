import React from 'react';
import { Audio, Sequence, staticFile, useVideoConfig } from 'remotion';

// SFX hemat: ambience sangat pelan di bawah suara + efek hanya di momen penting. Level 0..1 (relatif ke suara narasi = 1).
export const LEVEL = { bed: 0.09, wind: 0.07, step: 0.22, hit: 0.35 };

/** Ambience berulang dengan fade in/out. */
export const Bed: React.FC<{ file: 'crickets' | 'wind' | 'rain'; vol: number; dur: number; fade?: number }> = ({ file, vol, dur, fade = 1.5 }) => {
  const { fps } = useVideoConfig();
  return <Audio src={staticFile(`sfx/${file}.wav`)} loop volume={(f) => { const t = f / fps; return vol * Math.min(1, t / fade, Math.max(0, (dur - t) / fade)); }} />;
};
/** Satu efek pada detik `at`. */
export const Cue: React.FC<{ file: string; at: number; vol?: number }> = ({ file, at, vol = LEVEL.hit }) => {
  const { fps } = useVideoConfig();
  return <Sequence from={Math.round(at * fps)} layout="none"><Audio src={staticFile(`sfx/${file}.wav`)} volume={vol} /></Sequence>;
};
/** Waktu tumit menapak untuk kadens hz (siklus/dtk): kaki A di n/hz, kaki B di (n+.5)/hz; hanya saat kecepatan > 20. */
export const stepTimes = (hz: number, dur: number, speedAt: (t: number) => number) => {
  const o: { t: number; v: number }[] = [];
  for (let n = 0; n / hz < dur; n++) for (const off of [0, 0.5]) { const t = (n + off) / hz, v = speedAt(t); if (t < dur && v > 20) o.push({ t, v }); }
  return o.sort((a, b) => a.t - b.t);
};
export const Steps: React.FC<{ hz: number; dur: number; speedAt: (t: number) => number; vol?: number; pitch?: number }> = ({ hz, dur, speedAt, vol = LEVEL.step, pitch = 3 }) => (
  <>{stepTimes(hz, dur, speedAt).map((s, i) => <Cue key={i} file={`step${(i * 7 + pitch) % 3}`} at={s.t} vol={vol * Math.min(1, s.v / 150) * (0.85 + 0.15 * ((i * 37) % 5) / 4)} />)}</>
);
