import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Fig } from '../taliref/fig';
import { Sky2, World2 } from './Scene2';
import { LOOK, LOOK_MEN } from './looks';

export const LifeCast: React.FC<{ men?: boolean }> = ({ men }) => { const t = useCurrentFrame() / useVideoConfig().fps; const L: Record<string, object> = men ? LOOK_MEN : LOOK; const names = Object.keys(L);
  return (<AbsoluteFill><svg width={1920} height={720} viewBox="0 0 1920 720"><Sky2 W={1920} H={720} t={t} theme="sawah" /><World2 cx={960} z={1} gy={640} t={t} theme="sawah" />
    {names.map((n, i) => <Fig key={n} x={170 + i * 315} y={640} t={t} s={1.0} {...L[n]} />)}
    {names.map((n, i) => <text key={n} x={170 + i * 315} y={690} fill="#f6e2bd" fontSize={26} textAnchor="middle" fontFamily="sans-serif">{n}</text>)}</svg></AbsoluteFill>); };
