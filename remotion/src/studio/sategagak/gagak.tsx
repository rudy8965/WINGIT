import React from 'react';
import { sn, cl, sm, mix, R, rad, uid, angin as anginT } from '../visual/alat';
import { HITAM, halus } from './alam';

// GAGAK BARU untuk video "Sate Gagak": gagak bertengger (tampak samping, bisa menoleh ke kamera, memiringkan kepala),
// gagak terbang mengepak, gagak jatuh, kepala gagak close-up dengan mata detail, dan sehelai bulu hitam.
// Satuan: gagak bertengger tinggi ±200 pada s = 1, (x, y) = kaki di tempat bertengger, menghadap kanan (dir -1 = kiri).

type Pt = [number, number];

export type GagakP = {
  x: number; y: number; s?: number; t: number; dir?: 1 | -1; c?: string; seed?: number;
  /** 0 profil .. 1 menatap kamera (paruh memendek, dua mata tampak) */
  tatap?: number;
  /** derajat kepala miring (gerak khas gagak) */
  miring?: number;
  /** derajat kepala menunduk (+) / mendongak (-) */
  tunduk?: number;
  /** 0 sayap terlipat .. 1 terentang */
  kepak?: number;
  /** warna kilat mata (null = tanpa kilat) */
  mata?: string | null;
  /** garis tepi cahaya di punggung dan kepala */
  tepi?: string | null;
  /** 0..1 bulu mengembang (gelisah) */
  kembang?: number;
};

