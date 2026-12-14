import React from 'react';
import { W, H, R, sn, cl, mix, uid, kedip, angin as anginT } from '../../visual/alat';
import { Pendar } from '../../visual/cahaya';

// Latar dan benda BARU untuk contoh ritme dan gerak kamera: kali di tepi sawah, jembatan kayu, tebing berpandan,
// pohon randu, kabut air, dan petromaks. Tidak memakai atau mengubah aset video lain.
// Satu cahaya hangat: kaos lampu petromaks. Bulan hanya pengisi dingin.

export const HITAM = '#0b0604';
export const DINGIN = '#7f94bf';

/** langit malam di atas kali: layar ambar di sekitar petromaks, tepi dingin; awan tipis bergeser, bulan sabit pucat */
export const LangitKali: React.FC<{ t: number; lx: number; ly: number; r?: number; padam?: number; bulan?: [number, number] | null }> = ({ t, lx, ly, r = 1250, padam = 0, bulan = [820, 300] }) => {
  const id = uid('lk'), k = kedip(t, 4) * (1 - padam);
  return (<g>
    <defs>
      <linearGradient id={id + 'd'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2030" /><stop offset="0.55" stopColor="#3a3a48" /><stop offset="1" stopColor="#4a3a3a" /></linearGradient>
      <radialGradient id={id} cx={lx} cy={ly} r={r * (0.98 + 0.02 * k)} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#f2bc72" /><stop offset="0.15" stopColor="#e0a062" /><stop offset="0.5" stopColor="#8e4426" stopOpacity={0.85} /><stop offset="1" stopColor="#2a1210" stopOpacity={0} /></radialGradient>
      <filter id={id + 'a'} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.0022 0.009" numOctaves={3} seed={7} /><feColorMatrix type="matrix" values="0 0 0 0 0.85  0 0 0 0 0.8  0 0 0 0 0.85  0 0 0 2.2 -1.15" /></filter>
    </defs>
    <rect width={W} height={H} fill={`url(#${id}d)`} />
    <rect width={W} height={H} fill={`url(#${id})`} opacity={1 - padam} />
    {/* bulan sabit dengan pendar dingin */}
    {bulan && <circle cx={bulan[0]} cy={bulan[1]} r={120} fill={DINGIN} opacity={0.16} />}
    {bulan && <path d={`M ${bulan[0] - 34} ${bulan[1] - 40} A 52 52 0 1 0 ${bulan[0] + 30} ${bulan[1] + 46} A 40 40 0 1 1 ${bulan[0] - 34} ${bulan[1] - 40} Z`} fill="#e8ecf0" opacity={0.9} />}
    {/* awan tipis berarak pelan */}
    <g transform={`translate(${(t * 9) % 400 - 200} 0)`} opacity={0.35}><rect x={-200} y={0} width={W + 400} height={H * 0.55} filter={`url(#${id}a)`} /></g>
  </g>);
};

/** air kali: pita gelap dengan riak mendatar yang mengalir, pantulan petromaks pecah-pecah (lx = posisi lampu di atas air) */
export const AirKali: React.FC<{ t: number; y0: number; y1?: number; lx?: number; terang?: number; arus?: number; seed?: number }> = ({ t, y0, y1 = H, lx, terang = 1, arus = 1, seed = 0 }) => {
  const id = uid('ak'), n = 46;
  return (<g>
    <defs><linearGradient id={id} x1="0" y1={y0} x2="0" y2={y1} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#3a2a26" /><stop offset="0.3" stopColor="#1c1412" /><stop offset="1" stopColor="#080505" /></linearGradient></defs>
    <rect x={-200} y={y0} width={W + 400} height={y1 - y0} fill={`url(#${id})`} />
    {/* riak: garis-garis pendek yang bergeser mengikuti arus, makin rapat di kejauhan */}
    {Array.from({ length: n }, (_, i) => {
      const u = i / n, y = y0 + (y1 - y0) * u * u + 6, pj = 40 + 160 * u, x = ((R(i, seed) * (W + 400) + t * (14 + 40 * u) * arus) % (W + 400)) - 200;
      return <path key={i} d={`M ${x} ${y} q ${pj / 2} ${-3 - 4 * u} ${pj} 0`} stroke="#c8b8b0" strokeWidth={1 + 2.5 * u} opacity={0.08 + 0.12 * R(i, seed + 3)} fill="none" />;
    })}
    {/* pantulan lampu: potongan garis hangat yang bergetar, hanya di bawah lampu */}
    {lx !== undefined && terang > 0.01 && Array.from({ length: 22 }, (_, i) => {
      const u = i / 22, y = y0 + 10 + (y1 - y0) * 0.75 * u, w = (30 + 90 * u) * (0.6 + 0.4 * sn(t * 3 + i * 1.7)), x = lx + 18 * sn(t * 2.2 + i * 0.9) * (0.4 + u);
      return <rect key={`p${i}`} x={x - w / 2} y={y} width={w} height={3 + 5 * u} rx={3} fill="#ffc070" opacity={terang * (0.55 - 0.45 * u) * (0.6 + 0.4 * kedip(t, i))} />;
    })}
  </g>);
};

/** tebing kali dengan pandan berduri, rumput tinggi bergoyang dan batu; sisi = -1 kiri, 1 kanan */
export const Tebing: React.FC<{ t: number; x: number; y: number; s?: number; sisi?: -1 | 1; c?: string; seed?: number; angin?: number }> = ({ t, x, y, s = 1, sisi = -1, c = HITAM, seed = 0, angin = 0.5 }) => {
  const a = anginT(t, seed) * angin;
  return (<g transform={`translate(${x} ${y}) scale(${s * sisi} ${s})`} fill={c}>
    <path d="M -700 0 L -700 -260 C -560 -300 -420 -250 -300 -230 C -180 -210 -90 -150 -20 -60 C 10 -20 40 -6 80 0 Z" />
    {/* batu kali di kaki tebing */}
    <path d="M 20 0 C 30 -40 90 -52 130 -30 C 150 -16 150 -4 140 4 Z M -60 4 C -70 -20 -30 -34 0 -20 L 10 4 Z" />
    {/* pandan: daun panjang melengkung dengan duri di tepi */}
    {Array.from({ length: 14 }, (_, i) => {
      const bx = -380 + 18 * (i % 5) + 40 * R(i, seed), by = -240, ang = -70 + 140 * R(i, seed + 1), pj = 200 + 140 * R(i, seed + 2), sw = a * (6 + 8 * R(i, 5)) + 2 * sn(t * 1.3 + i);
      const r = ((ang + sw) * Math.PI) / 180, ex = bx + Math.sin(r) * pj, ey = by - Math.cos(r) * pj * 0.9, cx = bx + Math.sin(r) * pj * 0.4, cy = by - pj * 0.75;
      return <g key={i}>
        <path d={`M ${bx - 8} ${by} Q ${cx} ${cy} ${ex} ${ey + 20} Q ${cx + 10} ${cy + 10} ${bx + 8} ${by} Z`} />
        {[0.35, 0.55, 0.75].map((q, j) => <path key={j} d={`M ${mix(bx, ex, q)} ${mix(by, ey, q) - 20 * Math.sin(q * Math.PI)} l ${8 * Math.cos(r)} ${-6}`} stroke={c} strokeWidth={3} />)}
      </g>;
    })}
    {/* rumput tinggi di bibir tebing */}
    {Array.from({ length: 40 }, (_, i) => {
      const bx = -680 + 17 * i + 8 * R(i, seed + 3), by = -250 + 0.22 * Math.max(0, bx + 300) + 30 * Math.max(0, (bx + 300) / 400), h = 60 + 90 * R(i, seed + 4), sw = a * (10 + 12 * R(i, 6)) + 4 * sn(t * 1.7 + i * 0.6);
      return <path key={`r${i}`} d={`M ${bx - 3} ${Math.min(by, 0)} Q ${bx + sw * 0.4} ${Math.min(by, 0) - h * 0.6} ${bx + sw} ${Math.min(by, 0) - h} Q ${bx + sw * 0.4 + 4} ${Math.min(by, 0) - h * 0.55} ${bx + 4} ${Math.min(by, 0)} Z`} />;
    })}
  </g>);
};

/** pohon randu (kapuk): batang tinggi lurus, cabang mendatar bertingkat, buah kapuk tergantung bergoyang */
export const Randu: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; seed?: number }> = ({ t, x, y, s = 1, c = HITAM, seed = 0 }) => {
  const a = anginT(t, seed + 2);
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c} stroke={c}>
    <path d="M -22 0 L -14 -900 L 14 -900 L 24 0 Z" stroke="none" />
    {[0, 1, 2, 3, 4].map((i) => {
      const yy = -360 - i * 120, pj = 260 - i * 34, d = i % 2 ? 1 : -1, ay = a * (2 + i) * 0.8;
      return <g key={i}>
        <path d={`M 0 ${yy} L ${d * pj} ${yy - 30 + ay}`} strokeWidth={14 - i * 2} fill="none" />
        <path d={`M 0 ${yy + 20} L ${-d * pj * 0.7} ${yy - 10 + ay}`} strokeWidth={11 - i * 1.6} fill="none" />
        {Array.from({ length: 5 }, (_, j) => { const bx = d * pj * (0.3 + j * 0.15), by = yy - 26 + ay * (0.3 + j * 0.15) + 8; const ay2 = 4 * sn(t * 1.6 + j + i); return <g key={j}><path d={`M ${bx} ${by} L ${bx + ay2} ${by + 26}`} strokeWidth={2} fill="none" /><ellipse cx={bx + ay2} cy={by + 40} rx={8} ry={18} stroke="none" /></g>; })}
        {Array.from({ length: 6 }, (_, j) => <ellipse key={`d${j}`} cx={d * pj * (0.15 + j * 0.15)} cy={yy - 40 + ay - 8 * R(j, i)} rx={26} ry={9} transform={`rotate(${-20 + 40 * R(j, i + 3)} ${d * pj * (0.15 + j * 0.15)} ${yy - 40})`} stroke="none" />)}
      </g>;
    })}
  </g>);
};

