import React from 'react';
import { AbsoluteFill } from 'remotion';

const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const ease = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

/** Lapisan sinematik: kabut volumetrik melayang, kilat saat hujan, kedip gelap + tinta dingin saat hantu hadir. gh = 0..1 kehadiran hantu. */
export const Cine: React.FC<{ t: number; mood: string; gh: number; W: number; H: number }> = ({ t, mood, gh, W, H }) => {
  const night = mood === 'night' || mood === 'dark' || mood === 'rain', warm = mood === 'warm' || mood === 'dusk' || mood === 'fire' || mood === 'day';
  const fogOp = night ? 0.13 : warm ? 0.05 : 0.08, fogCol = night ? '159,180,216' : '224,176,128';
  const ph = t % 8.3, flash = mood === 'rain' ? (ph < 0.07 ? 1 : ph > 0.17 && ph < 0.23 ? 0.75 : ph < 0.7 ? Math.exp(-(ph - 0.23) * 6) * 0.25 * (ph > 0.23 ? 1 : 0) : 0) : 0;
  const n = hash(Math.floor(t * 12)), dip = gh > 0 && n < 0.16 ? 0.4 * gh : 0, tint = 0.07 * gh;
  return (<>
    <AbsoluteFill style={{ mixBlendMode: 'screen', opacity: fogOp * (0.8 + 0.2 * Math.sin(t * 0.3)), pointerEvents: 'none' }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: ((Math.sin(t * 0.07 * (i + 1) + i * 2) * 0.5 + 0.5) * 0.9 - 0.35) * W, top: H * (0.52 + i * 0.12), width: W * 0.95, height: H * 0.34,
        background: `radial-gradient(ellipse at 50% 50%, rgba(${fogCol},0.9) 0%, rgba(${fogCol},0) 68%)`, filter: 'blur(26px)' }} />)}</AbsoluteFill>
    {night && <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 62%, rgba(80,104,150,0.05) 0%, rgba(80,104,150,0) 62%)', mixBlendMode: 'screen' }} />}
    {tint > 0 && <AbsoluteFill style={{ background: `rgba(40,70,140,${tint})`, mixBlendMode: 'screen' }} />}
    {gh > 0 && <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 30%, rgba(0,0,0,${0.35 * gh}) 100%)` }} />}
    {dip > 0 && <AbsoluteFill style={{ background: '#000', opacity: dip }} />}
    {flash > 0 && <AbsoluteFill style={{ background: '#cfe0ff', opacity: flash * 0.38, mixBlendMode: 'screen' }} />}
  </>);
};
export const ghostJitter = (t: number, gh: number) => (gh > 0 && hash(Math.floor(t * 12)) < 0.16 ? (hash(Math.floor(t * 12) + 5) - 0.5) * 10 * gh : 0);
export { ease };