/** gagak bertengger tampak samping. Kepala bergerak sendiri pelan (patah-patah seperti burung) kecuali diatur. */
export const Gagak: React.FC<GagakP> = ({ x, y, s = 1, t, dir = 1, c = HITAM, seed = 0, tatap = 0, miring = 0, tunduk = 0, kepak = 0, mata = '#d8d0c0', tepi = null, kembang = 0 }) => {
  const a = anginT(t, seed), tt = cl(tatap), kp = cl(kepak);
  // kepala bergerak patah-patah: sudut berpindah tiap ±1,3 detik
  const lang = Math.floor(t / 1.3 + seed * 0.37), sel = sm(cl(((t / 1.3 + seed * 0.37) % 1) * 6));
  const kSud = mix(-14 + 28 * R(lang, seed), -14 + 28 * R(lang + 1, seed), sel);
  const mr = miring + kSud * (1 - tt) * 0.6, td = tunduk + 3 * sn(t * 0.9 + seed);
  const napas = 1.5 * sn(t * 2.1 + seed), kb = 1 + 0.08 * kembang;
  const badan: Pt[] = [[-96, -64], [-60, -108], [-6, -128], [44, -126], [74, -106], [80, -78], [62, -46], [26, -28], [-24, -26], [-70, -36]];
  const ekor = `M -86 -60 L ${-190 + 6 * a} ${-26 + 4 * sn(t * 1.7 + seed)} L ${-196 + 6 * a} ${-8 + 4 * sn(t * 1.7 + seed)} L ${-168 + 4 * a} ${-4} L -80 -38 Z`;
  // sayap terlipat (bulu primer di atas ekor) atau terentang
  const sayapLipat = `M 54 -112 Q -10 -124 -70 -92 L ${-150 + 3 * a} -54 L -120 -52 L ${-142 + 3 * a} -42 L -100 -40 Q -20 -40 40 -62 Z`;
  const sayapBuka = (sisi: number) => { const ang = -60 - 70 * kp * (0.6 + 0.4 * sn(t * 14 + sisi)), r = rad(ang), L = 260;
    const ex = 20 + Math.cos(r) * L * 0.4 * sisi, ey = -110 + Math.sin(r) * L;
    return `M 40 -110 Q ${ex + 40} ${ey + 40} ${ex} ${ey} ${Array.from({ length: 6 }, (_, j) => `L ${ex - 20 - j * 26} ${ey + 20 + j * 22} L ${ex - 30 - j * 26} ${ey + 34 + j * 22}`).join(' ')} L -60 -90 Z`; };
  const id = uid('gk');
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`} fill={c}>
    {/* kaki mencengkeram */}
    <path d="M 4 -30 L -2 0 M 22 -30 L 24 0" stroke={c} strokeWidth={6} strokeLinecap="round" />
    <path d="M -22 2 L 12 0 L 30 4 M 8 0 L 46 3" stroke={c} strokeWidth={5} strokeLinecap="round" fill="none" />
    <path d={ekor} />
    {kp > 0.02 && <path d={sayapBuka(-1)} opacity={0.95} />}
    <g transform={`translate(0 ${napas}) scale(${kb})`}>
      <path d={halus(badan)} />
      {/* bulu dada kasar */}
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${56 - i * 6} ${-90 + i * 8} l 12 6`} stroke={c} strokeWidth={5} strokeLinecap="round" />)}
      {kp <= 0.02 ? <path d={sayapLipat} /> : <path d={sayapBuka(1)} />}
      {tepi && <path d="M -92 -66 Q -40 -128 40 -126 Q 70 -118 78 -96" stroke={tepi} strokeWidth={3.5} strokeOpacity={0.75} fill="none" strokeLinecap="round" />}
      {tepi && <path d="M -70 -92 Q -100 -74 -146 -54" stroke={tepi} strokeWidth={2} strokeOpacity={0.4} fill="none" />}
    </g>
    {/* leher dan kepala */}
    <g transform={`translate(62 ${-116 + napas}) rotate(${td + mr * 0.3}) `}>
      <g transform={`rotate(${mr})`}>
        <path d={halus([[-34, 10], [-30, -24], [-8, -44], [22, -44], [42, -30], [46, -6], [34, 14], [0, 22]])} />
        {/* paruh tebal melengkung, memendek saat menatap kamera */}
        <g transform={`translate(40 -16) scale(${mix(1, 0.35, tt)} 1)`}>
          <path d="M -6 -16 Q 34 -18 72 -2 Q 40 2 -4 8 Z" />
          <path d="M -4 0 Q 30 4 62 0" stroke="#000" strokeOpacity={0.5} strokeWidth={2} fill="none" />
          {tepi && <path d="M -4 -16 Q 34 -18 70 -3" stroke={tepi} strokeWidth={2.5} strokeOpacity={0.7} fill="none" />}
        </g>
        {/* bulu hidung kasar di pangkal paruh */}
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${30 + i * 2} ${-26 + i * 4} l 14 2`} stroke={c} strokeWidth={3} />)}
        {tepi && <path d="M -30 -22 Q -8 -48 24 -44" stroke={tepi} strokeWidth={3} strokeOpacity={0.8} fill="none" />}
        {/* mata: kilat kecil; saat menatap kamera muncul dua mata */}
        {mata && <g><circle cx={mix(22, 16, tt)} cy={-22} r={4.2} fill={mata} opacity={0.9} />
          {tt > 0.3 && <circle cx={34} cy={-22} r={4.2} fill={mata} opacity={0.9 * (tt - 0.3) / 0.7} />}</g>}
      </g>
    </g>
    <defs><clipPath id={id}><rect x={-1} y={-1} width={1} height={1} /></clipPath></defs>
  </g>);
};

/** gagak terbang tampak samping: sayap mengepak (fase dari waktu), kaki terlipat; (x, y) = tengah badan */
export const GagakTerbang: React.FC<{ x: number; y: number; s?: number; t: number; dir?: 1 | -1; c?: string; seed?: number; laju?: number; luncur?: number; tepi?: string | null }> = ({ x, y, s = 1, t, dir = 1, c = HITAM, seed = 0, laju = 1, luncur = 0, tepi = null }) => {
  const f = sn(t * 9 * laju + seed * 2) * (1 - luncur * 0.85), up = -f;
  const sayap = (jauh: number) => { const tip: Pt = [-50 + 20 * f, -20 + 130 * f * (jauh ? 0.8 : 1)], mid: Pt = [10, -20 + 70 * f];
    return `M 30 -10 Q ${mid[0]} ${mid[1] - 20 * up} ${tip[0]} ${tip[1]} ${Array.from({ length: 5 }, (_, j) => `L ${tip[0] - 8 - j * 12} ${tip[1] - 4 * Math.sign(f + 0.01) + j * (4 - 9 * f)} L ${tip[0] - 14 - j * 12} ${tip[1] + j * (5 - 9 * f) + 6}`).join(' ')} Q ${-60} ${-10 + 50 * f} -40 0 Z`; };
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s}) rotate(${-4 * f})`} fill={c}>
    <path d={sayap(1)} opacity={0.85} />
    <path d={halus([[-80, 0], [-40, -18], [30, -22], [70, -18], [96, -4], [70, 10], [10, 14], [-60, 10]])} />
    <path d="M -76 -4 L -150 -14 L -156 6 L -130 12 L -74 8 Z" />
    <path d="M 92 -12 Q 120 -10 146 -2 Q 120 4 92 4 Z" />
    <path d={sayap(0)} />
    {tepi && <path d="M -60 -8 Q 20 -26 90 -10" stroke={tepi} strokeWidth={3} strokeOpacity={0.6} fill="none" />}
  </g>);
};

