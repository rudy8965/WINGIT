import React, { useId } from 'react';
import { useCurrentFrame } from 'remotion';
import { Tokoh } from './tokoh';
import { DPocong, DKuntilanak, DTuyul, DGenderuwo, DWewe, DLeak } from './detail';

// TOKOH TAMBAHAN (siluet). Titik (x,y) = telapak kaki, tinggi dasar ~ 900 unit; s = skala.
const K = '#120a06';
type T = { x: number; y: number; s?: number; col?: string; dir?: 1 | -1; t?: number; pose?: string };
const G: React.FC<T & { children: React.ReactNode; diam?: boolean }> = ({ x, y, s = 0.4, dir = 1, children, diam }) => { const f = useCurrentFrame(), tt = f / 60 + x * 0.013; const rot = diam ? 0 : Math.sin(tt * 0.9) * 0.9, br = diam ? 1 : 1 + Math.sin(tt * 1.3) * 0.007; return <g transform={`translate(${x} ${y}) scale(${s * dir} ${s}) rotate(${rot}) scale(1 ${br})`}>{children}</g>; };
const Ln = (x1: number, y1: number, x2: number, y2: number, w: number, c: string) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={w} strokeLinecap="round" />;
const Kepala = (cx: number, cy: number, r: number, c: string) => <ellipse cx={cx} cy={cy} rx={r * 0.86} ry={r} fill={c} />;
const Mata: React.FC<{ cx: number; cy: number; gap?: number; r?: number; c?: string }> = ({ cx, cy, gap = 26, r = 9, c = '#fff3d0' }) => (<g><circle cx={cx - gap} cy={cy} r={r} fill={c} /><circle cx={cx + gap} cy={cy} r={r} fill={c} /><circle cx={cx - gap} cy={cy} r={r * 3} fill="url(#kglow)" opacity={0.35} style={{ mixBlendMode: 'screen' }} /><circle cx={cx + gap} cy={cy} r={r * 3} fill="url(#kglow)" opacity={0.35} style={{ mixBlendMode: 'screen' }} /></g>);

// ===== MAKHLUK =====
// Pocong: kain kafan terikat di kepala, atas dan kaki; melompat kecil bila lompat=true
export const Pocong: React.FC<T & { lompat?: boolean; wajah?: boolean }> = ({ x, y, s, dir, t = 0, col = '#d8d0bc', lompat, wajah = true }) => { const hop = lompat ? -Math.abs(Math.sin(t * 3)) * 70 : 0; return (<G x={x} y={y + hop * (s ?? 0.4)} s={s} dir={dir}>
  <path d="M -92 0 C -112 -240 -100 -500 -78 -700 C -64 -800 -50 -850 -34 -880 L 34 -880 C 50 -850 64 -800 78 -700 C 100 -500 112 -240 92 0 Z" fill={col} opacity={0.95} />
  <circle cx={0} cy={-880} r={46} fill={col} /><path d="M -22 -930 L 0 -980 L 22 -930 Z" fill={col} />
  <path d="M -80 -90 Q 0 -70 80 -90 M -86 -380 Q 0 -360 86 -380 M -70 -640 Q 0 -620 70 -640" stroke="#6b5a3a" strokeWidth={7} fill="none" opacity={0.8} />
  {wajah && <g><ellipse cx={-16} cy={-884} rx={9} ry={14} fill="#120a06" /><ellipse cx={16} cy={-884} rx={9} ry={14} fill="#120a06" /><path d="M -10 -846 Q 0 -836 10 -846" stroke="#120a06" strokeWidth={4} fill="none" /></g>}
  <path d="M -60 -300 C -70 -420 -60 -560 -48 -640" stroke="#120a06" strokeOpacity={0.18} strokeWidth={10} fill="none" /><DPocong t={t} /></G>); };
