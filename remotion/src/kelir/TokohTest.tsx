import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Tokoh } from './tokoh';
// lembar gerak: tiap baris satu aksi, 5 kolom = 5 momen berurutan
export const TokohTest: React.FC = () => {
  const baris: [string, Omit<React.ComponentProps<typeof Tokoh>, 'x' | 'y' | 't' | 'ap'>, (k: number) => number][] = [
    ['jalan', { walk: 0.9 }, (k) => k * 0.28],
    ['palu', { aksi: 'palu', hold: 'palu' }, (k) => k * 0.2],
    ['tunjuk/menoleh', { aksi: 'tunjuk' }, (k) => k * 0.3],
    ['takut', { aksi: 'takut' }, (k) => k * 0.3],
    ['duduk', { sit: true, arm: [8, 30] }, (k) => k * 0.5],
  ];
  return (<AbsoluteFill style={{ background: 'radial-gradient(ellipse at 60% 35%, #f0b45a, #b8691f 55%, #4a2208)' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {baris.map(([n, p, tf], r) => [0, 1, 2, 3, 4].map((k) => <Tokoh key={`${r}${k}`} x={110 + k * 215} y={360 + r * 370} s={0.3} t={tf(k)} ap={k / 5} hat={r === 1 ? 'peci' : 'none'} {...p} />))}
      {baris.map(([n], r) => <text key={n} x={20} y={90 + r * 370} fill="#2a1408" fontSize={26} fontFamily="sans-serif">{n}</text>)}
    </svg></AbsoluteFill>);
};
