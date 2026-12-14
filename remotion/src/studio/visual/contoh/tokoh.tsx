import React from 'react';
import { sn, mix, rad, angin as ang, cl } from '../alat';
import { Lengan, Pose, GESTUR, sudutPose } from '../gestur';

// Tokoh baru untuk contoh visual: Mbah Wiji (nenek bungkuk bersanggul, kebaya, jarik, selendang berumbai) dan Gilang (cucu,
// 17 tahun, rambut acak, kemeja lengan pendek, celana). Rangka baru dengan lengan tiga ruas dan tangan berjari dari gestur.tsx.
// Satuan: tinggi orang dewasa 1000 pada s = 1, (x, y) = titik di antara kaki, menghadap kanan, dir = -1 menghadap kiri.
export type JenisContoh = 'nenek' | 'gilang';
export type PemeranP = {
  x: number; y: number; s?: number; t: number; dir?: 1 | -1; jenis: JenisContoh; pose?: Pose;
  /** 0 berdiri, 1 duduk di dingklik rendah */
  duduk?: number;
  /** 0 profil, 1 menghadap kamera (kepala saja) */
  noleh?: number;
  /** 0..1 rambut terurai lepas (wujud asli mulai tampak) */
  urai?: number;
  angin?: number; c?: string; seed?: number;
  /** pengali tebal tokoh untuk tokoh di lapis jauh */
  bawaA?: React.ReactNode;
};
type Pt = [number, number];

