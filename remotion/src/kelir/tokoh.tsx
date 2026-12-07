import React from 'react';

// Tokoh bergaya referensi: proporsi ~7.5 kepala, anggota badan meruncing, kemeja terang + celana gelap, tanpa garis cahaya tepi.
// Satuan lokal: kaki di y=0, tinggi ±1000, menghadap +x. s=0.42 -> sekitar 420px.
const INK = '#120a06';
const rad = (d: number) => (d * Math.PI) / 180;
type P = [number, number];

// segmen meruncing antara dua lingkaran (a,ra) dan (b,rb)
const Limb: React.FC<{ a: P; b: P; ra: number; rb: number; fill: string }> = ({ a, b, ra, rb, fill }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const d = `M ${a[0] + nx * ra} ${a[1] + ny * ra} L ${b[0] + nx * rb} ${b[1] + ny * rb} L ${b[0] - nx * rb} ${b[1] - ny * rb} L ${a[0] - nx * ra} ${a[1] - ny * ra} Z`;
  return <g fill={fill}><path d={d} /><circle cx={a[0]} cy={a[1]} r={ra} /><circle cx={b[0]} cy={b[1]} r={rb} /></g>;
};

const HEAD = 'M -42 -938 C -40 -968 -8 -984 22 -980 C 50 -976 60 -954 60 -934 C 60 -924 64 -918 68 -910 L 72 -902 C 68 -898 60 -898 60 -894 C 64 -890 64 -886 60 -884 C 62 -880 60 -876 56 -874 C 58 -864 52 -852 38 -844 L 8 -838 C -20 -838 -38 -862 -42 -892 Z';
const HAIR = 'M -46 -900 C -54 -952 -30 -990 16 -988 C 48 -986 64 -964 62 -940 C 42 -958 12 -952 -10 -936 C -22 -924 -28 -910 -32 -896 Z';

// kepala wanita: profil lebih halus (hidung kecil, bibir penuh, dagu lembut)
const HEAD_F = 'M -40 -934 C -38 -966 -8 -982 20 -978 C 46 -974 56 -954 56 -934 C 56 -924 59 -919 62 -912 L 64 -906 C 61 -903 56 -903 56 -899 C 59 -896 59 -892 56 -890 C 58 -887 57 -883 53 -881 C 54 -870 48 -856 36 -848 L 8 -842 C -20 -842 -36 -864 -40 -892 Z';
const SANGGUL = 'M -44 -904 C -54 -956 -30 -992 14 -990 C 44 -988 60 -968 58 -946 C 38 -960 10 -954 -10 -938 C -22 -926 -28 -912 -32 -898 Z';
const HIJAB = 'M -58 -870 C -72 -950 -38 -1004 18 -1002 C 50 -1000 66 -980 58 -952 L 44 -930 L 40 -902 L 42 -880 C 44 -864 44 -852 36 -846 C 50 -828 62 -806 70 -786 C 40 -770 -20 -772 -52 -788 C -50 -822 -56 -846 -58 -870 Z';

export type TokohP = { x: number; y: number; s?: number; dir?: 1 | -1; t?: number; walk?: number; arm?: [number, number]; shirt?: string; lean?: number; look?: number; sit?: boolean; w?: boolean; hijab?: boolean };

