import React from 'react';
import { interpolate, Easing } from 'remotion';

// Kit adegan tulis-tangan: tokoh siluet berartikulasi (sudut sendi) digambar langsung sebagai SVG. Menghadap kanan; flip = menghadap kiri.
export const INK = '#0b0705';
export type Pose = { torso?: number; head?: number; lArm?: [number, number]; rArm?: [number, number]; lLeg?: [number, number]; rLeg?: [number, number]; y?: number; hip?: number };
export type Kind = 'man' | 'woman' | 'elder' | 'child';

// Anggota badan meruncing: pangkal lebar w0 → ujung w1, dua ruas (a = sudut sendi atas, b = sudut ruas bawah relatif).
const Seg: React.FC<{ len: number; w0: number; w1: number; fill?: string }> = ({ len, w0, w1, fill = INK }) => (
  <path d={`M${-w0 / 2} 0 Q${-w0 / 2 - 1} ${len * 0.4} ${-w1 / 2} ${len} L${w1 / 2} ${len} Q${w0 / 2 + 1} ${len * 0.4} ${w0 / 2} 0 Z`} fill={fill} />
);
const Limb: React.FC<{ l1: number; l2: number; w0: number; w1: number; w2: number; a: number; b: number; end?: React.ReactNode }> = ({ l1, l2, w0, w1, w2, a, b, end }) => (
  <g transform={`rotate(${a})`}><circle cx={0} cy={0} r={w0 / 2} fill={INK} /><Seg len={l1} w0={w0} w1={w1} />
    <g transform={`translate(0 ${l1}) rotate(${b})`}><circle r={w1 / 2} fill={INK} /><Seg len={l2} w0={w1} w1={w2} /><g transform={`translate(0 ${l2})`}>{end}</g></g></g>
);
const hand = <ellipse cx={0} cy={9} rx={9} ry={13} fill={INK} />;
const foot = <path d="M-11 -4 L-11 8 Q22 8 30 18 L-14 18 Z" fill={INK} />;

const DIM: Record<Kind, { s: number; leg: number; torso: number; sh: number }> = { man: { s: 1, leg: 100, torso: 150, sh: 38 }, woman: { s: 0.96, leg: 100, torso: 145, sh: 33 }, elder: { s: 0.93, leg: 96, torso: 140, sh: 34 }, child: { s: 0.62, leg: 90, torso: 120, sh: 28 } };

export const Figure: React.FC<{ x: number; gy: number; s?: number; flip?: boolean; pose?: Pose; kind?: Kind; hair?: 'bun' | 'cap' | 'veil' | 'bald' | 'none'; skirt?: boolean; accent?: string }> = ({ x, gy, s = 1, flip, pose = {}, kind = 'man', hair = 'none', skirt, accent }) => {
  const d = DIM[kind], p = { torso: 0, head: 0, lArm: [8, 10] as [number, number], rArm: [-8, -10] as [number, number], lLeg: [3, 0] as [number, number], rLeg: [-3, 0] as [number, number], y: 0, hip: 0, ...pose };
  const hipY = d.leg * 2 - 6; // tinggi pinggul dari tanah ≈ 2 ruas kaki
  return (
    <g transform={`translate(${x} ${gy}) scale(${(flip ? -1 : 1) * s * d.s} ${s * d.s})`}>
      <g transform={`translate(0 ${-hipY + p.y})`}>
        {/* kaki: ruas atas+bawah+telapak, berpangkal di pinggul */}
        <g transform="translate(-13 0)"><Limb l1={d.leg} l2={d.leg} w0={34} w1={26} w2={20} a={p.lLeg[0]} b={p.lLeg[1]} end={foot} /></g>
        <g transform="translate(13 0)"><Limb l1={d.leg} l2={d.leg} w0={34} w1={26} w2={20} a={p.rLeg[0]} b={p.rLeg[1]} end={foot} /></g>
        <g transform={`rotate(${p.torso} 0 0)`}>
          {/* badan: pinggul → pinggang → bahu */}
          <path d={`M-30 8 Q-26 ${-d.torso * 0.45} ${-d.sh} ${-d.torso * 0.9} L${d.sh} ${-d.torso * 0.9} Q28 ${-d.torso * 0.45} 30 8 Z`} fill={INK} />
          {skirt && <path d={`M-32 -4 Q-52 ${d.leg} -58 ${d.leg * 1.95} L58 ${d.leg * 1.95} Q52 ${d.leg} 32 -4 Z`} fill={INK} />}
          {accent && skirt && <rect x={-58} y={d.leg * 1.78} width={116} height={9} fill={accent} />}
          <g transform={`translate(${-d.sh + 4} ${-d.torso * 0.86})`}><Limb l1={72} l2={66} w0={24} w1={19} w2={15} a={p.lArm[0]} b={p.lArm[1]} end={hand} /></g>
          <g transform={`translate(${d.sh - 4} ${-d.torso * 0.86})`}><Limb l1={72} l2={66} w0={24} w1={19} w2={15} a={p.rArm[0]} b={p.rArm[1]} end={hand} /></g>
          <g transform={`translate(2 ${-d.torso * 0.9}) rotate(${p.head})`}>
            <path d="M-11 6 L-9 -22 L11 -22 L13 6 Z" fill={INK} />
            {/* kepala profil menghadap kanan: dahi, hidung, bibir, dagu */}
            <path d="M-24 -52 Q-26 -92 6 -96 Q36 -94 34 -62 L40 -50 L33 -46 L35 -38 L28 -32 L30 -24 Q8 -12 -10 -22 Q-24 -30 -24 -52 Z" fill={INK} />
            {hair === 'bun' && <><circle cx={-24} cy={-78} r={16} fill={INK} /><path d="M-26 -84 Q6 -112 32 -84 L30 -70 L-26 -66 Z" fill={INK} /></>}
            {hair === 'cap' && <path d="M-26 -66 Q4 -108 36 -70 L38 -62 L-26 -58 Z" fill={INK} />}
            {hair === 'veil' && <path d="M-36 -50 Q-34 -106 8 -104 Q44 -100 42 -52 L52 30 L-36 30 Z" fill={INK} />}
          </g>
        </g>
      </g>
    </g>
  );
};

export const ease = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], { easing: Easing.inOut(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