/** kabut tipis di atas air: pita-pita lembut yang hanyut ke samping */
export const KabutAir: React.FC<{ t: number; y: number; tebal?: number; op?: number; c?: string; seed?: number }> = ({ t, y, tebal = 220, op = 0.35, c = '#b8a8a8', seed = 0 }) => {
  const id = uid('ka');
  return (<g opacity={op}>
    <defs><filter id={id} x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation={30} /></filter></defs>
    <g filter={`url(#${id})`}>{Array.from({ length: 7 }, (_, i) => { const x = ((R(i, seed) * (W + 800) + t * (10 + 8 * R(i, seed + 1))) % (W + 800)) - 400; return <ellipse key={i} cx={x} cy={y + (R(i, seed + 2) - 0.5) * tebal} rx={260 + 200 * R(i, seed + 3)} ry={tebal * (0.18 + 0.12 * R(i, seed + 4))} fill={c} />; })}</g>
  </g>);
};

/**
 * Jembatan kayu dilihat dari samping: dek papan dari x0 ke x1 pada ketinggian y, tiang ke dalam air sampai yAir,
 * pegangan dua bilah dengan tali ijuk. lentur = (x, kuat) titik dek yang melentur di bawah langkah.
 */
/** tinggi dek JembatanSamping di titik x (untuk menapakkan kaki tokoh) */
export const dekY = (x: number, x0: number, x1: number, y: number, s = 1) => y + 26 * s * Math.sin(((x - x0) / (x1 - x0)) * Math.PI);
export const JembatanSamping: React.FC<{ t: number; x0: number; x1: number; y: number; yAir: number; s?: number; c?: string; lentur?: [number, number]; seed?: number }> = ({ t, x0, x1, y, yAir, s = 1, c = HITAM, lentur, seed = 0 }) => {
  const sag = (x: number) => 26 * s * Math.sin(((x - x0) / (x1 - x0)) * Math.PI) + (lentur ? lentur[1] * 10 * s * Math.exp(-(((x - lentur[0]) / (180 * s)) ** 2)) : 0);
  const n = Math.round((x1 - x0) / (16 * s)), tiang = Math.round((x1 - x0) / (220 * s));
  const titik = Array.from({ length: n + 1 }, (_, i) => x0 + ((x1 - x0) * i) / n);
  const dek = titik.map((x) => `${x} ${y + sag(x)}`).join(' L ');
  const pg = (dy: number) => titik.map((x) => `${x} ${y + sag(x) * 0.8 - dy * s}`).join(' L ');
  return (<g fill={c} stroke={c}>
    {Array.from({ length: tiang + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / tiang + 6 * (R(i, seed) - 0.5) * s, yy = y + sag(x); return <g key={i}>
      <path d={`M ${x - 7 * s} ${yy - 120 * s} L ${x + 7 * s} ${yy - 120 * s} L ${x + 9 * s + 4 * (R(i, 3) - 0.5) * s} ${yAir + 30 * s} L ${x - 9 * s} ${yAir + 30 * s} Z`} stroke="none" />
      {/* silang penguat di bawah dek */}
      {i < tiang && <path d={`M ${x} ${yy + 10 * s} L ${x + (x1 - x0) / tiang} ${yAir - 10 * s} M ${x} ${yAir - 10 * s} L ${x + (x1 - x0) / tiang} ${y + sag(x + (x1 - x0) / tiang) + 10 * s}`} strokeWidth={5 * s} fill="none" />}
      {/* ikatan tali di tiang */}
      <path d={`M ${x - 10 * s} ${yy - 70 * s} l ${20 * s} ${8 * s} M ${x - 10 * s} ${yy - 62 * s} l ${20 * s} ${8 * s}`} strokeWidth={2.5 * s} />
    </g>; })}
    <path d={`M ${dek}`} strokeWidth={16 * s} fill="none" />
    {/* ujung papan dek yang tak rata */}
    {titik.filter((_, i) => i % 2 === 0).map((x, i) => <rect key={i} x={x - 6 * s} y={y + sag(x) - 2 * s + 3 * (R(i, seed + 5) - 0.5) * s} width={13 * s} height={(14 + 5 * R(i, seed + 6)) * s} stroke="none" />)}
    <path d={`M ${pg(118)}`} strokeWidth={7 * s} fill="none" />
    <path d={`M ${pg(64)}`} strokeWidth={4 * s} fill="none" />
    {/* tali ijuk yang menjuntai di bawah pegangan, bergoyang */}
    {Array.from({ length: tiang }, (_, i) => { const xa = x0 + ((x1 - x0) * (i + 0.5)) / tiang, yy = y + sag(xa) * 0.8 - 112 * s, g = 6 * s * sn(t * 1.4 + i); return <path key={`t${i}`} d={`M ${xa - 60 * s} ${yy} Q ${xa + g} ${yy + 34 * s} ${xa + 60 * s} ${yy}`} strokeWidth={2 * s} fill="none" />; })}
  </g>);
};

