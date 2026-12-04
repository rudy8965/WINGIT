import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Figure, Pose, ease, INK } from '../kit';
import { Sky, Ground, Vignette, Tally, Planks, Doorway, Noken, Pole, Sea, Boat, StiltHouse, GY, W, H } from './parts';

const SVG: React.FC<{ children: React.ReactNode; z?: number; ox?: number; oy?: number }> = ({ children, z = 1, ox = 540, oy = 900 }) => (
  <AbsoluteFill><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><g transform={`translate(${ox} ${oy}) scale(${z}) translate(${-ox} ${-oy})`}>{children}</g></svg></AbsoluteFill>
);
export const walk = (f: number, speed = 0.55, fps = 30): Pose => {
  const t = (f / fps / speed) * Math.PI * 2, s = Math.sin(t);
  return { lLeg: [-26 * s, 32 * Math.max(0, s)], rLeg: [26 * s, 32 * Math.max(0, -s)], lArm: [18 * s, -12], rArm: [-18 * s, -12], torso: -3, y: 4 * Math.abs(s) };
};
const sway = (f: number, a = 1.2) => Math.sin(f / 22) * a;

// S01 — ruang gelap, jendela menyala: Mama Selfi duduk memangku bungkusan kain.
export const S01: React.FC = () => { const f = useCurrentFrame(), z = 1 + f / 900; return (
  <SVG z={z} oy={700}><rect width={W} height={H} fill="#14100c" /><rect x={250} y={420} width={580} height={470} fill="#3a2a1a" /><rect x={270} y={440} width={540} height={430} fill="#6e5236" />
    <rect x={270} y={800} width={540} height={70} fill="#2a1e12" />
    <path d="M470 800 Q450 700 500 620 Q505 560 540 556 Q580 560 575 620 Q620 640 640 720 L680 800 Z" fill={INK} /><circle cx={528} cy={566} r={44} fill={INK} /><circle cx={500} cy={540} r={20} fill={INK} />
    <path d="M520 700 Q600 700 650 740 L640 790 Q560 800 500 770 Z" fill="#1a1008" /><ellipse cx={600} cy={745} rx={46} ry={24} fill="#8a7a62" opacity={0.5} />
    <Vignette /></SVG>); };

// S02 — rumah panggung dan tiang selendang; Bapa Markus kecil berjalan di pantai.
export const S02: React.FC = () => { const f = useCurrentFrame(); return (
  <SVG><Sky top="#5e4a34" mid="#c9a06a" gx={620} gy={760} /><Sea y={900} f={f} /><StiltHouse x={640} y={GY - 20} s={1.7} /><Pole x={330} h={300} w={34} f={f} /><Ground />
    <Figure x={ease(f, 0, 90, 90, 250)} gy={GY + 30} s={0.9} kind="man" hair="cap" pose={walk(f, 0.7)} /><Vignette /></SVG>); };

// S03 — Om Dorus membungkuk menyiapkan perahu.
export const S03: React.FC = () => { const f = useCurrentFrame(); return (
  <SVG><Sky top="#7a6444" mid="#d3ad74" gx={500} gy={800} /><Sea y={800} f={f} /><Boat x={620} y={GY + 30} s={1.9} /><Ground />
    <Figure x={250} gy={GY + 20} s={1.9} kind="man" hair="cap" pose={{ torso: 38 + sway(f, 2), head: 12, lArm: [-60, -30], rArm: [-75, -20], lLeg: [-10, 10], rLeg: [14, 0], y: 18 }} /><Vignette /></SVG>); };

// S04 — Bapa Markus masuk melewati ambang pintu; noken di lantai.
export const S04: React.FC = () => { const f = useCurrentFrame(); return (
  <SVG><Sky top="#a38660" mid="#d9b47c" gx={540} gy={700} /><Tally x={-30} cols={18} rows={12} op={0.5} /><Planks /><Doorway x={330} w={430} top={360} />
    <Noken x={230} y={GY - 40} s={1.2} /><Ground /><Figure x={ease(f, 10, 150, 130, 900)} gy={GY} s={2.3} kind="man" hair="cap" pose={walk(f, 0.55)} /><Vignette /></SVG>); };

// S05 — dinding garis arang memenuhi layar, bergeser pelan.
export const S05: React.FC = () => { const f = useCurrentFrame(); return (
  <SVG z={1.25}><Sky top="#b88f56" mid="#e2b66e" gx={600} gy={700} /><g transform={`translate(${-f * 0.5} 0)`}><Tally x={-40} y={40} cols={20} rows={19} size={1.1} op={0.75} seed={11} /></g><Vignette /></SVG>); };

// S06 — Mama Selfi berdiri di ambang pintu membawa noken.
export const S06: React.FC = () => { const f = useCurrentFrame(); return (
  <SVG z={1 + f / 1500}><Sky top="#a38660" mid="#dcb67c" gx={540} gy={640} /><Tally x={-30} cols={18} rows={12} op={0.45} /><Planks /><Doorway x={250} w={430} top={340} />
    <Ground /><Figure x={470} gy={GY} s={2.1} kind="woman" hair="bun" skirt accent="#e8b25c" pose={{ torso: sway(f), lArm: [6, -8], rArm: [-4, -6] }} />
    <Noken x={560} y={GY - 130} s={1.1} /><Vignette /></SVG>); };