/** gagak jatuh: badan terguling, sayap setengah terbuka tak bertenaga, bulu lepas melayang; u 0..1 kemajuan jatuh */
export const GagakJatuh: React.FC<{ x: number; y: number; s?: number; t: number; u: number; c?: string; seed?: number; tepi?: string | null }> = ({ x, y, s = 1, t, u, c = HITAM, seed = 0, tepi = null }) => (<g>
  <g transform={`translate(${x} ${y}) rotate(${-30 + 260 * u}) translate(0 100)`}>
    <Gagak x={0} y={0} s={s} t={t} kepak={0.45} mata={null} tepi={tepi} c={c} seed={seed} />
  </g>
  {Array.from({ length: 7 }, (_, i) => { const v = cl(u * 1.3 - i * 0.04), bx = x + (60 * R(i, seed) - 30 + 80 * (R(i, seed + 1) - 0.5) * v) * s * 2, by = y - (40 + 160 * v * (0.3 + R(i, seed + 2))) * s + 30 * sn(t * 3 + i);
    return <Bulu key={i} x={bx} y={by} s={s * 0.5} r={(t * 120 + i * 50) % 360} c={c} op={v > 0 ? 1 : 0} />; })}
</g>);

/** sehelai bulu hitam: (x, y) = tengah, r = sudut */
export const Bulu: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; tepi?: string | null; op?: number }> = ({ x, y, s = 1, r = 0, c = HITAM, tepi = null, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={op}>
    <path d="M 0 -80 Q 22 -40 18 20 Q 10 60 0 80 Q -14 50 -16 10 Q -18 -40 0 -80 Z" fill={c} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M 0 ${-60 + i * 15} l ${i % 2 ? 14 : -14} 10`} stroke="#000" strokeOpacity={0.4} strokeWidth={1.5} />)}
    <path d="M 0 -84 L 0 92" stroke={tepi ?? '#5a5060'} strokeWidth={2} strokeOpacity={0.7} />
    {tepi && <path d="M 0 -80 Q 22 -40 18 20" stroke={tepi} strokeWidth={2} strokeOpacity={0.6} fill="none" />}
  </g>);

/** kepala gagak close-up tampak samping (atau menoleh ke kamera): bulu berlapis, kilau biru-ungu, paruh kasar, mata detail.
 *  (x, y) = mata, s = 1 lebar kepala ±520 px. lirik -1..1, kedip 0..1, tatap 0..1 menoleh ke kamera. */
export const GagakDekat: React.FC<{ x: number; y: number; s?: number; t: number; dir?: 1 | -1; c?: string; tepi?: string; seed?: number; tatap?: number; miring?: number; kedip?: number; terang?: number; iris?: string }> = ({ x, y, s = 1, t, dir = 1, c = HITAM, tepi = '#ffc27a', seed = 0, tatap = 0, miring = 0, kedip, terang = 1, iris = '#3a2418' }) => {
  const tt = cl(tatap), K = cl(terang), a = anginT(t, seed);
  const kd = kedip ?? (((t + seed * 1.7) % 5.2) < 0.14 ? 1 : 0);
  const id = uid('gd');
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s}) rotate(${miring + 1.5 * sn(t * 0.6 + seed)})`}>
    <defs><radialGradient id={id} cx="0.35" cy="0.35" r="0.7"><stop offset="0" stopColor="#3a2a1a" /><stop offset="0.5" stopColor={iris} /><stop offset="1" stopColor="#050202" /></radialGradient></defs>
    {/* leher dan bahu berbulu */}
    <path d={halus([[-520, 900], [-560, 300], [-420, -40], [-260, -240], [-40, -300], [160, -260], [280, -150], [300, 40], [220, 260], [120, 520], [160, 900]])} fill={c} />
    {/* bulu tengkuk berlapis, tiap helai bergoyang angin */}
    {Array.from({ length: 34 }, (_, i) => { const u = i / 33, bx = mix(-520, 140, u) + 40 * R(i, seed), by = mix(300, -260, Math.sin(u * Math.PI * 0.6)) + 120 * R(i, seed + 1), sw = 10 * sn(t * 1.4 + i) + 16 * a;
      return <path key={i} d={`M ${bx} ${by} q ${-60 + sw} ${30} ${-110 + sw} ${90}`} stroke={tepi} strokeOpacity={(0.12 + 0.12 * R(i, seed + 2)) * K} strokeWidth={3} fill="none" />; })}
    {/* kilau biru-ungu khas gagak di tengkuk dan pipi */}
    <path d="M -380 -60 Q -200 -230 40 -270" stroke="#7a86c8" strokeOpacity={0.35 * K} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M -300 120 Q -160 40 -40 60" stroke="#8a70b0" strokeOpacity={0.22 * K} strokeWidth={16} fill="none" strokeLinecap="round" />
    {/* paruh besar: bagian atas melengkung, ujung kait, bulu hidung kasar menutup pangkal */}
    <g transform={`translate(230 -40) scale(${mix(1, 0.3, tt)} 1)`}>
      <path d="M -40 -110 Q 200 -150 470 -20 Q 480 6 450 10 Q 200 10 -30 40 Z" fill={c} />
      <path d="M -30 40 Q 180 30 440 14 Q 300 70 -20 100 Z" fill={c} />
      <path d="M -40 -110 Q 200 -150 470 -20" stroke={tepi} strokeWidth={8} strokeOpacity={0.8 * K} fill="none" strokeLinecap="round" />
      <path d="M 0 30 Q 200 24 440 12" stroke="#000" strokeWidth={6} fill="none" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-20 + i * 9} ${-110 + i * 10} q 70 -6 120 18`} stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" />)}
      {Array.from({ length: 7 }, (_, i) => <path key={`g${i}`} d={`M ${120 + i * 40} ${-60 + i * 8} l 26 -4`} stroke={tepi} strokeOpacity={0.18 * K} strokeWidth={2} />)}
      <ellipse cx={60} cy={-50} rx={18} ry={8} fill="#000" opacity={0.6} />
    </g>
    {/* mata: kelopak berbulu, iris coklat tua bercincin, pupil besar, pantulan jendela */}
    <g>
      <ellipse cx={0} cy={0} rx={70} ry={64} fill="#050202" />
      <path d="M -74 -10 Q 0 -86 74 -10" stroke={tepi} strokeOpacity={0.4 * K} strokeWidth={5} fill="none" />
      {kd < 0.5 ? <g>
        <circle cx={0} cy={0} r={46} fill={`url(#${id})`} />
        <circle cx={4} cy={2} r={30} fill="#030101" />
        <circle cx={-10} cy={-14} r={9} fill="#fff6e8" opacity={0.95} />
        <rect x={10} y={-22} width={10} height={12} fill="#fff6e8" opacity={0.5} />
        <circle cx={0} cy={0} r={46} fill="none" stroke="#6a4a30" strokeOpacity={0.6} strokeWidth={3} />
      </g> : <path d="M -60 4 Q 0 40 60 4 Q 0 24 -60 4 Z" fill="#3a3640" stroke={tepi} strokeOpacity={0.4 * K} strokeWidth={3} />}
      {tt > 0.3 && <g opacity={(tt - 0.3) / 0.7}><ellipse cx={330} cy={0} rx={50} ry={46} fill="#050202" /><circle cx={330} cy={0} r={32} fill={`url(#${id})`} /><circle cx={322} cy={-10} r={7} fill="#fff6e8" /></g>}
    </g>
    {/* garis tepi cahaya di dahi dan tengkuk */}
    <path d="M -420 -40 Q -260 -250 -40 -300 Q 140 -280 250 -150" stroke={tepi} strokeWidth={10} strokeOpacity={0.75 * K} fill="none" strokeLinecap="round" />
    <path d="M -420 -40 Q -260 -250 -40 -300 Q 140 -280 250 -150" stroke="#fff0d0" strokeWidth={3} strokeOpacity={0.55 * K} fill="none" />
  </g>);
};