// Kuntilanak: gaun putih panjang, rambut panjang tergerai menutupi wajah
export const Kuntilanak: React.FC<T> = ({ x, y, s, dir, t = 0, col = '#e4dcc8' }) => (<G x={x} y={y} s={s} dir={dir}>
  <path d={`M -60 -700 C -140 -500 -170 -200 -190 0 L 190 0 C 170 -200 140 -500 60 -700 Z`} fill={col} opacity={0.92} />{[-130, -60, 20, 100, 150].map((a, i) => <path key={i} d={`M ${a} 0 Q ${a + Math.sin(t * 2 + i) * 14} -30 ${a + 30} 0`} stroke="#9a9280" strokeWidth={3} fill="none" opacity={0.6} />)}
  <path d="M -70 -700 C -90 -620 -150 -560 -140 -400" stroke="#d8d0bc" strokeWidth={30} fill="none" opacity={0.9} /><path d="M 70 -700 C 90 -620 150 -560 140 -400" stroke="#d8d0bc" strokeWidth={30} fill="none" opacity={0.9} />
  <ellipse cx={0} cy={-780} rx={52} ry={62} fill="#cfc7b2" />
  <path d={`M -64 -840 C -100 -760 -92 -560 ${-110 + Math.sin(t * 1.4) * 14} -240 L -90 -240 C -70 -560 -50 -720 -40 -840 Z M 64 -840 C 100 -760 92 -560 ${110 + Math.sin(t * 1.4 + 1) * 14} -240 L 90 -240 C 70 -560 50 -720 40 -840 Z M -64 -850 C -30 -900 30 -900 64 -850 L 50 -740 L -50 -740 Z`} fill="#0a0604" />
  <Mata cx={0} cy={-770} gap={18} r={6} /><DKuntilanak t={t} /></G>);
// Tuyul: anak kecil botak, telanjang dada, telinga besar
export const Tuyul: React.FC<T> = ({ x, y, s = 0.5, dir, t = 0, col = '#3a2a1c' }) => (<G x={x} y={y} s={s} dir={dir}>
  <ellipse cx={0} cy={-300} rx={70} ry={80} fill={col} /><circle cx={-70} cy={-310} r={26} fill={col} /><circle cx={70} cy={-310} r={26} fill={col} />
  <path d="M -50 -230 C -70 -160 -60 -90 -40 -60 L -40 0 L -16 0 L -10 -60 L 10 -60 L 16 0 L 40 0 L 40 -60 C 60 -90 70 -160 50 -230 Z" fill={col} />
  <path d="M -60 -190 Q -110 -140 -90 -90 M 60 -190 Q 110 -140 90 -90" stroke={col} strokeWidth={18} fill="none" strokeLinecap="round" /><Mata cx={0} cy={-300} gap={24} r={8} c="#ffd54a" />
  <path d="M -20 -262 Q 0 -250 20 -262" stroke="#120a06" strokeWidth={5} fill="none" /><DTuyul t={t} /></G>);