export const Tokoh: React.FC<TokohP> = ({ x, y, s = 0.42, dir = 1, t = 0, walk = 0, arm = [4, 10], shirt = '#e8e1cd', lean = 0, look = 0, sit = false, w = false, hijab = false }) => {
  const ph = t * walk * Math.PI * 2, sw = walk ? Math.sin(ph) : 0, sw2 = walk ? Math.sin(ph + Math.PI) : 0;
  const br = Math.sin(t * 1.2) * 0.5 + 0.5, bob = walk ? -Math.abs(Math.sin(ph)) * 5 : 0;
  const hip: P = [0, -560], sh: P = [4, -790 - br * 2];
  const T1 = 300, T2 = 270, A1 = 215, A2 = 205;
  const leg = (a: number, kf: number): [P, P] => { const k: P = [hip[0] + T1 * Math.sin(rad(a)), hip[1] + T1 * Math.cos(rad(a))]; const an: P = [k[0] + T2 * Math.sin(rad(a - kf)), k[1] + T2 * Math.cos(rad(a - kf))]; return [k, an]; };
  const aF = walk ? sw * 18 : 3, aB = walk ? sw2 * 18 : -3, kF = walk ? Math.max(0, -sw) * 34 + 4 : 4, kB = walk ? Math.max(0, -sw2) * 34 + 4 : 4;
  const [kf1, af1] = leg(aF, kF), [kf2, af2] = leg(aB, kB);
  const arm_ = (a: number, b: number): [P, P] => { const e: P = [sh[0] + A1 * Math.sin(rad(a)), sh[1] + A1 * Math.cos(rad(a))]; const h: P = [e[0] + A2 * Math.sin(rad(a + b)), e[1] + A2 * Math.cos(rad(a + b))]; return [e, h]; };
  const a1 = arm[0] + (walk ? -sw * 12 : Math.sin(t * 0.9) * 1.2), a2 = arm[1] + (walk ? Math.max(0, sw) * 14 : 0), a3 = (walk ? sw * 12 : -4), a4 = (walk ? Math.max(0, -sw) * 14 : 6);
  const [e1, h1] = arm_(a1, a2), [e2, h2] = arm_(a3, a4);
  const shoe = (an: P) => <path d={`M ${an[0] - 26} ${an[1] - 10} L ${an[0] + 22} ${an[1] - 10} C ${an[0] + 52} ${an[1] - 4} ${an[0] + 62} ${an[1] + 20} ${an[0] + 54} ${an[1] + 34} L ${an[0] - 28} ${an[1] + 34} Z`} fill={INK} />;
  const hand = (h: P, a: number) => <g transform={`translate(${h[0]} ${h[1]}) rotate(${-a})`} fill={INK}><path d="M -16 -6 C -20 20 -14 50 -4 60 C 8 66 18 56 18 40 C 22 26 20 8 16 -6 Z" /><path d="M 10 12 C 26 22 34 38 30 48 C 24 50 14 38 8 28 Z" /></g>;
  const sleeve = w ? '#2a1810' : shirt;
  return (<g transform={`translate(${x} ${y + bob * s}) scale(${dir * s} ${s})`}>
    <defs><linearGradient id="tsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={shirt} /><stop offset="0.55" stopColor={shirt} /><stop offset="1" stopColor="#3a3126" /></linearGradient></defs>
    <g transform={`rotate(${lean} 0 -560)`}>
      {/* lengan & kaki belakang (lebih gelap) */}
      <g opacity={0.92}><Limb a={sh} b={e2} ra={30} rb={25} fill="#a9a290" /><Limb a={e2} b={h2} ra={25} rb={20} fill="#a9a290" />{hand(h2, a3 + a4)}</g>
      {w ? shoe([sw2 * 18, -34]) : <g><Limb a={hip} b={kf2} ra={46} rb={34} fill={INK} /><Limb a={kf2} b={af2} ra={34} rb={22} fill={INK} />{shoe(af2)}</g>}
      {/* batang tubuh */}
      <path d="M -44 -562 L 52 -562 C 56 -640 62 -720 62 -772 C 58 -808 16 -824 -14 -814 C -46 -802 -60 -770 -54 -700 C -52 -650 -48 -600 -44 -562 Z" fill={w ? '#2a1810' : 'url(#tsh)'} />
      <path d="M -6 -812 C 6 -790 18 -766 20 -740" fill="none" stroke="#6d6454" strokeWidth={3} opacity={0.8} />
      <path d="M 30 -700 C 36 -660 36 -620 30 -580" fill="none" stroke="#6d6454" strokeWidth={2} opacity={0.35} />
      {/* kaki depan */}
      {w ? <g>{shoe([sw * 18, -34])}<path d={`M -52 -590 L 56 -590 C 64 -400 84 -200 ${90 + sw * 6} -26 L ${-70 + sw * 6} -26 C -66 -200 -58 -400 -52 -590 Z`} fill={INK} /></g> : <g><Limb a={hip} b={kf1} ra={48} rb={36} fill={INK} /><Limb a={kf1} b={af1} ra={36} rb={23} fill={INK} />{shoe(af1)}</g>}
      {/* lengan depan */}
      <Limb a={sh} b={e1} ra={32} rb={26} fill={sleeve} /><Limb a={e1} b={h1} ra={26} rb={20} fill={sleeve} />{hand(h1, a1 + a2)}
      {/* leher & kepala */}
      <path d="M -18 -850 L 30 -850 L 36 -796 L -22 -796 Z" fill={INK} />
      <g transform={`rotate(${look * 6 + Math.sin(t * 0.5) * 1.4} 0 -840)`}>{w ? (hijab ? <g><path d={HEAD_F} fill={INK} /><path d={HIJAB} fill={INK} /></g> : <g><path d={HEAD_F} fill={INK} /><path d={SANGGUL} fill={INK} /><circle cx={-48} cy={-930} r={34} fill={INK} /></g>) : <g><path d={HEAD} fill={INK} /><path d={HAIR} fill={INK} /></g>}</g>
    </g>
  </g>);
};