/** kurva tertutup halus melalui titik (Catmull-Rom ke Bezier) */
export const halus = (pts: Pt[], tutup = true) => {
  const n = pts.length, g = (i: number) => pts[tutup ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < (tutup ? n : n - 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    d += ` C ${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  return d + (tutup ? ' Z' : '');
};

// kepala: profil (menghadap kanan) dan depan, jumlah titik sama supaya bisa dibaurkan (noleh). Satuan: tinggi kepala = 1.
const PROFIL: Record<JenisContoh, Pt[]> = {
  nenek: [[0, -0.55], [0.2, -0.52], [0.33, -0.36], [0.38, -0.15], [0.37, -0.07], [0.5, 0.1], [0.38, 0.15], [0.39, 0.21], [0.35, 0.25], [0.37, 0.3], [0.33, 0.4], [0.22, 0.46], [0.04, 0.36], [-0.1, 0.22], [-0.3, 0.12], [-0.4, -0.1], [-0.33, -0.4], [-0.15, -0.54]],
  gilang: [[0, -0.55], [0.21, -0.52], [0.35, -0.36], [0.41, -0.14], [0.4, -0.06], [0.52, 0.1], [0.41, 0.15], [0.43, 0.21], [0.39, 0.25], [0.42, 0.3], [0.38, 0.41], [0.27, 0.47], [0.05, 0.38], [-0.08, 0.22], [-0.3, 0.12], [-0.4, -0.1], [-0.33, -0.4], [-0.15, -0.54]],
};
const DEPAN: Pt[] = [[0, -0.56], [0.2, -0.52], [0.31, -0.36], [0.33, -0.16], [0.34, -0.05], [0.33, 0.06], [0.31, 0.14], [0.27, 0.22], [0.22, 0.3], [0.16, 0.37], [0.09, 0.43], [0.0, 0.47], [-0.09, 0.43], [-0.16, 0.37], [-0.27, 0.22], [-0.33, 0.06], [-0.32, -0.36], [-0.2, -0.52]];

const BADAN: Record<JenisContoh, { kepala: number; leher: number; badan: number; paha: number; betis: number; atas: number; bawah: number; tangan: number; lebar: number; kurus: number; bungkuk: number }> = {
  nenek: { kepala: 146, leher: 30, badan: 320, paha: 250, betis: 240, atas: 180, bawah: 165, tangan: 88, lebar: 36, kurus: 0.82, bungkuk: 16 },
  gilang: { kepala: 156, leher: 56, badan: 340, paha: 262, betis: 252, atas: 196, bawah: 180, tangan: 96, lebar: 46, kurus: 1, bungkuk: 0 },
};

export const Pemeran: React.FC<PemeranP> = ({ x, y, s = 1, t, dir = 1, jenis, pose = GESTUR.diam, duduk = 0, noleh = 0, urai = 0, angin = 0.4, c = '#0d0604', seed = 0, bawaA }) => {
  const B = BADAN[jenis], a = ang(t, seed) * angin, cond = B.bungkuk + pose.condong;
  // pinggul
  const hipY = mix(-(B.paha + B.betis), -250, duduk), hip: Pt = [mix(0, -60, duduk), hipY];
  const rotP = (p: Pt, deg: number, o: Pt): Pt => { const r = rad(deg), dx = p[0] - o[0], dy = p[1] - o[1]; return [o[0] + dx * Math.cos(r) - dy * Math.sin(r), o[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };
  // titik badan dalam bingkai pinggul, lalu diputar condong (positif = membungkuk ke depan)
  const tb = (p: Pt): Pt => rotP([hip[0] + p[0], hip[1] + p[1]], cond, hip);
  const bahu = tb([8, -B.badan * 0.96]), leherA = tb([14, -B.badan * 1.0]);
  const kpRot = cond * 0.4 + pose.angguk - (jenis === 'nenek' ? 4 : 0), kpX = leherA[0] + B.leher * Math.sin(rad(cond * 0.7)) + 6, kpY = leherA[1] - B.leher * Math.cos(rad(cond * 0.7)) - B.kepala * 0.32;
  const kp = PROFIL[jenis].map((p, i) => { const q = DEPAN[i], u = cl(noleh); return [mix(p[0], q[0], u) * B.kepala, mix(p[1], q[1], u) * B.kepala] as Pt; });
  const nenek = jenis === 'nenek';
  // badan (profil)
  const torso: Pt[] = nenek
    ? [[-64, 0], [56, 0], [66, -110], [74, -200], [58, -270], [30, -312], [-6, -322], [-50, -300], [-84, -230], [-82, -150], [-64, -70]]
    : [[-62, 0], [58, 0], [62, -120], [74, -230], [62, -300], [30, -335], [-14, -338], [-58, -310], [-66, -220], [-60, -110]];
  const torsoD = halus(torso.map((p) => tb([p[0], p[1] * (B.badan / 320) * (nenek ? 1 : 340 / 340)])));
  // kaki / jarik
  const goyang = 14 * a;
  let kaki: React.ReactNode;
  if (duduk > 0.5) {
    const lut: Pt = [hip[0] + 210, hipY - 20], tel: Pt = [lut[0] + 30, 0];
    kaki = nenek
      ? <path d={halus([[hip[0] - 70, hipY + 30], [hip[0] - 40, hipY - 40], [lut[0] - 30, lut[1] - 40], [lut[0] + 40, lut[1] - 18], [lut[0] + 46, lut[1] + 60], [tel[0] + 50 + goyang, -24], [tel[0] + 60 + goyang, 2], [tel[0] - 90, 4], [tel[0] - 70, -90], [hip[0] + 60, hipY + 60]])} fill={c} />
      : <g><path d={`M ${hip[0]} ${hipY - 30} L ${lut[0]} ${lut[1] - 30} L ${tel[0] + 20} ${-20} L ${tel[0] - 30} ${0} L ${lut[0] - 50} ${lut[1] + 30} L ${hip[0] - 20} ${hipY + 40} Z`} fill={c} /></g>;
  } else if (nenek) {
    const pj = -hipY;
    kaki = <g>
      <path d={halus([[-66, hipY + 10], [58, hipY + 6], [72, hipY + pj * 0.5], [82 + goyang * 0.6, -40], [96 + goyang, -6], [30, 4], [-50, 4], [-78 + goyang * 0.8, -8], [-74 + goyang * 0.4, -60], [-70, hipY + pj * 0.5]])} fill={c} />
      {/* wiru jarik: lipatan bergelombang di depan */}
      <path d={`M 70 ${hipY + pj * 0.55} q ${12 + goyang * 0.3} ${pj * 0.2} ${18 + goyang * 0.6} ${pj * 0.42} l 10 -8 l 8 10 l 10 -8`} stroke={c} strokeWidth={10} fill="none" />
      <path d="M 40 -6 C 70 -22 112 -16 120 -2 L 40 4 Z" fill={c} />
    </g>;
  } else {
    const kk = (dx: number, sd: number) => { const kn: Pt = [hip[0] + dx + B.paha * Math.sin(rad(sd)), hipY + B.paha * Math.cos(rad(sd))], an: Pt = [dx * 1.4, -14]; return <g><path d={`M ${hip[0] + dx - 34} ${hipY} L ${hip[0] + dx + 36} ${hipY} L ${kn[0] + 28} ${kn[1]} L ${an[0] + 20} ${an[1]} L ${an[0] - 22} ${an[1]} L ${kn[0] - 30} ${kn[1]} Z`} fill={c} /><path d={`M ${an[0] - 28} ${an[1] - 6} C ${an[0] + 10} ${-34} ${an[0] + 70} ${-20} ${an[0] + 76} ${2} L ${an[0] - 28} ${4} Z`} fill={c} /></g>; };
    kaki = <g>{kk(-18, -4)}{kk(20, 6)}</g>;
  }
  // rambut
  const rambut = (() => {
    const h = B.kepala, w = a * 10;
    if (nenek) {
      const helai = Array.from({ length: 7 + Math.round(urai * 14) }, (_, i) => {
        const x0 = (-0.38 + (i % 7) * 0.04) * h, y0 = (-0.3 + (i % 5) * 0.06) * h, pj = (0.4 + 0.25 * ((i * 37) % 10) / 10 + urai * (1.2 + (i % 3) * 0.4)) * h;
        const sw = (w + 8 * sn(t * 1.1 + i)) * (0.6 + urai);
        return <path key={i} d={`M ${x0} ${y0} C ${x0 - 0.15 * h + sw * 0.3} ${y0 + pj * 0.35} ${x0 - 0.1 * h + sw * 0.8} ${y0 + pj * 0.7} ${x0 - 0.05 * h + sw * 1.3} ${y0 + pj}`} stroke={c} strokeWidth={2.2 + (i % 3)} fill="none" strokeLinecap="round" />;
      });
      return <g>
        {urai < 0.9 && <g opacity={1 - urai}><circle cx={-0.4 * h} cy={-0.22 * h} r={0.19 * h} fill={c} /><path d={`M ${-0.62 * h} ${-0.42 * h} L ${-0.16 * h} ${-0.02 * h}`} stroke={c} strokeWidth={5} /><circle cx={-0.64 * h} cy={-0.44 * h} r={5} fill={c} /></g>}
        {urai > 0 && <path d={halus([[-0.1 * h, -0.56 * h], [-0.45 * h, -0.4 * h], [-0.55 * h + w, 0.2 * h], [-0.62 * h + w * 2, (0.6 + urai * 1.6) * h], [-0.3 * h + w * 2, (0.5 + urai * 1.4) * h], [-0.2 * h, 0.1 * h]])} fill={c} opacity={urai} />}
        {helai}
        {/* helai tipis lepas di dahi */}
        <path d={`M ${0.18 * h} ${-0.5 * h} C ${0.34 * h} ${-0.4 * h} ${0.36 * h + w} ${-0.2 * h} ${0.32 * h + w * 1.5} ${-0.05 * h}`} stroke={c} strokeWidth={2} fill="none" />
      </g>;
    }
    // Gilang: jambul acak
    return <g>{Array.from({ length: 9 }, (_, i) => { const x0 = (-0.34 + i * 0.075) * h, y0 = -0.5 * h + Math.abs(i - 4) * 0.02 * h, l = (0.1 + 0.05 * ((i * 7) % 3)) * h; return <path key={i} d={`M ${x0 - 12} ${y0 + 14} Q ${x0 + w * 0.5} ${y0 - l} ${x0 + 14 + w + 0.1 * h} ${y0 - l * 0.6} L ${x0 + 14} ${y0 + 16} Z`} fill={c} />; })}
      <path d={halus([[-0.36 * h, -0.42 * h], [0.1 * h, -0.6 * h], [0.36 * h, -0.42 * h], [0.2 * h, -0.38 * h], [-0.2 * h, -0.36 * h]])} fill={c} /></g>;
  })();
  // selendang nenek: tersampir di bahu, ujung berumbai bergoyang
  const selendang = nenek ? (() => { const p0 = tb([30, -300]), p1 = tb([-60, -290]); const e = 22 * a + 6 * sn(t * 1.4 + seed); return <g>
    <path d={`M ${p0[0]} ${p0[1]} C ${p0[0] - 20} ${p0[1] + 60} ${p1[0] - 40 + e} ${p1[1] + 140} ${p1[0] - 60 + e * 1.4} ${p1[1] + 260} L ${p1[0] - 20 + e * 1.4} ${p1[1] + 270} C ${p1[0] + 10 + e} ${p1[1] + 150} ${p1[0] + 30} ${p1[1] + 40} ${p0[0] + 26} ${p0[1] - 4} Z`} fill={c} />
    {Array.from({ length: 6 }, (_, i) => { const bx = p1[0] - 58 + i * 7 + e * 1.4, by = p1[1] + 262 + i * 1.6; return <path key={i} d={`M ${bx} ${by} q ${4 + e * 0.2} 20 ${2 + e * 0.4 + 3 * sn(t * 3 + i)} 34`} stroke={c} strokeWidth={2.4} fill="none" />; })}
  </g>; })() : null;
  const sp = sudutPose(pose), poseA = sp.A, poseB = sp.B;
  const bA = tb([22, -B.badan * 0.9]), bB = tb([-8, -B.badan * 0.93]);
  const lgn = (lg: typeof poseA, p: Pt, sd: number, bawa?: React.ReactNode) => <Lengan x={p[0]} y={p[1]} lg={{ ...lg, b: lg.b + cond * 0.5 }} atas={B.atas} bawah={B.bawah} ptangan={B.tangan} lebar={B.lebar} c={c} t={t} seed={seed + sd} lengan={nenek ? 'panjang' : 'pendek'} kurus={B.kurus} bawa={bawa} />;
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    {lgn(poseB, bB, 3)}
    {kaki}
    <path d={torsoD} fill={c} />
    {/* leher */}
    <path d={`M ${leherA[0] - 34} ${leherA[1] + 24} L ${kpX - 0.2 * B.kepala} ${kpY + 0.22 * B.kepala} L ${kpX + 0.14 * B.kepala} ${kpY + 0.36 * B.kepala} L ${leherA[0] + 30} ${leherA[1] + 26} Z`} fill={c} />
    <g transform={`translate(${kpX} ${kpY}) rotate(${kpRot + pose.miring * 0.3})`}>
      {rambut}
      <path d={halus(kp)} fill={c} />
    </g>
    {selendang}
    {lgn(poseA, bA, 1, bawaA)}
  </g>);
};