/** jembatan dilihat memanjang ke kejauhan (dari belakang tokoh): papan melintang mengecil ke titik hilang, pegangan menyempit */
export const JembatanLorong: React.FC<{ t: number; vx: number; vy: number; yDepan: number; lebar?: number; c?: string; terang?: number; lx?: number }> = ({ t, vx, vy, yDepan, lebar = 1300, c = HITAM, terang = 1, lx = W / 2 }) => {
  const n = 34, persp = (u: number) => 1 / (1 + 7 * u); // u 0 depan .. 1 jauh
  const titikY = (u: number) => mix(vy, yDepan, persp(u)), titikW = (u: number) => lebar * persp(u);
  return (<g>
    {Array.from({ length: n }, (_, i) => {
      const u = i / n, y = titikY(u), w = titikW(u), h = Math.max(2, 26 * persp(u)), ry = 3 * sn(i * 2.3);
      const cahaya = terang * cl(1 - Math.abs(vx - lx) / 900) * persp(u) ** 0.6;
      return <g key={i}>
        <path d={`M ${vx - w / 2} ${y + ry * persp(u)} L ${vx + w / 2} ${y - ry * persp(u)} L ${vx + w / 2} ${y - ry * persp(u) + h} L ${vx - w / 2} ${y + ry * persp(u) + h} Z`} fill={c} />
        <path d={`M ${vx - w / 2} ${y + ry * persp(u)} L ${vx + w / 2} ${y - ry * persp(u)}`} stroke="#ffc888" strokeWidth={1 + 2 * persp(u)} opacity={0.45 * cahaya} />
      </g>;
    })}
    {/* pegangan kiri dan kanan + tiang */}
    {[-1, 1].map((d) => <g key={d} fill={c} stroke={c}>
      <path d={`M ${vx + d * titikW(0) * 0.5} ${titikY(0) - 760} L ${vx + d * titikW(1) * 0.5} ${titikY(1) - 760 * persp(1)}`} strokeWidth={22} fill="none" />
      <path d={`M ${vx + d * titikW(0) * 0.5} ${titikY(0) - 420} L ${vx + d * titikW(1) * 0.5} ${titikY(1) - 420 * persp(1)}`} strokeWidth={12} fill="none" />
      {Array.from({ length: 9 }, (_, i) => { const u = (i / 8) ** 1.6, x = vx + d * titikW(u) * 0.5, y = titikY(u); return <path key={i} d={`M ${x} ${y + 10 * persp(u)} L ${x} ${y - 820 * persp(u)}`} strokeWidth={Math.max(2, 40 * persp(u))} />; })}
      {Array.from({ length: 8 }, (_, i) => { const u = ((i + 0.5) / 8) ** 1.6, x = vx + d * titikW(u) * 0.5, y = titikY(u) - 740 * persp(u); return <path key={`t${i}`} d={`M ${x} ${y} q ${d * -10 * persp(u)} ${60 * persp(u) + 5 * sn(t * 1.3 + i)} ${d * -30 * persp(u)} ${100 * persp(u)}`} strokeWidth={Math.max(1, 5 * persp(u))} fill="none" />; })}
    </g>)}
  </g>);
};

