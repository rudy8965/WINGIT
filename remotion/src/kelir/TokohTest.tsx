import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Tokoh } from './tokoh';
export const TokohTest: React.FC = () => {
  const t = useCurrentFrame() / 60;
  const baris = (y: number, items: Omit<React.ComponentProps<typeof Tokoh>, 'y'>[]) => items.map((p, i) => <Tokoh key={`${y}${i}`} {...p} t={t + i * 0.7} y={y} />);
  return (<AbsoluteFill style={{ background: 'radial-gradient(ellipse at 60% 35%, #f0b45a, #b8691f 55%, #4a2208)' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {baris(780, [
        { x: 110, s: 0.62, hat: 'peci' }, { x: 290, s: 0.6, tall: 0.96, fat: 1.18, hat: 'kopiah', shirt: '#cfc6ae' },
        { x: 470, s: 0.62, hat: 'caping', hold: 'cangkul', shirt: '#6a5a3c', arm: [10, 50] }, { x: 650, s: 0.6, tall: 0.93, lean: 12, bald: true, hold: 'tongkat', shirt: '#b9b09a', arm: [18, 20] },
        { x: 850, s: 0.64, tall: 1.06, fat: 0.9, hat: 'sorban', sarung: true, shirt: '#d6cdb6' }, { x: 990, s: 0.4, tall: 1.0, shirt: '#c9a24a' },
      ])}
      {baris(1500, [
        { x: 130, s: 0.62, w: true, hijab: true }, { x: 330, s: 0.6, w: true, fat: 1.2, tall: 0.96 },
        { x: 530, s: 0.6, w: true, lean: 12, tall: 0.92, hold: 'tongkat', arm: [18, 20] }, { x: 730, s: 0.62, w: true, hijab: true, fat: 0.92, tall: 1.04 },
        { x: 940, s: 0.42, w: true },
      ])}
    </svg></AbsoluteFill>);
};