// S07 — Mama Selfi bicara, Bapa Markus melambaikan tangan di depan.
export const S07: React.FC = () => { const f = useCurrentFrame(); const wv = ease(f, 20, 60, 0, 1); return (
  <SVG><Sky top="#a38660" mid="#dcb67c" gx={500} gy={640} /><Tally x={-30} cols={18} rows={12} op={0.45} /><Planks /><Doorway x={200} w={430} top={340} /><Ground />
    <Figure x={400} gy={GY} s={2.0} kind="woman" hair="bun" skirt accent="#e8b25c" pose={{ torso: sway(f), rArm: [-8, -8] }} /><Noken x={500} y={GY - 120} s={1.1} />
    <Figure x={860} gy={GY + 60} s={2.8} flip kind="man" hair="cap" pose={{ torso: -2 + sway(f), rArm: [-120 * wv + sway(f, 4), -30 * wv], lArm: [6, 8] }} /><Vignette /></SVG>); };

// S08 — dinding bergaris mendatar; Bapa Markus (profil) di kiri, Mama Selfi di ambang pintu kanan.
export const S08: React.FC = () => { const f = useCurrentFrame(); const bow = ease(f, 20, 90, 0, 1); return (
  <SVG z={1 + f / 1800}><Sky top="#b0875a" mid="#dcb67c" gx={700} gy={700} /><Tally x={-30} y={120} cols={18} rows={11} op={0.55} size={1.05} />
    <Doorway x={560} w={380} top={340} /><Ground />
    <Figure x={830} gy={GY} s={1.9} kind="woman" hair="bun" skirt accent="#e8b25c" flip pose={{ torso: sway(f) }} />
    <Figure x={250} gy={GY + 70} s={3.0} kind="man" hair="cap" pose={{ torso: 8 * bow, head: 10 * bow, lArm: [8, 14], rArm: [-6, -10], y: 4 * bow }} /><Vignette /></SVG>); };

// S09 — dekat: kepala dan bahu Bapa Markus di depan ambang pintu menyala.
export const S09: React.FC = () => { const f = useCurrentFrame(); return (
  <SVG z={1 + f / 1400} oy={500}><Sky top="#b88f56" mid="#e0b673" gx={540} gy={600} /><Tally x={-30} y={0} cols={18} rows={9} op={0.4} /><Doorway x={420} w={440} top={200} /><Ground />
    <Figure x={330} gy={GY + 380} s={4.2} kind="man" hair="cap" pose={{ torso: 4 + sway(f), head: -4 }} /><Vignette /></SVG>); };

// S10 — pantai: tiang selendang; Mama Selfi kecil mendekat membawa noken.
export const S10: React.FC = () => { const f = useCurrentFrame(); return (
  <SVG><Sky top="#8a6a44" mid="#e3b873" gx={520} gy={760} /><Sea y={880} f={f} /><Pole x={640} h={560} w={72} f={f} /><Ground />
    <Figure x={ease(f, 0, 100, 140, 380)} gy={GY + 20} s={1.5} kind="woman" hair="bun" skirt accent="#e8b25c" pose={walk(f, 0.8)} /><Noken x={ease(f, 0, 100, 215, 455)} y={GY - 70} s={0.7} /><Vignette /></SVG>); };

// S11 — dekat: tangan mengencangkan selendang putih pada tiang (dua ikatan).
export const S11: React.FC = () => { const f = useCurrentFrame(), pull = ease(f, 15, 60, 0, 1); return (
  <SVG><Sky top="#9a7a50" mid="#ecc88a" gx={540} gy={640} /><rect y={700} width={W} height={500} fill="#6a5034" opacity={0.5} /><Pole x={620} h={1100} w={240} f={f} scarf={false} ties={0} />
    <rect x={500} y={560} width={250} height={26} fill="#6b5a40" opacity={0.8} /><rect x={500} y={600} width={250} height={26} fill="#6b5a40" opacity={0.8} />
    <path d={`M740 540 Q${860 + pull * 40} ${520 + Math.sin(f / 8) * 8} 1100 ${560 + Math.sin(f / 7) * 10} L1100 ${660} Q${860 + pull * 40} ${620} 740 650 Z`} fill="#f4ecd8" />
    <path d={`M${-40 + pull * 40} 700 Q200 640 420 ${600 - pull * 30} Q520 ${590 - pull * 30} 560 ${620 - pull * 30} L540 ${690 - pull * 20} Q380 720 ${160 + pull * 30} 820 L-40 860 Z`} fill={INK} />
    <Ground /><Vignette /></SVG>); };

export const WAVE1: { from: number; to: number; C: React.FC }[] = [
  { from: 0, to: 4.4, C: S01 }, { from: 4.4, to: 7.4, C: S02 }, { from: 7.4, to: 9, C: S03 }, { from: 9, to: 15, C: S04 }, { from: 15, to: 19.4, C: S05 },
  { from: 19.4, to: 24, C: S06 }, { from: 24, to: 34, C: S07 }, { from: 34, to: 42, C: S08 }, { from: 42, to: 51, C: S09 }, { from: 51, to: 55, C: S10 }, { from: 55, to: 64.4, C: S11 },
];
export const Wave1: React.FC = () => (<AbsoluteFill style={{ background: '#050302' }}>{WAVE1.map(({ from, to, C }, i) => (<Sequence key={i} from={Math.round(from * 30)} durationInFrames={Math.round((to - from) * 30)}><C /></Sequence>))}</AbsoluteFill>);