/**
 * Petromaks (lampu tekan): tudung seng, kaca semprong dengan KAOS LAMPU yang berpijar (bukan api), rangka, tangki minyak
 * dengan pompa. (x, y) = titik gantung pegangan; ayun = sudut ayun (derajat); padam 0..1 = pijar meredup.
 * Pijar kaos lampu berdenyut halus (tekanan pompa), bukan berkedip seperti api.
 */
export const Petromaks: React.FC<{ x: number; y: number; s?: number; t: number; ayun?: number; padam?: number; c?: string; pendar?: number; seed?: number }> = ({ x, y, s = 1, t, ayun = 0, padam = 0, c = HITAM, pendar = 1, seed = 0 }) => {
  const id = uid('pm'), nyala = (1 - padam) * (0.94 + 0.04 * sn(t * 7.3 + seed) + 0.02 * sn(t * 19 + seed));
  // pusat kaos lampu dalam ruang lampu: (0, 150)
  const r = (ayun * Math.PI) / 180, kx = x - Math.sin(r) * 150 * s, ky = y + Math.cos(r) * 150 * s;
  return (<g>
    {pendar > 0 && nyala > 0.02 && <Pendar x={kx} y={ky} r={780 * s * pendar} t={t} seed={seed} op={nyala} />}
    <g transform={`translate(${x} ${y}) rotate(${ayun}) scale(${s})`}>
      <defs>
        <radialGradient id={id} cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#fff6d8" /><stop offset="0.75" stopColor="#ffd890" /><stop offset="1" stopColor="#e89a48" /></radialGradient>
        <linearGradient id={id + 'k'} x1="0" x2="1"><stop offset="0" stopColor="#fff0c8" stopOpacity={0.15} /><stop offset="0.2" stopColor="#fff6dc" stopOpacity={0.55} /><stop offset="0.35" stopColor="#fff0c8" stopOpacity={0.12} /><stop offset="1" stopColor="#ffe0a0" stopOpacity={0.22} /></linearGradient>
      </defs>
      {/* pegangan melengkung */}
      <path d="M -44 70 C -50 10 -30 -4 0 -4 C 30 -4 50 10 44 70" stroke={c} strokeWidth={7} fill="none" />
      {/* tudung kerucut berlubang angin */}
      <path d="M -62 96 L 62 96 L 26 62 L -26 62 Z" fill={c} />
      <rect x={-14} y={50} width={28} height={14} fill={c} />
      {[-30, -10, 10, 30].map((v) => <circle key={v} cx={v} cy={86} r={3.2} fill="#ffcf8a" opacity={0.7 * nyala} />)}
      {/* kaca semprong */}
      <path d="M -40 100 C -46 140 -46 180 -40 214 L 40 214 C 46 180 46 140 40 100 Z" fill={`url(#${id}k)`} opacity={0.35 + 0.65 * nyala} />
      <path d="M -40 100 C -46 140 -46 180 -40 214" stroke="#ffe8c0" strokeOpacity={0.55 * nyala + 0.15} strokeWidth={3} fill="none" />
      <path d="M 40 100 C 46 140 46 180 40 214" stroke="#ffe8c0" strokeOpacity={0.3 * nyala + 0.1} strokeWidth={2} fill="none" />
      {/* kaos lampu: kantong anyaman berpijar, sedikit tak beraturan, dengan serat */}
      <path d="M -20 124 C -30 140 -30 168 -16 182 C -6 190 6 190 16 182 C 30 168 30 140 20 124 C 12 116 -12 116 -20 124 Z" fill={nyala > 0.05 ? `url(#${id})` : '#3a2a1e'} opacity={0.25 + 0.75 * nyala} />
      {nyala > 0.05 && Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-16 + i * 8} 122 Q ${-20 + i * 10} 156 ${-12 + i * 6} 184`} stroke="#e8b070" strokeWidth={1} opacity={0.5} fill="none" />)}
      {/* batang rangka */}
      {[-48, 48].map((v) => <path key={v} d={`M ${v} 96 L ${v * 1.08} 226`} stroke={c} strokeWidth={6} />)}
      {/* tangki minyak + pompa + kaki */}
      <path d="M -50 226 L 50 226 C 76 236 84 268 70 296 C 52 316 -52 316 -70 296 C -84 268 -76 236 -50 226 Z" fill={c} />
      <path d="M -46 236 C -60 250 -64 270 -56 288" stroke="#ffc888" strokeWidth={3} opacity={0.45 * nyala} fill="none" />
      <rect x={60} y={246} width={34} height={10} fill={c} /><circle cx={98} cy={251} r={9} fill={c} />
      <path d="M -60 306 L -72 330 M 60 306 L 72 330 M 0 314 L 0 332" stroke={c} strokeWidth={7} />
      <circle cx={-30} cy={268} r={10} fill="none" stroke="#e0a868" strokeWidth={2} opacity={0.5 * nyala} />
    </g>
    {nyala > 0.05 && <Pendar x={kx} y={ky} r={110 * s} c="#fff6dc" t={t} seed={seed + 2} op={0.95 * nyala} />}
  </g>);
};

/** kunang-kunang di tepi kali */
export const Kunang: React.FC<{ t: number; x0: number; x1: number; y0: number; y1: number; n?: number; seed?: number }> = ({ t, x0, x1, y0, y1, n = 10, seed = 0 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = mix(x0, x1, R(i, seed)) + 40 * sn(t * 0.5 + i * 2), y = mix(y0, y1, R(i, seed + 1)) + 26 * sn(t * 0.7 + i), on = cl(0.5 + 0.8 * sn(t * (1.3 + R(i, 4)) + i * 3)); return <g key={i} opacity={on}><circle cx={x} cy={y} r={10} fill="#d8f080" opacity={0.18} /><circle cx={x} cy={y} r={3} fill="#f0ffb0" /></g>; })}</g>
);
