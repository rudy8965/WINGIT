import React from 'react';
export const W = 1080, H = 1920;
export const C = { ink: '#07090b', amber: '#f0a647', cream: '#ecdcb4', moon: '#d3dcd8', ghost: '#ebe7da' };
export const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 17.3) * 43758.5453; return x - Math.floor(x); };
export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const sm = (t: number, a: number, b: number) => { const x = clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

// IK dua ruas: siku untuk bahu S, target T.
export const ik = (S: [number, number], T: [number, number], L1: number, L2: number, up = 1): [number, number] => {
  const dx = T[0] - S[0], dy = T[1] - S[1], d = clamp(Math.hypot(dx, dy), 1, L1 + L2 - 1), a = Math.atan2(dy, dx), c = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  return [S[0] + L1 * Math.cos(a + up * c), S[1] + L1 * Math.sin(a + up * c)];
};
export const Limb: React.FC<{ pts: [number, number][]; w: number; c?: string }> = ({ pts, w, c = C.ink }) => <polyline points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;

export const Sky: React.FC<{ mx?: number; my?: number; top?: string; bot?: string }> = ({ mx = 760, my = 300, top = '#070c12', bot = '#2a3d45' }) => (<g>
  <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient><radialGradient id="mg"><stop offset="0" stopColor={C.moon} stopOpacity="0.5" /><stop offset="1" stopColor={C.moon} stopOpacity="0" /></radialGradient></defs>
  <rect width={W} height={1300} fill="url(#sk)" /><circle cx={mx} cy={my} r={300} fill="url(#mg)" /><circle cx={mx} cy={my} r={54} fill={C.moon} />
  {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 3) * 700} r={0.8 + rnd(i + 8) * 1.4} fill="#fff" opacity={0.25 + rnd(i + 5) * 0.4} />)}
</g>);

// Hutan: batang tinggi + kanopi bergelombang, tiga lapis dengan parallax (off = jarak gulir).
const Layer: React.FC<{ y: number; seed: number; color: string; off: number; n: number; h: number }> = ({ y, seed, color, off, n, h }) => {
  const span = W + 300, items = Array.from({ length: n }, (_, i) => i);
  return (<g fill={color}>{items.map(i => { const x = (((i * span) / n + off) % span + span) % span - 150, th = h * (0.7 + rnd(seed + i) * 0.6), tw = 20 + rnd(seed + i * 3) * 26, cw = 130 + rnd(seed + i * 5) * 120;
    return (<g key={i}><path d={`M${x - tw / 2} ${y} L${x - tw / 3} ${y - th} L${x + tw / 3} ${y - th} L${x + tw / 2} ${y} Z`} />
      <ellipse cx={x} cy={y - th} rx={cw} ry={cw * 0.55} /><ellipse cx={x - cw * 0.5} cy={y - th * 0.78} rx={cw * 0.7} ry={cw * 0.38} /><ellipse cx={x + cw * 0.55} cy={y - th * 0.7} rx={cw * 0.65} ry={cw * 0.34} /></g>); })}</g>);
};
export const Forest: React.FC<{ off?: number; base?: number }> = ({ off = 0, base = 1060 }) => (<g>
  <Layer y={base} seed={1} color="#12202a" off={off * 0.25} n={7} h={420} />
  <Layer y={base + 40} seed={7} color="#0b151b" off={off * 0.5} n={6} h={520} />
  <Layer y={base + 80} seed={13} color="#060b0e" off={off} n={4} h={640} />
</g>);
export const Mist: React.FC<{ t: number; y?: number; op?: number }> = ({ t, y = 1010, op = 0.18 }) => (<g opacity={op}>{[0, 1, 2, 3].map(i => <ellipse key={i} cx={((t * (30 + i * 14) + i * 380) % 1600) - 260} cy={y + i * 48} rx={430} ry={44} fill="#a9bcc0" />)}</g>);

export const RoadSide: React.FC<{ t: number; speed: number; y?: number }> = ({ t, speed, y = 1250 }) => (<g>
  <rect y={y - 160} width={W} height={H - y + 160} fill="#0b1115" /><rect y={y} width={W} height={H - y} fill="#10171b" /><rect y={y} width={W} height={5} fill="#3a4a50" opacity={0.6} />
  {Array.from({ length: 9 }, (_, i) => <rect key={i} x={(((i * 230 - t * speed) % 2070) + 2070) % 2070 - 200} y={y + 150} width={130} height={9} fill="#d9d4bd" opacity={0.55} />)}
</g>);

export const Grain: React.FC<{ f: number }> = ({ f }) => (<svg width="100%" height="100%" style={{ position: 'absolute', mixBlendMode: 'overlay', opacity: 0.16 }}><filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 7} /></filter><rect width="100%" height="100%" filter="url(#gr)" /></svg>);
export const VignetteSvg: React.FC = () => (<g><defs><radialGradient id="vgx" cx="0.5" cy="0.45" r="0.78"><stop offset="0.45" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.72" /></radialGradient></defs><rect width={W} height={H} fill="url(#vgx)" /></g>);