/** bangkai gagak tergeletak miring di tanah: satu sayap terbentang rebah di tanah, ekor terkembang, kepala terkulai dengan
 *  paruh sedikit terbuka dan mata terpejam, kedua kaki terangkat dengan cakar meringkuk. (x, y) = titik tanah di bawah dada,
 *  kepala ke kiri. Bulu tengkuk bergetar pelan tertiup angin. */
export const BangkaiGagak: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; tepi?: string | null; seed?: number }> = ({ x, y, s = 1, t, c = HITAM, tepi = null, seed = 0 }) => {
  const a = anginT(t, seed);
  // sayap rebah: bulu primer dan sekunder menyebar dari bahu ke belakang-atas, dipipihkan oleh sudut pandang
  const sayap = Array.from({ length: 13 }, (_, i) => { const u = i / 12, sd = rad(-178 + 100 * u), pj = 260 + 130 * Math.sin(u * Math.PI * 0.9) + 20 * R(i, seed);
    return { x1: -10 + Math.cos(sd) * pj, y1: -58 + Math.sin(sd) * pj * 0.26, sd, pj, w: 26 - 6 * u }; });
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* bayangan dan noda darah tipis di tanah */}
    <ellipse cx={20} cy={6} rx={330} ry={30} fill="#000" opacity={0.45} />
    <path d={halus([[-250, 4], [-200, -6], [-120, 0], [-150, 14], [-230, 18]])} fill="#3a0604" opacity={0.55} />
    {/* sayap yang terbentang rebah (di belakang badan): satu bidang bulu rapat, ujung bulu primer terpisah bergerigi */}
    <path d={`M -40 -70 ${sayap.map((b) => `L ${b.x1.toFixed(1)} ${b.y1.toFixed(1)}`).join(' ')} L 140 -80 Z`} fill={c} />
    {sayap.map((b, i) => { const nx = -Math.sin(b.sd) * b.w * 0.45, ny = Math.cos(b.sd) * b.w * 0.45 * 0.26;
      return <path key={i} d={`M ${(b.x1 * 0.7 + nx).toFixed(1)} ${(-58 + (b.y1 + 58) * 0.7 + ny).toFixed(1)} L ${b.x1 + nx * 0.5} ${b.y1 + ny * 0.5} Q ${b.x1 + Math.cos(b.sd) * 34} ${b.y1 + Math.sin(b.sd) * 14} ${b.x1 - nx * 0.5} ${b.y1 - ny * 0.5} L ${(b.x1 * 0.7 - nx).toFixed(1)} ${(-58 + (b.y1 + 58) * 0.7 - ny).toFixed(1)} Z`} fill={c} />; })}
    {sayap.map((b, i) => <path key={`r${i}`} d={`M ${(b.x1 * 0.25).toFixed(1)} ${(-58 + (b.y1 + 58) * 0.25).toFixed(1)} L ${b.x1} ${b.y1}`} stroke="#3a3446" strokeOpacity={0.35} strokeWidth={1.2} />)}
    {/* bulu penutup sayap berlapis seperti sisik dekat bahu */}
    {Array.from({ length: 10 }, (_, i) => { const u = i / 9, sd = rad(-160 + 110 * u), r0 = 90 + 20 * (i % 2); const px = -10 + Math.cos(sd) * r0, py = -58 + Math.sin(sd) * r0 * 0.26;
      return <path key={`c${i}`} d={`M ${px - 18} ${py} q 18 12 36 0`} stroke="#3e3850" strokeOpacity={0.7} strokeWidth={2} fill="none" />; })}
    {/* ekor terkembang ke kanan */}
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={`e${i}`} d={`M 190 -60 L ${380 + 10 * i} ${-110 + 22 * i} L ${392 + 10 * i} ${-92 + 22 * i} Z`} fill={c} stroke="#2a2430" strokeWidth={1.2} />)}
    {/* kaki terangkat, cakar meringkuk */}
    {[[60, -112, -18], [100, -104, 8]].map(([kx, ky, r], i) => <g key={`k${i}`} transform={`translate(${kx} ${ky}) rotate(${r})`} fill="none" stroke="#2c2620" strokeLinecap="round">
      <path d="M 0 0 L 6 -70" strokeWidth={7} />
      <path d="M 6 -70 q -26 -8 -24 -30 q 6 10 14 8" strokeWidth={5} /><path d="M 6 -70 q 4 -30 26 -30 q -4 10 -14 14" strokeWidth={5} /><path d="M 6 -70 q 22 -2 30 16" strokeWidth={4.5} />
    </g>)}
    {/* badan rebah miring */}
    <path d={halus([[-120, -40], [-60, -110], [60, -128], [180, -100], [230, -60], [180, -14], [40, 4], [-90, -6]])} fill={c} />
    {/* sisik bulu dada dan kilau biru-ungu */}
    {Array.from({ length: 16 }, (_, i) => { const bx = -70 + (i % 8) * 30, by = -70 - Math.floor(i / 8) * 24; return <path key={`s${i}`} d={`M ${bx} ${by} q 14 10 28 0`} stroke="#3e3850" strokeOpacity={0.6} strokeWidth={2} fill="none" />; })}
    <path d="M -70 -104 Q 60 -140 200 -92" stroke="#6a6aa0" strokeOpacity={0.35} strokeWidth={6} fill="none" />
    {/* leher terkulai dan kepala menyentuh tanah */}
    <path d={halus([[-120, -40], [-140, -80], [-200, -86], [-246, -60], [-250, -20], [-210, 0], [-150, -4]])} fill={c} />
    {/* bulu tengkuk yang terangkat angin */}
    {[0, 1, 2, 3].map((i) => <path key={`t${i}`} d={`M ${-150 - i * 16} -82 q ${-6 + 6 * a} ${-18 - 4 * i} ${-14 + 10 * a} ${-26 - 6 * i}`} stroke={c} strokeWidth={5} strokeLinecap="round" fill="none" />)}
    {/* paruh sedikit terbuka */}
    <path d="M -240 -54 L -340 -44 Q -300 -36 -244 -36 Z" fill="#1e1a16" stroke="#4a4038" strokeWidth={1.5} />
    <path d="M -244 -30 L -326 -22 Q -290 -12 -240 -16 Z" fill="#1e1a16" stroke="#4a4038" strokeWidth={1.5} />
    <path d="M -250 -40 L -300 -36" stroke="#5a1410" strokeWidth={3} opacity={0.7} />
    {/* mata terpejam: kelopak abu dengan garis */}
    <ellipse cx={-212} cy={-56} rx={14} ry={9} fill="#3a3640" />
    <path d="M -226 -55 Q -212 -50 -198 -56" stroke="#8a8494" strokeWidth={2} fill="none" />
    {/* tepi cahaya senja di punggung dan sayap */}
    {tepi && <g fill="none" stroke={tepi} strokeLinecap="round">
      <path d="M -60 -110 Q 60 -130 180 -100" strokeWidth={4} strokeOpacity={0.75} />
      <path d="M -140 -80 Q -200 -90 -244 -60" strokeWidth={3} strokeOpacity={0.6} />
      {sayap.filter((_, i) => i > 6).map((b, i) => <path key={`p${i}`} d={`M ${b.x1 * 0.6 - 4} ${b.y1 * 0.6 - 24} L ${b.x1} ${b.y1}`} strokeWidth={2} strokeOpacity={0.35} />)}
    </g>}
  </g>);
};