// Genderuwo: besar, berbulu, tangan panjang, mata menyala
export const Genderuwo: React.FC<T> = ({ x, y, s = 0.45, dir, t = 0, col = '#0c0806' }) => (<G x={x} y={y} s={s} dir={dir}>
  <path d={`M -200 -300 C -240 -560 -150 -820 0 -860 C 150 -820 240 -560 200 -300 L 160 0 L 60 0 L 40 -240 L -40 -240 L -60 0 L -160 0 Z`} fill={col} />
  <path d={`M -190 -600 C -300 -480 -310 -260 -${280 + Math.sin(t) * 10} -80 L -230 -60 C -230 -240 -210 -440 -150 -540 Z M 190 -600 C 300 -480 310 -260 ${280 + Math.sin(t + 1) * 10} -80 L 230 -60 C 230 -240 210 -440 150 -540 Z`} fill={col} />
  {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${-190 + i * 18} ${-560 - Math.sin(i) * 40} l ${(i % 2 ? 8 : -8)} -34`} stroke={col} strokeWidth={5} />)}
  <circle cx={0} cy={-840} r={90} fill={col} /><path d="M -60 -900 L -40 -960 L -20 -910 M 60 -900 L 40 -960 L 20 -910" fill={col} stroke={col} strokeWidth={8} /><Mata cx={0} cy={-850} gap={34} r={13} c="#ff4a3a" />
  <path d="M -40 -790 Q 0 -770 40 -790" stroke="#d8d0bc" strokeWidth={5} fill="none" /><DGenderuwo t={t} /></G>);
// Wewe Gombel: perempuan tua membungkuk, payudara panjang, rambut kusut
export const WeweGombel: React.FC<T> = ({ x, y, s = 0.42, dir, t = 0, col = '#120a06' }) => (<G x={x} y={y} s={s} dir={dir}>
  <path d="M -100 0 C -140 -200 -110 -420 -60 -560 C -40 -620 0 -660 60 -640 C 120 -600 120 -480 90 -360 C 80 -240 110 -120 100 0 Z" fill={col} />
  <circle cx={70} cy={-680} r={52} fill={col} /><path d={`M 20 -720 C -40 -700 -80 -600 ${-120 + Math.sin(t) * 12} -400 M 40 -730 C 0 -740 -30 -660 -50 -540`} stroke={col} strokeWidth={22} fill="none" strokeLinecap="round" />
  <path d="M 100 -520 Q 150 -380 130 -200" stroke={col} strokeWidth={24} fill="none" strokeLinecap="round" /><Mata cx={78} cy={-682} gap={16} r={6} c="#fff3d0" />
  <path d="M 20 -480 Q -60 -330 -40 -180" stroke={col} strokeWidth={34} fill="none" strokeLinecap="round" /><DWewe t={t} /></G>);
export const Leak: React.FC<T> = ({ x, y, s = 0.4, dir, t = 0, col = '#120a06' }) => (<G x={x} y={y} s={s} dir={dir}>
  <circle cx={0} cy={-860} r={80} fill={col} /><path d="M -30 -930 C -20 -990 20 -990 30 -930" fill={col} />
  <path d={`M -60 -800 C -90 -600 -80 -380 -50 -240 M 60 -800 C 90 -600 80 -380 50 -240`} stroke={col} strokeWidth={30} fill="none" />
  <path d="M -50 -240 L -50 0 M 50 -240 L 50 0" stroke={col} strokeWidth={34} />
  <path d={`M -60 -820 L -300 ${-640 + Math.sin(t * 2) * 20} M 60 -820 L 300 ${-640 - Math.sin(t * 2) * 20}`} stroke={col} strokeWidth={22} />
  <path d="M -26 -840 Q 0 -780 26 -840 L 18 -760 L 8 -790 L 0 -750 L -8 -790 L -18 -760 Z" fill="#d8d0bc" opacity={0.85} />
  <Mata cx={0} cy={-870} gap={26} r={9} c="#ff4a3a" /><DLeak t={t} /></G>);

// ===== WARGA / PROFESI =====
const Badan: React.FC<{ col: string; w?: number; h?: number; sarung?: boolean; arm?: number; t?: number }> = ({ col, w = 56, h = 500, sarung, arm = 0, t = 0 }) => (<g>
  <path d={`M ${-w} -${h + 180} C ${-w - 14} -${h} ${-w + 8} -${h * 0.5} ${-w + 6} -${h * 0.3} L ${w - 6} -${h * 0.3} C ${w - 8} -${h * 0.5} ${w + 14} -${h} ${w} -${h + 180} Z`} fill={col} />
  <path d={`M ${-w + 6} -${h * 0.3} ${sarung ? `L ${-w - 4} 0 L ${w + 4} 0` : `L ${-w + 12} 0 L -6 0 L 0 -${h * 0.2} L 6 0 L ${w - 12} 0`} L ${w - 6} -${h * 0.3} Z`} fill={col} />
  <path d={`M ${-w} -${h + 150} Q ${-w - 70} -${h * 0.7 - arm * 20} ${-w - 56} -${h * 0.3 + arm * 40}`} stroke={col} strokeWidth={26} fill="none" strokeLinecap="round" /><path d={`M ${w} -${h + 150} Q ${w + 70} -${h * 0.7 + arm * 20 + Math.sin(t) * 6} ${w + 56} -${h * 0.3 - arm * 30}`} stroke={col} strokeWidth={26} fill="none" strokeLinecap="round" /></g>);

// ===== POSE DASAR (siluet generik, dapat diberi topi/rambut lewat children) =====

// ===== POSE ANATOMIS (garis luar jelas, isi hitam, tepi cahaya tipis) =====
const PF: React.FC<T & { children: React.ReactNode; diam?: boolean }> = ({ x, y, s = 0.42, dir, diam, children }) => { const id = 'pf' + useId().replace(/:/g, ''); const r = Math.max(1, 1.5 / s); return (<G x={x} y={y} s={s} dir={dir} diam={diam}><defs><filter id={id} filterUnits="userSpaceOnUse" x={-700} y={-1500} width={1400} height={1600}><feMorphology in="SourceAlpha" operator="dilate" radius={r} result="d" /><feGaussianBlur in="d" stdDeviation={r * 0.7} result="b" /><feFlood floodColor="#e8e4d0" floodOpacity="0.5" /><feComposite in2="b" operator="in" result="rim" /><feMerge><feMergeNode in="rim" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs><g filter={`url(#${id})`}>{children}</g></G>); };
const Pec = (cx: number, cy: number, c: string) => <path d={`M ${cx - 50} ${cy - 22} L ${cx - 46} ${cy - 84} L ${cx + 46} ${cy - 84} L ${cx + 50} ${cy - 22} Z`} fill={c} />;
export const PoseJongkok: React.FC<T> = ({ x, y, s = 0.42, dir, col = K }) => (<PF x={x} y={y} s={s} dir={dir}><g fill={col}>{Ln(-10, -190, 140, -230, 84, col)}{Ln(140, -230, 70, -16, 60, col)}<path d="M 20 -4 L 110 -4 C 130 4 128 24 110 26 L 20 26 Z" transform="translate(0 -26)" />{Ln(-10, -200, 70, -470, 130, col)}{Ln(70, -470, 110, -520, 80, col)}<ellipse cx={116} cy={-580} rx={52} ry={60} /><path d="M 70 -610 L 74 -664 L 166 -660 L 166 -606 Z" />{Ln(100, -470, 190, -360, 46, col)}{Ln(190, -360, 190, -250, 38, col)}<circle cx={192} cy={-236} r={30} /></g></PF>);
export const PoseBerdoa: React.FC<T> = ({ x, y, s = 0.42, dir, col = K }) => (<PF x={x} y={y} s={s} dir={dir}><g fill={col}><path d="M -230 -24 C -230 -50 -120 -56 40 -44 L 40 -10 L -230 -8 Z" />{Ln(40, -40, -10, -270, 90, col)}{Ln(-10, -270, 20, -540, 120, col)}<path d="M -80 -270 C -110 -150 -140 -60 -170 -14 L 70 -14 C 90 -100 90 -200 70 -290 Z" />{Ln(24, -560, 30, -610, 60, col)}<ellipse cx={34} cy={-650} rx={48} ry={56} />{Pec(34, -668, col)}{Ln(40, -520, 96, -420, 42, col)}{Ln(96, -420, 130, -520, 34, col)}<circle cx={134} cy={-534} r={26} /></g></PF>);
export const PoseTidur: React.FC<T> = ({ x, y, s = 0.42, dir, col = K }) => (<PF x={x} y={y} s={s} dir={dir} diam><g fill={col}><ellipse cx={-10} cy={4} rx={340} ry={9} opacity={0.3} />{Ln(-240, -50, -330, -30, 44, col)}{Ln(-60, -62, -230, -90, 60, col)}{Ln(-230, -90, -330, -40, 44, col)}{Ln(220, -62, -60, -64, 110, col)}<ellipse cx={310} cy={-70} rx={54} ry={48} />{Ln(200, -90, 120, -120, 34, col)}{Ln(120, -120, 60, -90, 30, col)}<rect x={250} y={-30} width={100} height={24} rx={10} opacity={0.0} /></g></PF>);
export const PoseMerangkak: React.FC<T & { t?: number }> = ({ x, y, s = 0.42, dir, t = 0, col = K }) => { const a = Math.sin(t * 4), b = Math.sin(t * 4 + Math.PI); return (<PF x={x} y={y} s={s} dir={dir}><g fill={col}>{Ln(-150, -250, 130, -270, 120, col)}{Ln(-150, -240, -200 + b * 40, -110, 60, col)}{Ln(-200 + b * 40, -110, -250 + b * 50, -16, 44, col)}{Ln(-130, -240, -100 + a * 40, -110, 56, col)}{Ln(-100 + a * 40, -110, -90 + a * 50, -16, 40, col)}{Ln(130, -260, 180 + a * 36, -130, 48, col)}{Ln(180 + a * 36, -130, 200 + a * 44, -16, 36, col)}{Ln(110, -260, 120 + b * 36, -130, 44, col)}{Ln(120 + b * 36, -130, 140 + b * 44, -16, 34, col)}<ellipse cx={218} cy={-300} rx={46} ry={52} />{Ln(160, -280, 188, -296, 50, col)}</g></PF>); };

export const PoseTergantung: React.FC<T & { t?: number }> = ({ x, y, s = 0.42, dir, t = 0, col = K }) => (<G x={x} y={y} s={s} dir={dir} diam><g transform={`rotate(${Math.sin(t * 1.2) * 4} 0 -900)`}><line y1={-1200} y2={-860} stroke="#5a4630" strokeWidth={8} /><path d="M -50 -860 C -70 -700 -60 -560 -40 -460 L 40 -460 C 60 -560 70 -700 50 -860 Z" fill={col} />{Kepala(8, -900, 50, col)}<path d="M -30 -460 L -34 -200 L -4 -200 L -2 -460 M 30 -460 L 32 -200 L 62 -200 L 6 -460" stroke={col} strokeWidth={30} fill="none" /></g></G>);

// ===== WARGA / PROFESI — kini memakai RIG <Tokoh> (jalan, napas, sway, pose) + properti kostum =====
type R = T & { walk?: number; lean?: number; sit?: boolean; aksi?: 'palu' | 'tunjuk' | 'takut' | 'menoleh' | 'none'; ap?: number; fear?: number; arm?: [number, number]; look?: number };
const Rig: React.FC<R & { skala?: number; hat?: 'peci' | 'caping' | 'kopiah' | 'sorban' | 'none'; hold?: 'tongkat' | 'cangkul' | 'palu' | 'none'; extra?: (u: number) => React.ReactNode; over?: React.ReactNode; [k: string]: any }> = ({ x, y, s = 0.42, dir = 1, t = 0, col, skala = 0.92, extra, over, ...rest }) => { const u = s * skala; return (<g><Tokoh x={x} y={y} s={u} dir={dir} t={t} shirt={col && col !== K ? col : undefined} {...(rest as any)} />{over && <g transform={`translate(${x} ${y}) scale(${u * dir} ${u})`}>{over}</g>}</g>); };
export const Dukun: React.FC<R & { dupa?: boolean }> = ({ dupa, t = 0, ...p }) => <Rig {...p} t={t} hat="sorban" hold="tongkat" sarung rambut="uban" umur={65} over={<g><path d="M -66 -940 L 76 -940" stroke="#c4281c" strokeWidth={10} opacity={0.85} /><path d="M -30 -790 Q 10 -700 50 -790" fill="none" stroke="#d8d0bc" strokeWidth={5} opacity={0.6} />{dupa && <g transform="translate(150 -520)"><line y2={-120} stroke="#5a4630" strokeWidth={6} /><circle cy={-120} r={6} fill="#ff6a2a" />{Array.from({ length: 5 }, (_, i) => <circle key={i} cx={Math.sin(t * 1.3 + i) * 12} cy={-160 - i * 40} r={9 + i * 5} fill="#9aa8c0" opacity={0.2 - i * 0.03} />)}</g>}</g>} />;
export const Kyai: React.FC<R> = (p) => <Rig {...p} hat="kopiah" sarung rambut="uban" umur={72} over={<path d="M 20 -860 Q 30 -770 6 -756 Q 20 -820 12 -850 Z" fill="#d8d0bc" opacity={0.9} />} />;
export const IbuHamil: React.FC<R> = (p) => <Rig {...p} w fat={1.05} over={<ellipse cx={34} cy={-640} rx={70} ry={88} fill="#120a06" />} />;
export const Anak: React.FC<R & { laki?: boolean }> = ({ laki = true, ...p }) => <Rig {...p} skala={0.92 * 0.62} w={!laki} fat={0.85} rambut={laki ? 'pendek' : 'kuncir'} umur={8} />;
export const Pedagang: React.FC<R & { pikul?: boolean }> = ({ pikul = true, ...p }) => <Rig {...p} hat="caping" over={pikul && <g stroke="#120a06" fill="#120a06"><line x1={-300} y1={-770} x2={300} y2={-740} strokeWidth={12} /><path d="M -300 -770 L -300 -560 M -240 -768 L -240 -560" strokeWidth={4} fill="none" /><path d="M -350 -560 L -190 -560 L -210 -430 L -330 -430 Z" /><path d="M 300 -740 L 300 -540 M 240 -742 L 240 -540" strokeWidth={4} fill="none" /><path d="M 190 -540 L 350 -540 L 330 -420 L 210 -420 Z" /></g>} />;
export const Petani: React.FC<R & { cangkul?: boolean }> = ({ cangkul = true, ...p }) => <Rig {...p} hat="caping" hold={cangkul ? 'cangkul' : 'none'} />;
export const Nelayan: React.FC<R> = (p) => <Rig {...p} hat="caping" over={<g><path d="M 60 -560 L 360 -700" stroke="#120a06" strokeWidth={8} fill="none" /><path d="M 360 -700 Q 390 -480 370 -300" stroke="#6b5a3a" strokeWidth={3} fill="none" opacity={0.85} /></g>} />;
export const Polisi: React.FC<R> = (p) => <Rig {...p} hat="peci" over={<g><rect x={-46} y={-588} width={92} height={14} fill="#6b5a3a" opacity={0.8} /><circle cx={4} cy={-720} r={11} fill="#8a6a3a" opacity={0.85} /><path d="M 60 -580 L 110 -400" stroke="#120a06" strokeWidth={14} /></g>} />;
export const Tentara: React.FC<R> = (p) => <Rig {...p} hat="peci" over={<g><path d="M -10 -770 L 170 -520 L 190 -540 L 10 -790 Z" fill="#120a06" /><path d="M 120 -560 L 360 -430 L 360 -390 L 110 -520 Z" fill="#120a06" /></g>} />;
export const Petugas: React.FC<R & { senter?: boolean }> = ({ senter = true, ...p }) => <Rig {...p} hat="peci" senter={senter} />;

export const PoseLari: React.FC<R> = (p) => <Rig {...p} walk={1.8} lean={16} arm={[62, 52]} aksi="takut" fear={0.4} />;
export const PoseMenunjuk: React.FC<R> = (p) => <Rig {...p} aksi="tunjuk" arm={[86, 2]} />;
export const PoseDuduk: React.FC<R> = (p) => <Rig {...p} sit />;
