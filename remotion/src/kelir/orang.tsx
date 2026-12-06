import React from 'react';

// Karakter siluet halus: kontur bezier, cahaya tepi, desain kepala SAMA di semua shot.
// Satuan lokal: asal = pangkal leher, menghadap +x (kanan). U = skala dasar (s=1 -> orang setinggi ~370px).
const U = 0.42;
const INK = '#000000';
const rad = (d: number) => (d * Math.PI) / 180;

// ---- kepala ----
const HEAD_W = 'M -30 8 C -52 -30 -58 -80 -48 -122 C -38 -166 -4 -192 34 -190 C 68 -188 84 -166 86 -140 C 88 -128 94 -118 100 -108 C 106 -100 108 -94 102 -90 L 92 -88 C 94 -82 92 -76 88 -72 C 92 -66 90 -58 82 -54 C 86 -28 64 -4 36 10 Z';
const PECI = 'M -50 -146 L -46 -206 C -16 -224 52 -224 82 -206 L 86 -148 C 50 -170 -12 -168 -50 -146 Z';
const HEAD_N = 'M -28 6 C -46 -26 -52 -70 -44 -108 C -36 -146 -6 -168 26 -166 C 54 -164 68 -144 70 -122 C 72 -114 78 -106 82 -98 C 86 -92 84 -88 78 -86 L 70 -84 C 72 -78 70 -72 66 -68 C 68 -60 64 -52 58 -50 C 52 -24 34 -2 12 6 Z';
const HAIR_N = 'M -44 -112 C -52 -150 -26 -178 14 -176 C 44 -174 64 -158 66 -136 C 40 -150 0 -146 -22 -128 C -34 -120 -40 -116 -44 -112 Z';

const Sil: React.FC<{ d: string; rim?: 'f' | 'b' | 'none'; op?: number; fill?: string; w?: number }> = ({ d, rim = 'f', op = 0.9, fill = INK, w = 4 }) => (<g><path d={d} fill={fill} />{rim !== 'none' && <path d={d} fill="none" stroke={rim === 'f' ? 'url(#kRimF)' : 'url(#kRimB)'} strokeWidth={w} strokeLinejoin="round" opacity={op} />}</g>);

// segmen tebal bulat (lengan / kaki)
const Seg: React.FC<{ a: [number, number]; b: [number, number]; w: number; rim?: 'f' | 'b' | 'none' }> = ({ a, b, w, rim = 'f' }) => (<g><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={w} strokeLinecap="round" />{rim !== 'none' && <line x1={a[0] + 1} y1={a[1]} x2={b[0] + 1} y2={b[1]} stroke="none" />}</g>);

export type OrangP = {
  k: 'wiryo' | 'nenek'; x: number; y: number; s?: number; dir?: 1 | -1; t?: number;
  pose?: 'berdiri' | 'jalan' | 'duduk'; rim?: 'f' | 'b' | 'none';
  arm?: [number, number]; arm2?: [number, number]; hold?: 'senter' | 'lampu' | 'palu' | 'none';
  walk?: number; lean?: number; fear?: number; turn?: number; look?: number; glow?: boolean;
};

