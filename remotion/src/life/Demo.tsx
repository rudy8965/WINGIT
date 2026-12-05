import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Fig, INK } from '../taliref/fig';
import { Sky, Village, Near, Fireflies, Birds } from './Scene';
import { Sky2, World2, Theme } from './Scene2';
import { Cam } from './Cam';
import { Bed, Steps, LEVEL } from './Sfx';
import { ease, mouthAt, strideFor, vel } from './life';
import AMP from './demo.amp.json';

const S = 1.05, HZ = 0.9, GY = 600;
const speed = (t: number) => 150 * ease(t / 0.9) * (1 - ease((t - 5.6) / 1.2));
const TAB: number[] = (() => { const a = [300]; for (let i = 1; i <= 1000; i++) a.push(a[i - 1] + speed((i - 1) / 60) / 60); return a; })();
const posA = (t: number) => TAB[Math.min(TAB.length - 1, Math.max(0, Math.round(t * 60)))];
const win = (t: number, w: [number, number][]) => Math.max(...w.map(([a, b]) => ease((t - a) / 0.08) * (1 - ease((t - b) / 0.12))));

export const LifeDemo: React.FC<{ theme?: Theme }> = ({ theme }) => {
  const f = useCurrentFrame(), { width: W, height: H, fps } = useVideoConfig(), t = f / fps;
  const vA = speed(t), xA = posA(t), xB = posA(t) - 120;
  const gA = win(t, [[0.39, 1.87], [9.26, 11.2]]), gB = win(t, [[2.67, 4.71]]);
  const mA = mouthAt(AMP as number[], t, gA), mB = mouthAt(AMP as number[], t, gB);
  const common = { y: GY, s: S, t, walk: vA > 2 ? HZ : 0, stride: strideFor(vA, HZ, S), gait: 'natural' as const, vel: vA };
  return (<AbsoluteFill style={{ background: '#1a0f08' }}>
    <Audio src={staticFile('lifedemo.wav')} />
    <Bed file="crickets" vol={LEVEL.bed} dur={12} /><Bed file="wind" vol={LEVEL.wind} dur={12} />
    <Steps hz={HZ} dur={12} speedAt={speed} vol={LEVEL.step} />
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      {theme ? <Sky2 W={W} H={H} t={t} theme={theme} /> : <Sky W={W} H={H} t={t} />}
      <Cam t={t} W={W} H={H} follow={(u) => [(posA(u) + posA(u) - 120) / 2, 430]} zoom={(u) => 1 + 0.28 * ease((u - 5.4) / 2.2)} cx={0.46} cy={0.64}>
        {(c) => (<g>
          {theme ? <World2 cx={c.x} z={c.z} gy={GY} t={t} theme={theme} /> : <g><Village cx={c.x} z={c.z} gy={GY} t={t} /><Near cx={c.x} z={c.z} gy={GY} t={t} /><Fireflies t={t} cx={c.x} y={GY} /></g>}
          <Fig x={xB} dir={1} {...common} woman hair="bun" skirt="long" mouth={mB} col={INK} />
          <Fig x={xA} dir={1} {...common} hat="peci" mouth={mA} col={INK} />
        </g>)}
      </Cam>
      <g transform={`translate(0 0)`}><Birds t={t} x={W * 0.1} y={H * 0.16} col="#1a0d08" /></g>
    </svg></AbsoluteFill>);
};
