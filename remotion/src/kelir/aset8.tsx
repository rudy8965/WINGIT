import React from 'react';
import { R } from './art';

// ===== HUTAN (aset8): 12 aset hutan berlapis. (x,y)=tengah-bawah. lit = ada cahaya hangat/bulan di tepinya. =====
const K = '#0b0806', K2 = '#171008', MOSS = '#1d2916', MOSS2 = '#2f4222', RIM = '#4a5a3a';
type A = { x: number; y: number; s?: number; col?: string; t?: number; lit?: boolean; dir?: 1 | -1 };
const G: React.FC<A & { children: React.ReactNode }> = ({ x, y, s = 1, dir = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>{children}</g>;

/** rumpun pakis: daun melengkung dengan anak daun bergerigi */
export const PakisHutan: React.FC<A> = ({ x, y, s = 1, col = K, t = 0, lit }) => (<G x={x} y={y} s={s}>
  {Array.from({ length: 9 }, (_, i) => { const a = -80 + i * 20 + (R(i, 1) - 0.5) * 8, L = 150 + R(i, 2) * 90, sw = Math.sin(t * 0.8 + i) * 4; const ex = Math.sin((a * Math.PI) / 180) * L + sw, ey = -Math.cos((a * Math.PI) / 180) * L * 0.8; const mx = ex * 0.5, my = ey - 40 - R(i, 3) * 30;
    return <g key={i}><path d={`M 0 0 Q ${mx} ${my} ${ex} ${ey}`} stroke={col} strokeWidth={5} fill="none" strokeLinecap="round" />
      {Array.from({ length: 12 }, (_, k) => { const u = (k + 1) / 13, px = (1 - u) * (1 - u) * 0 + 2 * (1 - u) * u * mx + u * u * ex, py = 2 * (1 - u) * u * my + u * u * ey, w = (1 - u * 0.7) * 26; return <g key={k}><path d={`M ${px} ${py} q ${-w * 0.6} ${-w * 0.5} ${-w} ${w * 0.15}`} stroke={col} strokeWidth={3} fill="none" strokeLinecap="round" /><path d={`M ${px} ${py} q ${w * 0.6} ${-w * 0.5} ${w} ${w * 0.15}`} stroke={col} strokeWidth={3} fill="none" strokeLinecap="round" /></g>; })}
      {lit && <path d={`M 0 0 Q ${mx} ${my} ${ex} ${ey}`} stroke={RIM} strokeWidth={1.6} fill="none" opacity={0.55} transform="translate(-2 -2)" />}</g>; })}
  <ellipse cx={0} cy={4} rx={40} ry={8} fill={col} />
</G>);

/** batang pohon tumbang berlumut dengan jamur dan lubang patahan */
export const BatangTumbang: React.FC<A> = ({ x, y, s = 1, col = K2, dir = 1, lit }) => (<G x={x} y={y} s={s} dir={dir}>
  <path d="M -260 -8 C -262 -70 -250 -96 -214 -98 L 190 -88 C 240 -84 262 -50 258 -6 C 200 6 -40 10 -260 -8 Z" fill={col} />
  <path d="M -250 -70 C -150 -96 60 -92 210 -76" stroke="#000" strokeWidth={4} fill="none" opacity={0.6} />
  {[-200, -110, -20, 80, 170].map((a, i) => <path key={i} d={`M ${a} ${-90 + R(i, 4) * 10} q ${8 + R(i, 5) * 8} 40 ${R(i, 6) * 10 - 5} 78`} stroke="#000" strokeWidth={3} fill="none" opacity={0.5} />)}
  <path d="M -170 -96 C -120 -112 -60 -108 -10 -96 C -60 -90 -120 -88 -170 -96 Z" fill={MOSS} /><path d="M 60 -90 C 110 -104 160 -100 200 -86 C 150 -82 100 -82 60 -90 Z" fill={MOSS} />
  <ellipse cx={-258} cy={-48} rx={18} ry={44} fill="#050403" /><ellipse cx={-258} cy={-48} rx={10} ry={30} fill="#1a1208" /><path d="M -262 -80 C -270 -50 -266 -20 -260 -12" stroke="#2a1c0e" strokeWidth={3} fill="none" />
  {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-60 + i * 36} ${-98 - i * 2})`}><path d="M 0 0 C -14 -2 -16 -16 0 -20 C 16 -16 14 -2 0 0 Z" fill="#2a2418" /><rect x={-2} y={-2} width={4} height={6} fill="#1a150c" /></g>)}
  {lit && <path d="M -214 -98 L 190 -88" stroke={RIM} strokeWidth={2.4} opacity={0.6} fill="none" />}
</G>);

/** tunggul pohon: lingkar tahun, akar mencengkeram, jamur bertingkat */
export const TunggulPohon: React.FC<A> = ({ x, y, s = 1, col = K2, lit }) => (<G x={x} y={y} s={s}>
  <path d="M -130 0 C -90 -4 -80 -30 -84 -90 L -76 -140 L -40 -132 L -10 -146 L 30 -134 L 70 -142 L 84 -96 C 82 -30 96 -4 138 0 C 80 8 -80 8 -130 0 Z" fill={col} />
  <ellipse cx={0} cy={-138} rx={80} ry={18} fill="#2a1b0e" /><ellipse cx={0} cy={-138} rx={62} ry={13} fill="none" stroke="#120a05" strokeWidth={2} /><ellipse cx={0} cy={-138} rx={42} ry={9} fill="none" stroke="#120a05" strokeWidth={2} /><ellipse cx={0} cy={-138} rx={20} ry={5} fill="none" stroke="#120a05" strokeWidth={2} />
  <path d="M -130 0 C -170 -6 -190 4 -210 14 M 138 0 C 170 -6 200 6 220 16 M -40 2 C -50 14 -70 20 -90 22" stroke={col} strokeWidth={14} fill="none" strokeLinecap="round" />
  {[0, 1, 2].map((i) => <path key={i} d={`M ${-70 + i * 4} ${-40 - i * 22} C ${-110 - i * 6} ${-48 - i * 22} ${-118 - i * 4} ${-60 - i * 22} ${-96} ${-66 - i * 22} C ${-84} ${-52 - i * 22} ${-72} ${-44 - i * 22} ${-70 + i * 4} ${-40 - i * 22} Z`} fill="#2a2418" />)}
  <path d="M -80 -120 L -70 -30 M 70 -120 L 78 -26 M 0 -128 L -6 -20" stroke="#000" strokeWidth={3} opacity={0.45} />
  {lit && <ellipse cx={0} cy={-141} rx={78} ry={14} fill="none" stroke={RIM} strokeWidth={1.8} opacity={0.6} />}
</G>);

/** tirai liana menjuntai dari atas (y = ujung atas, menggantung ke bawah sepanjang h) */
export const LianaMenjuntai: React.FC<A & { h?: number; w?: number }> = ({ x, y, s = 1, col = K, t = 0, h = 600, w = 420, lit }) => (<G x={x} y={y} s={s}>
  {Array.from({ length: 11 }, (_, i) => { const px = (i / 10 - 0.5) * w + (R(i, 7) - 0.5) * 30, L = h * (0.45 + R(i, 8) * 0.55), sw = Math.sin(t * 0.7 + i * 1.3) * 7 * (L / h);
    return <g key={i}><path d={`M ${px} 0 C ${px + 14 + sw} ${L * 0.3} ${px - 12 + sw} ${L * 0.65} ${px + sw} ${L}`} stroke={col} strokeWidth={3 + R(i, 9) * 4} fill="none" strokeLinecap="round" />
      {Array.from({ length: 6 }, (_, k) => { const u = (k + 1) / 7; return <path key={k} d={`M ${px + sw * u} ${L * u} q ${k % 2 ? 14 : -14} -10 ${k % 2 ? 22 : -22} 6`} stroke={col} strokeWidth={3} fill="none" strokeLinecap="round" />; })}
      <ellipse cx={px + sw} cy={L} rx={5} ry={7} fill={col} />{lit && <path d={`M ${px} 0 C ${px + 14 + sw} ${L * 0.3} ${px - 12 + sw} ${L * 0.65} ${px + sw} ${L}`} stroke={RIM} strokeWidth={1.2} fill="none" opacity={0.5} transform="translate(-2 0)" />}</g>; })}
  <path d={`M ${-w / 2 - 20} 0 Q 0 -30 ${w / 2 + 20} 0 L ${w / 2 + 20} -40 L ${-w / 2 - 20} -40 Z`} fill={col} />
</G>);

/** gerombolan jamur; glow = menyala (kebiruan) */
export const JamurHutan: React.FC<A & { glow?: boolean }> = ({ x, y, s = 1, col = '#2a2418', t = 0, glow }) => (<G x={x} y={y} s={s}>
  {[[-50, 0.8, -6], [0, 1.2, 0], [46, 0.9, 7], [-20, 0.6, -2], [78, 0.55, 10]].map(([px, sc, rot], i) => <g key={i} transform={`translate(${px} 0) rotate(${rot}) scale(${sc})`}>
    <path d="M -5 0 L -4 -46 L 4 -46 L 5 0 Z" fill="#1a150c" /><path d="M -34 -44 C -34 -92 34 -92 34 -44 C 16 -52 -16 -52 -34 -44 Z" fill={glow ? '#12303a' : col} />
    {glow && <><path d="M -30 -50 C -22 -88 22 -88 30 -50" stroke="#5ae0d8" strokeWidth={2} fill="none" opacity={0.7 + Math.sin(t * 2 + i) * 0.2} /><circle cx={0} cy={-70} r={46} fill="#2ab8b0" opacity={0.18 + Math.sin(t * 2 + i) * 0.06} /></>}
    <path d="M -14 -60 q 4 -8 10 -4 M 6 -66 q 6 -6 10 0" stroke="#000" strokeWidth={2} fill="none" opacity={0.4} /></g>)}
  <path d="M -80 2 C -40 -6 40 -6 100 2 Z" fill="#14100a" />
</G>);

/** akar banir (pangkal pohon raksasa) berpapan-papan, tempat bersembunyi */
export const AkarBanir: React.FC<A> = ({ x, y, s = 1, col = K2, lit }) => (<G x={x} y={y} s={s}>
  <path d="M -60 -420 C -64 -260 -90 -140 -230 0 L -150 0 C -110 -60 -90 -120 -70 -190 L -30 -160 C -20 -90 -30 -40 -40 0 L 40 0 C 30 -40 20 -90 30 -160 L 70 -190 C 90 -120 110 -60 150 0 L 230 0 C 90 -140 64 -260 60 -420 Z" fill={col} />
  <path d="M -30 -160 C -20 -230 -20 -330 -26 -420 M 30 -160 C 20 -230 22 -330 26 -420" stroke="#000" strokeWidth={4} fill="none" opacity={0.55} />
  {[-40, 20, 70, 120, 170, 220, 270, 330].map((a, i) => <path key={i} d={`M ${-50 + R(i, 3) * 100} ${-a} q ${R(i, 4) * 10 - 5} 20 ${R(i, 5) * 12 - 6} 44`} stroke="#000" strokeWidth={3} fill="none" opacity={0.45} />)}
  <path d="M -40 0 C -40 -50 40 -50 40 0 Z" fill="#030201" /><path d="M -40 0 C -40 -50 40 -50 40 0" stroke="#2a1c0e" strokeWidth={3} fill="none" />
  <path d="M -60 -400 L -40 -380 M 50 -400 L 30 -370" stroke={MOSS} strokeWidth={10} strokeLinecap="round" />
  {lit && <path d="M 60 -420 C 64 -260 90 -140 230 0" stroke={RIM} strokeWidth={2.4} fill="none" opacity={0.6} />}
</G>);

/** pita kabut hutan, lapis horizontal tembus pandang (pakai di antara lapisan pohon) */
export const KabutHutan: React.FC<A & { w?: number; h?: number; op?: number }> = ({ x, y, s = 1, col = '#8fa6c8', t = 0, w = 900, h = 120, op = 0.22 }) => (<G x={x} y={y} s={s}>
  {[0, 1, 2, 3].map((i) => { const dx = Math.sin(t * 0.25 + i * 1.7) * 30; return <ellipse key={i} cx={(i - 1.5) * (w / 3) + dx} cy={-h * 0.4 - i * 6} rx={w * 0.3} ry={h * (0.5 + 0.15 * R(i, 2))} fill={col} opacity={op * (0.7 + 0.3 * R(i, 3))} style={{ filter: 'blur(20px)' }} />; })}
</G>);

/** kelompok batu berlumut */
export const BatuLumut: React.FC<A> = ({ x, y, s = 1, col = '#14110d', lit }) => (<G x={x} y={y} s={s}>
  <path d="M -170 0 C -180 -60 -140 -110 -80 -118 C -30 -126 10 -90 20 -50 C 24 -20 20 -6 18 0 Z" fill={col} />
  <path d="M -20 0 C -10 -70 40 -150 110 -150 C 170 -150 200 -80 190 0 Z" fill="#191510" />
  <path d="M 150 0 C 150 -40 190 -70 230 -60 C 250 -40 250 -16 246 0 Z" fill={col} />
  <path d="M -150 -80 C -110 -104 -60 -112 -30 -98 C -70 -94 -110 -86 -150 -80 Z" fill={MOSS} /><path d="M 40 -140 C 90 -158 150 -150 180 -112 C 140 -126 90 -134 40 -140 Z" fill={MOSS} />
  <path d="M -120 -60 L -90 -20 M 90 -120 L 70 -60 M 150 -90 L 176 -40" stroke="#000" strokeWidth={3} opacity={0.5} />
  {lit && <><path d="M -80 -118 C -30 -126 10 -90 20 -50" stroke={RIM} strokeWidth={2.2} fill="none" opacity={0.6} /><path d="M 40 -142 C 100 -158 170 -130 190 -50" stroke={RIM} strokeWidth={2.2} fill="none" opacity={0.6} /></>}
</G>);

/** sarang laba-laba raksasa di antara dua batang (lebar w) */
export const SarangLabaHutan: React.FC<A & { w?: number; h?: number }> = ({ x, y, s = 1, col = '#cfd6e2', t = 0, w = 340, h = 300 }) => (<G x={x} y={y} s={s}>
  {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; return <line key={i} x1={0} y1={0} x2={Math.cos(a) * w / 2} y2={Math.sin(a) * h / 2} stroke={col} strokeWidth={1.4} opacity={0.5} />; })}
  {[0.25, 0.45, 0.65, 0.85].map((r, k) => <path key={k} d={Array.from({ length: 10 }, (_, i) => { const a = (i / 9) * Math.PI * 2, q = r * (1 + Math.sin(t * 0.9 + i) * 0.015 + (i % 2 ? -0.05 : 0)); return `${i ? 'L' : 'M'} ${Math.cos(a) * q * w / 2} ${Math.sin(a) * q * h / 2}`; }).join(' ') + ' Z'} stroke={col} strokeWidth={1.2} fill="none" opacity={0.42} />)}
  <circle cx={0} cy={0} r={3} fill={col} opacity={0.7} />
</G>);

/** jalan setapak tanah menuju kejauhan (perspektif). h = panjang, w = lebar dasar */
export const SetapakHutan: React.FC<A & { h?: number; w?: number; belok?: number }> = ({ x, y, s = 1, col = '#241a10', h = 500, w = 260, belok = 0 }) => (<G x={x} y={y} s={s}>
  <path d={`M ${-w / 2} 0 C ${-w * 0.35 + belok * 0.3} ${-h * 0.4} ${-w * 0.1 + belok * 0.8} ${-h * 0.75} ${belok} ${-h} L ${belok + 70} ${-h} C ${w * 0.1 + belok} ${-h * 0.75} ${w * 0.4 + belok * 0.3} ${-h * 0.4} ${w / 2} 0 Z`} fill={col} />
  <path d={`M ${-w * 0.12} 0 C ${-w * 0.1 + belok * 0.3} ${-h * 0.4} ${belok * 0.7} ${-h * 0.75} ${belok + 5} ${-h}`} stroke="#0e0904" strokeWidth={14} fill="none" opacity={0.6} /><path d={`M ${w * 0.16} 0 C ${w * 0.12 + belok * 0.3} ${-h * 0.4} ${belok * 0.8} ${-h * 0.75} ${belok + 9} ${-h}`} stroke="#0e0904" strokeWidth={10} fill="none" opacity={0.5} />
  {Array.from({ length: 12 }, (_, i) => { const u = i / 12, py = -u * h, px = belok * u * u + (R(i, 5) - 0.5) * w * (1 - u) * 0.5; return <ellipse key={i} cx={px} cy={py - 6} rx={(1 - u) * 12 + 2} ry={(1 - u) * 4 + 1} fill="#120c06" opacity={0.7} />; })}
</G>);

/** dahan patah / tumpukan ranting kering di tanah */
export const TumpukanRanting: React.FC<A> = ({ x, y, s = 1, col = K2, lit }) => (<G x={x} y={y} s={s}>
  {Array.from({ length: 14 }, (_, i) => { const a = -170 + i * 24 + R(i, 1) * 16, L = 90 + R(i, 2) * 120, ex = Math.cos((a * Math.PI) / 180) * L, ey = -Math.abs(Math.sin((a * Math.PI) / 180)) * L * 0.55 - 6; return <g key={i}><path d={`M 0 0 L ${ex} ${ey}`} stroke={col} strokeWidth={4 + R(i, 3) * 5} strokeLinecap="round" /><path d={`M ${ex * 0.55} ${ey * 0.55} l ${(R(i, 4) - 0.5) * 50} ${-18 - R(i, 5) * 22}`} stroke={col} strokeWidth={3} strokeLinecap="round" />{lit && <path d={`M 0 0 L ${ex} ${ey}`} stroke={RIM} strokeWidth={1.2} opacity={0.5} transform="translate(0 -2)" />}</g>; })}
  <ellipse cx={0} cy={2} rx={70} ry={6} fill="#050403" opacity={0.6} />
</G>);

/** deretan batang pohon tinggi untuk lapisan jauh (n batang di lebar w; batang naik keluar bingkai) */
export const DeretanBatang: React.FC<A & { w?: number; n?: number; h?: number }> = ({ x, y, s = 1, col = '#0a0807', w = 1200, n = 9, h = 1400, lit }) => (<G x={x} y={y} s={s}>
  {Array.from({ length: n }, (_, i) => { const px = (i / (n - 1) - 0.5) * w + (R(i, 1) - 0.5) * 60, bw = 34 + R(i, 2) * 40, lean = (R(i, 3) - 0.5) * 30; return <g key={i}>
    <path d={`M ${px - bw / 2} 0 C ${px - bw * 0.4 + lean * 0.3} ${-h * 0.4} ${px - bw * 0.3 + lean} ${-h * 0.8} ${px - bw * 0.25 + lean} ${-h} L ${px + bw * 0.25 + lean} ${-h} C ${px + bw * 0.3 + lean} ${-h * 0.8} ${px + bw * 0.4 + lean * 0.3} ${-h * 0.4} ${px + bw / 2} 0 Z`} fill={col} />
    <path d={`M ${px - bw / 2} 0 C ${px - bw} 10 ${px - bw * 1.3} 16 ${px - bw * 1.6} 22 M ${px + bw / 2} 0 C ${px + bw} 10 ${px + bw * 1.3} 16 ${px + bw * 1.6} 22`} stroke={col} strokeWidth={10} fill="none" strokeLinecap="round" />
    {lit && <path d={`M ${px + bw / 2} 0 C ${px + bw * 0.4 + lean * 0.3} ${-h * 0.4} ${px + bw * 0.3 + lean} ${-h * 0.8} ${px + bw * 0.25 + lean} ${-h}`} stroke={RIM} strokeWidth={2} fill="none" opacity={0.45} />}
    {[0.2, 0.35, 0.55].map((u, k) => <path key={k} d={`M ${px + lean * u} ${-h * u} l ${(k % 2 ? 1 : -1) * (90 + R(i, k) * 90)} ${-50 - R(i, 9 + k) * 40}`} stroke={col} strokeWidth={10 - k * 2} strokeLinecap="round" />)}</g>; })}
</G>);

/** genangan air hutan memantulkan bulan/langit (lit = pantulan terang) */
export const GenanganHutan: React.FC<A & { w?: number }> = ({ x, y, s = 1, col = '#0c1018', t = 0, w = 420, lit }) => (<G x={x} y={y} s={s}>
  <ellipse cx={0} cy={0} rx={w / 2} ry={w * 0.09} fill={col} /><ellipse cx={0} cy={-1} rx={w / 2 - 6} ry={w * 0.09 - 3} fill="none" stroke="#2a3a52" strokeWidth={2} opacity={0.6} />
  {lit && <ellipse cx={w * 0.12} cy={0} rx={w * 0.12} ry={w * 0.03} fill="#cfe0ff" opacity={0.35 + Math.sin(t * 1.2) * 0.1} />}
  {[0, 1, 2].map((i) => <ellipse key={i} cx={(i - 1) * w * 0.22} cy={0} rx={w * 0.05 + ((t * 20 + i * 14) % 30)} ry={(w * 0.05 + ((t * 20 + i * 14) % 30)) * 0.2} fill="none" stroke="#6a86b0" strokeWidth={1.2} opacity={Math.max(0, 0.4 - ((t * 20 + i * 14) % 30) / 80)} />)}
  <path d={`M ${-w * 0.45} 2 q ${w * 0.1} 10 ${w * 0.2} 4 M ${w * 0.2} 4 q ${w * 0.1} 8 ${w * 0.22} 0`} stroke={MOSS} strokeWidth={5} fill="none" strokeLinecap="round" />
</G>);
