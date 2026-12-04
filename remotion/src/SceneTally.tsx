import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Figure, ease } from './kit';

// Adegan tulis-tangan: dinding papan penuh garis arang; Mama Selfi menunjuk satu garis, Bapa Markus menunduk.
const tallies = (() => { let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; const a: React.ReactElement[] = [];
  for (let j = 0; j < 14; j++) for (let i = 0; i < 17; i++) { const x = 20 + i * 64 + r() * 8, y = 90 + j * 62 + r() * 6, n = 1 + Math.floor(r() * 5);
    for (let k = 0; k < Math.min(n, 4); k++) a.push(<line key={`${i}-${j}-${k}`} x1={x + k * 9} y1={y} x2={x + k * 9 + r() * 2} y2={y + 38} stroke="#2a1a0c" strokeWidth={2.6} opacity={0.6} />);
    if (n >= 5) a.push(<line key={`${i}-${j}-c`} x1={x - 4} y1={y + 32} x2={x + 38} y2={y + 4} stroke="#2a1a0c" strokeWidth={2.6} opacity={0.6} />); } return a; })();

export const SceneTally: React.FC = () => {
  const f = useCurrentFrame();
  const point = ease(f, 10, 40, 0, 1), bow = ease(f, 30, 80, 0, 1), sway = Math.sin(f / 18) * 1.2;
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(#a38660,#e0b878)' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><radialGradient id="gl" cx="50%" cy="50%" r="60%"><stop offset="0" stopColor="#f7d9a0" stopOpacity=".8" /><stop offset="1" stopColor="#f7d9a0" stopOpacity="0" /></radialGradient></defs>
        <rect width={1080} height={1200} fill="url(#gl)" />
        <g transform="translate(-60 0) scale(1.1)">{tallies}</g>
        <rect x={0} y={1190} width={1080} height={730} fill="#150d07" />
        <Figure x={330} gy={1190} s={2.3} kind="woman" hair="bun" skirt accent="#e8b25c" pose={{ torso: sway, lArm: [6, 8], rArm: [-100 * point - 8, -14 * point], lLeg: [2, 0], rLeg: [-2, 0] }} />
        <Figure x={770} gy={1190} s={2.3} flip kind="man" hair="cap" pose={{ torso: 16 * bow + sway, head: 14 * bow, lArm: [6, 10], rArm: [-6, -12], y: 6 * bow, lLeg: [4 * bow, 0], rLeg: [-3, 6 * bow] }} />
      </svg>
    </AbsoluteFill>
  );
};
