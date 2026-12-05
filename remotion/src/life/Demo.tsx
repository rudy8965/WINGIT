import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Fig, INK, Palm, Banana } from '../taliref/fig';
import { Cam } from './Cam';
import { ease, mouthAt, strideFor, vel } from './life';
import AMP from './demo.amp.json';

const S = 1.05, HZ = 0.9, GY = 600;
const speed = (t: number) => 150 * ease(t / 0.9) * (1 - ease((t - 5.6) / 1.2));
const TAB: number[] = (() => { const a = [300]; for (let i = 1; i <= 1000; i++) a.push(a[i - 1] + speed((i - 1) / 60) / 60); return a; })();
const posA = (t: number) => TAB[Math.min(TAB.length - 1, Math.max(0, Math.round(t * 60)))];
const win = (t: number, w: [number, number][]) => Math.max(...w.map(([a, b]) => ease((t - a) / 0.08) * (1 - ease((t - b) / 0.12))));

export const LifeDemo: React.FC = () => {
  const f = useCurrentFrame(), { width: W, height: H, fps } = useVideoConfig(), t = f / fps;
  const vA = speed(t), xA = posA(t), xB = posA(t) - 120;
  const gA = win(t, [[0.39, 1.87], [9.26, 11.2]]), gB = win(t, [[2.67, 4.71]]);
  const mA = mouthAt(AMP as number[], t, gA), mB = mouthAt(AMP as number[], t, gB);
  const common = { y: GY, s: S, t, walk: vA > 2 ? HZ : 0, stride: strideFor(vA, HZ, S), gait: 'natural' as const, vel: vA };
  return (<AbsoluteFill style={{ background: '#1a0f08' }}>
    <Audio src={staticFile('lifedemo.wav')} />
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a170a" /><stop offset=".55" stopColor="#a8662a" /><stop offset="1" stopColor="#dca35c" /></linearGradient>
        <radialGradient id="dm"><stop offset="0" stopColor="#ffe0a4" stopOpacity=".95" /><stop offset="1" stopColor="#f3ad5e" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#dg)" /><circle cx={W * 0.72} cy={H * 0.4} r={330} fill="url(#dm)" />
      <Cam t={t} W={W} H={H} follow={(u) => [(posA(u) + posA(u) - 120) / 2, 430]} zoom={(u) => 1 + 0.28 * ease((u - 5.4) / 2.2)} cx={0.46} cy={0.64}>
        {(c) => (<g>
          <g transform={`translate(${c.x * 0.75} 0)`}><path d={`M-600 ${GY - 40} Q0 ${GY - 180} 500 ${GY - 60} T1500 ${GY - 70} T2600 ${GY - 80} T3600 ${GY - 40} L3600 ${GY + 80} L-600 ${GY + 80} Z`} fill="#4a2c14" opacity={0.7} /></g>
          <g transform={`translate(${c.x * 0.35} 0)`}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <Palm key={i} x={i * 520 - 200} y={GY - 10} s={0.8 + (i % 3) * 0.15} t={t} col="#2c190b" />)}</g>
          <rect x={-800} y={GY} width={4400} height={500} fill="#150c07" /><rect x={-800} y={GY} width={4400} height={4} fill="#e0a762" opacity={0.4} />
          {[0, 1, 2, 3, 4, 5].map((i) => <Banana key={i} x={i * 640 + 100} y={GY + 30} s={0.9} t={t} />)}
          <Fig x={xB} dir={1} {...common} hair="long" skirt="kain" bun={false} mouth={mB} col={INK} />
          <Fig x={xA} dir={1} {...common} hat="peci" mouth={mA} col={INK} />
        </g>)}
      </Cam>
    </svg></AbsoluteFill>);
};
