import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

// Komposisi uji: memastikan Remotion terpasang dan bisa dirender (9:16).
export const Hello: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 20, 70, 90], [0, 1, 1, 0]);
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(#a38660,#2d1a0b)', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ color: '#f3e9d2', fontSize: 72, fontFamily: 'serif', opacity: o }}>RH STORY · Remotion</div>
    </AbsoluteFill>
  );
};
