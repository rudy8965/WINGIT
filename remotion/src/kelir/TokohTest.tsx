import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Tokoh } from './tokoh';
export const TokohTest: React.FC = () => {
  const f = useCurrentFrame(), t = f / 60;
  return (<AbsoluteFill style={{ background: 'radial-gradient(ellipse at 60% 40%, #f0b45a, #b8691f 55%, #4a2208)' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect y={1300} width={1080} height={620} fill="#150a04" />
      {f < 60 && <g><Tokoh x={200} y={1300} s={0.9} t={t} />
      <Tokoh x={520} y={1300} s={0.9} t={t} walk={0.9} w />
      <Tokoh x={860} y={1300} s={0.9} dir={-1} t={t + 0.3} walk={0.9} /></g>}
      {f >= 60 && f < 90 && <g><Tokoh x={380} y={1950} s={1.7} t={t} arm={[10, 40]} w /></g>}{f >= 90 && <g><Tokoh x={380} y={1950} s={1.7} t={t} arm={[10, 40]} w hijab /></g>}
    </svg></AbsoluteFill>);
};