export const Orang: React.FC<OrangP> = ({ k, x, y, s = 1, dir = 1, t = 0, pose = 'berdiri', rim = 'f', arm = [5, 8], arm2, hold = 'none', walk = 0, lean = 0, fear = 0, turn = 0, look = 0 }) => {
  const W = k === 'wiryo', br = Math.sin(t * 1.25) * 0.5 + 0.5, hv = Math.sin(t * 0.52 + 1.1), hv2 = Math.sin(t * 0.19 + 0.4);
  const ph = t * walk * Math.PI * 2, sw = walk ? Math.sin(ph) : 0, bob = walk ? -Math.abs(Math.sin(ph)) * 7 : 0;
  const ground = pose === 'duduk' ? 548 : 705;
  const S0: [number, number] = [W ? 6 : 8, 52];
  const [a1, a2] = [arm[0] + (walk ? sw * 18 : Math.sin(t * 0.9) * 1.4), arm[1] + (walk ? -Math.abs(sw) * 10 : 0)];
  const el: [number, number] = [S0[0] + 112 * Math.sin(rad(a1)), S0[1] + 112 * Math.cos(rad(a1))];
  const ha: [number, number] = [el[0] + 100 * Math.sin(rad(a1 + a2)), el[1] + 100 * Math.cos(rad(a1 + a2))];
  const dirA = rad(a1 + a2);
  const torso = W
    ? 'M -24 0 L 30 0 C 58 4 84 18 98 50 C 108 80 100 120 96 160 C 92 205 104 255 112 330 C 116 352 112 360 108 366 L -104 366 C -108 350 -100 320 -96 280 C -92 220 -100 170 -98 130 C -96 90 -100 56 -84 30 C -70 12 -50 4 -24 0 Z'
    : 'M -28 0 L 32 0 C 62 8 84 40 86 92 C 90 150 94 220 100 300 C 108 400 118 500 124 610 L -116 610 C -104 500 -96 400 -92 300 C -96 220 -100 150 -92 102 C -88 50 -62 12 -28 0 Z';
  const legs = W && pose !== 'duduk';
  return (<g transform={`translate(${x} ${y + bob * s * U}) scale(${dir * s * U} ${s * U}) translate(0 ${-ground})`}>
    <g transform={`rotate(${Math.sin(t * 0.45 + (W ? 0 : 1.7)) * 0.9 + lean + (W ? 2 : -4) - fear * 5 + (walk ? 2 : 0)} 0 ${pose === 'duduk' ? 300 : 340})`}>
      {/* kaki / bawahan */}
      {legs && <g><Seg a={[-34, 330]} b={[-34 + sw * 46, 650]} w={62} /><Seg a={[34, 330]} b={[34 - sw * 46, 650]} w={62} /><path d={`M ${-34 + sw * 46 - 28} 640 L ${-34 + sw * 46 + 52} 644 Q ${-34 + sw * 46 + 62} 668 ${-34 + sw * 46 + 40} 674 L ${-34 + sw * 46 - 28} 674 Z`} fill={INK} /><path d={`M ${34 - sw * 46 - 28} 640 L ${34 - sw * 46 + 52} 644 Q ${34 - sw * 46 + 62} 668 ${34 - sw * 46 + 40} 674 L ${34 - sw * 46 - 28} 674 Z`} fill={INK} /></g>}
      {pose === 'duduk' && <g><Seg a={[10, 318]} b={[176, 326]} w={70} /><Seg a={[176, 326]} b={[196, 520]} w={54} /><path d="M 166 512 L 262 520 Q 276 540 258 548 L 166 548 Z" fill={INK} /></g>}
      {/* badan */}
      <g transform={`translate(0 ${-br * 3}) scale(1 ${1 + br * 0.01})`}><g transform="scale(0.74 1)"><Sil d={torso} rim={rim} /></g>
        {W && <path d="M -22 4 L 0 120 L 22 4" fill="none" stroke="#150c06" strokeWidth={3} opacity={0.6} />}
        {!W && <path d="M -60 70 C -20 140 40 150 84 100 L 90 130 C 40 190 -30 180 -78 110 Z" fill="#0d0805" opacity={0.9} />}
        {/* leher */}<path d="M -22 -6 L -22 30 L 32 30 L 34 -6 Z" fill={INK} /></g>
      {/* lengan belakang */}
      <Seg a={[-8, 54]} b={[-8 - 10 + Math.sin(t * 0.8 + 2) * 2, 54 + 190]} w={34} />
      {/* lengan depan */}
      <Seg a={S0} b={el} w={36} /><Seg a={el} b={ha} w={30} />{rim !== 'none' && <g stroke="#ffe2ad" strokeWidth={3} strokeLinecap="round" opacity={0.55}><line x1={S0[0] + 17} y1={S0[1]} x2={el[0] + 17} y2={el[1]} /><line x1={el[0] + 14} y1={el[1]} x2={ha[0] + 14} y2={ha[1]} /></g>}<ellipse cx={ha[0] + 8 * Math.sin(dirA)} cy={ha[1] + 10 * Math.cos(dirA)} rx={16} ry={20} transform={`rotate(${-(a1 + a2)} ${ha[0]} ${ha[1]})`} fill={INK} />
      {hold === 'senter' && <g transform={`translate(${ha[0]} ${ha[1]}) rotate(${-(a1 + a2)})`}><rect x={-9} y={-6} width={18} height={70} rx={6} fill={INK} /></g>}
      {hold === 'palu' && <g transform={`translate(${ha[0]} ${ha[1]}) rotate(${-(a1 + a2)})`}><rect x={-8} y={-30} width={16} height={190} rx={4} fill={INK} /><rect x={-40} y={150} width={80} height={46} rx={6} fill={INK} /><rect x={-40} y={152} width={80} height={6} fill="#5a4636" opacity={0.6} /></g>}
      {hold === 'lampu' && <g transform={`translate(${ha[0]} ${ha[1] + 6})`}><circle cx={0} cy={26} r={120} fill="url(#kglow)" opacity={0.6} style={{ mixBlendMode: 'screen' }} /><rect x={-14} y={0} width={28} height={44} rx={6} fill="#ffcf7a" opacity={0.9} /><rect x={-18} y={-4} width={36} height={8} fill={INK} /><rect x={-18} y={42} width={36} height={8} fill={INK} /></g>}
      {/* kepala (terpisah dari badan) */}
      <g transform={`rotate(${hv * 2.2 + hv2 * 1.4 + look * 8 + fear * 5} 0 6)`}>
        <g opacity={1 - Math.min(1, turn * 2.2)}><Sil d={W ? HEAD_W : HEAD_N} rim={rim} />
        {W ? <Sil d={PECI} rim={rim} op={0.7} /> : <g><Sil d={HAIR_N} rim={rim} op={0.6} /><circle cx={-40} cy={-142} r={34} fill={INK} /><circle cx={-40} cy={-142} r={34} fill="none" stroke={rim === 'b' ? 'url(#kRimB)' : 'url(#kRimF)'} strokeWidth={3.5} opacity={0.7} /><path d="M -62 -158 L -22 -128" stroke="#8a6a3a" strokeWidth={4} /></g>}</g>
        {turn > 0.01 && <g opacity={Math.min(1, Math.max(0, turn * 2.2 - 0.4))} transform="translate(8 0)"><circle cx={0} cy={-176} r={32} fill={INK} /><ellipse cx={0} cy={-100} rx={64} ry={78} fill={INK} /><ellipse cx={2} cy={-96} rx={44} ry={58} fill="#d9c9a4" /><ellipse cx={-14} cy={-104} rx={11} ry={16} fill={INK} /><ellipse cx={18} cy={-104} rx={11} ry={16} fill={INK} /><path d="M -22 -62 Q 2 -42 26 -62 Q 2 -54 -22 -62 Z" fill={INK} stroke={INK} strokeWidth={5} />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={-17 + i * 6} y={-62} width={3.6} height={7} fill="#efe6c8" />)}</g>}
      </g>
    </g>
  </g>);
};

// titik tangan pemegang (untuk efek cahaya senter di scene)
export const handPos = (p: Pick<OrangP, 'x' | 'y' | 's' | 'dir' | 'arm' | 'pose' | 'k'>) => {
  const s = (p.s ?? 1) * U, d = p.dir ?? 1, a = p.arm ?? [5, 8], g = p.pose === 'duduk' ? 548 : 705;
  const el: [number, number] = [6 + 112 * Math.sin(rad(a[0])), 52 + 112 * Math.cos(rad(a[0]))];
  const h: [number, number] = [el[0] + 100 * Math.sin(rad(a[0] + a[1])), el[1] + 100 * Math.cos(rad(a[0] + a[1]))];
  return { x: p.x + d * h[0] * s, y: p.y + (h[1] - g) * s };
};
