import React from 'react';
import { interpolate, Easing } from 'remotion';

// Kit adegan tulis-tangan: tokoh siluet berartikulasi (sudut sendi per frame) digambar langsung sebagai SVG.
export const INK = '#0b0705';
export type Pose = { torso?: number; head?: number; lArm?: [number, number]; rArm?: [number, number]; lLeg?: [number, number]; rLeg?: [number, number]; y?: number };

const Limb: React.FC<{ len: number; w: number; a: number; b: number; fill?: string; children?: React.ReactNode }> = ({ len, w, a, b, fill = INK, children }) => (
  <g transform={`rotate(${a})`}><rect x={-w / 2} y={0} width={w} height={len} rx={w / 2} fill={fill} /><g transform={`translate(0 ${len}) rotate(${b})`}><rect x={-w * 0.45} y={0} width={w * 0.9} height={len * 0.95} rx={w * 0.45} fill={fill} />{children}</g></g>
);

export const Figure: React.FC<{ x: number; gy: number; s?: number; flip?: boolean; pose: Pose; hair?: 'bun' | 'cap' | 'veil' | 'none'; skirt?: boolean; accent?: string }> = ({ x, gy, s = 1, flip, pose, hair = 'none', skirt, accent }) => {
  const p = { torso: 0, head: 0, lArm: [10, 5] as [number, number], rArm: [-10, -5] as [number, number], lLeg: [2, 0] as [number, number], rLeg: [-2, 0] as [number, number], y: 0, ...pose };
  return (
    <g transform={`translate(${x} ${gy}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <g transform={`translate(0 ${-330 + p.y})`}>
        <g transform="translate(0 150)"><Limb len={85} w={30} a={p.lLeg[0]} b={p.lLeg[1]} /><Limb len={85} w={30} a={p.rLeg[0]} b={p.rLeg[1]} /></g>
        <g transform={`rotate(${p.torso} 0 150)`}>
          <path d="M-34 0 Q-40 70 -28 150 L28 150 Q40 70 34 0 Z" fill={INK} />
          {skirt && <path d="M-30 120 L-48 330 L48 330 L30 120 Z" fill={INK} />}
          {accent && <rect x={-46} y={300} width={92} height={10} fill={accent} />}
          <g transform="translate(-30 14)"><Limb len={70} w={22} a={p.lArm[0]} b={p.lArm[1]} /></g>
          <g transform="translate(30 14)"><Limb len={70} w={22} a={p.rArm[0]} b={p.rArm[1]} /></g>
          <g transform={`translate(0 -6) rotate(${p.head})`}>
            <rect x={-9} y={-18} width={18} height={26} fill={INK} />
            <ellipse cx={4} cy={-46} rx={30} ry={36} fill={INK} />
            {hair === 'bun' && <circle cx={-20} cy={-70} r={16} fill={INK} />}
            {hair === 'cap' && <path d="M-26 -62 Q4 -96 34 -62 L34 -52 L-26 -52 Z" fill={INK} />}
            {hair === 'veil' && <path d="M-34 -50 Q-30 -100 6 -96 Q40 -90 40 -40 L50 40 L-34 40 Z" fill={INK} />}
            <path d="M32 -48 l14 8 l-14 6 z" fill={INK} />
          </g>
        </g>
      </g>
    </g>
  );
};

export const ease = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], { easing: Easing.inOut(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
