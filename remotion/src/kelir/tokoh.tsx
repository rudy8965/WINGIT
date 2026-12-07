import React, { useId } from 'react';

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

export type TokohP = { x: number; y: number; s?: number; dir?: 1 | -1; t?: number; walk?: number; arm?: [number, number]; shirt?: string; lean?: number; look?: number; sit?: boolean; w?: boolean; hijab?: boolean; hat?: 'peci' | 'caping' | 'kopiah' | 'sorban' | 'none'; fat?: number; tall?: number; bald?: boolean; sarung?: boolean; hold?: 'tongkat' | 'cangkul' | 'palu' | 'none'; aksi?: 'palu' | 'tunjuk' | 'takut' | 'menoleh' | 'none'; ap?: number; fear?: number; turn?: number; senter?: boolean; lampu?: boolean; utama?: boolean; rambut?: "pendek" | "panjang" | "keriting" | "uban" | "kuncir" | "poni"; umur?: number; rim?: boolean; extra?: React.ReactNode };

export const Tokoh: React.FC<TokohP> = ({ x, y, s = 0.42, dir = 1, t = 0, walk = 0, arm = [4, 10], shirt: shirtIn, lean = 0, look = 0, sit = false, w = false, hijab = false, hat = 'none', fat = 1, tall = 1, bald = false, sarung = false, hold = 'none', aksi = 'none', ap = 0, fear = 0, turn = 0, senter = false, lampu = false, utama = false, rambut = 'pendek', umur = 30, rim = true, extra }) => {
  const rid = 'trim' + useId().replace(/:/g, ''); const rr = Math.max(1, 1.5 / s);
  const shirt = shirtIn ?? '#120a06', shirtEnd = shirt, backArm = shirt;
  const sk = w || sarung;
  const swg = 0.5 + 0.5 * Math.sin(ap * Math.PI * 2 - Math.PI / 2);
  const sitY = sit ? 236 : 0;
  const ph = t * walk * Math.PI * 2, sw = walk ? Math.sin(ph) : 0, sw2 = walk ? Math.sin(ph + Math.PI) : 0;
  const br = Math.sin(t * 1.2) * 0.5 + 0.5, bob = walk ? -Math.abs(Math.sin(ph)) * 5 : 0;
  const hip: P = [0, -560], sh: P = [4, -790 - br * 2];
  const T1 = 300, T2 = 270, A1 = 215, A2 = 205;
  const leg = (a: number, kf: number): [P, P] => { const k: P = [hip[0] + T1 * Math.sin(rad(a)), hip[1] + T1 * Math.cos(rad(a))]; const an: P = [k[0] + T2 * Math.sin(rad(a - kf)), k[1] + T2 * Math.cos(rad(a - kf))]; return [k, an]; };
  const ws = Math.sin(t * 0.45), aF = sit ? 88 : walk ? sw * 18 : 3 + ws * 1.6, aB = sit ? 80 : walk ? sw2 * 18 : -3 - ws * 1.6, kF = sit ? 88 : walk ? Math.max(0, -sw) * 34 + 4 : 4, kB = sit ? 80 : walk ? Math.max(0, -sw2) * 34 + 4 : 4;
  const [kf1, af1] = leg(aF, kF), [kf2, af2] = leg(aB, kB);
  const arm_ = (a: number, b: number): [P, P] => { const e: P = [sh[0] + A1 * Math.sin(rad(a)), sh[1] + A1 * Math.cos(rad(a))]; const h: P = [e[0] + A2 * Math.sin(rad(a + b)), e[1] + A2 * Math.cos(rad(a + b))]; return [e, h]; };
  const a1 = arm[0] + (walk ? -sw * 14 : Math.sin(t * 0.9) * 2.2), a2 = arm[1] + (walk ? 6 + 10 * (0.5 + 0.5 * sw) : Math.sin(t * 0.9 - 1) * 3), a3 = walk ? sw * 14 : -4 + Math.sin(t * 0.8 + 1) * 1.8, a4 = walk ? 6 + 10 * (0.5 - 0.5 * sw) : 6 + Math.sin(t * 0.8) * 2;
  const B1 = aksi === 'palu' ? 165 - 120 * swg : aksi === 'tunjuk' ? 86 : aksi === 'takut' ? 62 + Math.sin(t * 9) * 3 : a1;
  const B2 = aksi === 'palu' ? 10 + 30 * swg : aksi === 'tunjuk' ? 2 : aksi === 'takut' ? 52 : a2;
  const B3 = aksi === 'takut' ? 48 + Math.sin(t * 8 + 1) * 3 : a3, B4 = aksi === 'takut' ? 60 : a4;
  const [e1, h1] = arm_(B1, B2), [e2, h2] = arm_(B3, B4);
  const shoe = (an: P) => <path d={`M ${an[0] - 26} ${an[1] - 10} L ${an[0] + 22} ${an[1] - 10} C ${an[0] + 52} ${an[1] - 4} ${an[0] + 62} ${an[1] + 20} ${an[0] + 54} ${an[1] + 34} L ${an[0] - 28} ${an[1] + 34} Z`} fill={INK} />;
  const hand = (h: P, a: number) => <g transform={`translate(${h[0]} ${h[1]}) rotate(${-a})`} fill={INK}><path d="M -16 -6 C -20 20 -14 50 -4 60 C 8 66 18 56 18 40 C 22 26 20 8 16 -6 Z" /><path d="M 10 12 C 26 22 34 38 30 48 C 24 50 14 38 8 28 Z" /><g fill="none" stroke="#6b4a2c" strokeWidth={1.6} opacity={0.75}><path d="M -8 44 L -7 62" /><path d="M 2 48 L 3 66" /><path d="M 11 46 L 13 62" /><path d="M -14 12 C -12 20 -10 24 -6 28" /></g></g>;
  const sleeve = w ? '#2a1810' : shirt;
  return (<g transform={`translate(${x} ${y + (bob + sitY) * s}) scale(${dir * s * fat} ${s * tall})`}>
    <defs><filter id={rid} x="-15%" y="-8%" width="130%" height="116%"><feMorphology in="SourceAlpha" operator="dilate" radius={rr} result="d" /><feGaussianBlur in="d" stdDeviation={rr * 0.7} result="b" /><feFlood floodColor="#e8e4d0" floodOpacity="0.5" /><feComposite in2="b" operator="in" result="rim" /><feMerge><feMergeNode in="rim" /><feMergeNode in="SourceGraphic" /></feMerge></filter><linearGradient id="tsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={shirt} /><stop offset="0.55" stopColor={shirt} /><stop offset="1" stopColor={shirtEnd} /></linearGradient></defs>
    <g filter={rim ? `url(#${rid})` : undefined} transform={`rotate(${lean + (walk ? sw * 1.3 : ws * 0.7) - fear * 5 + (aksi === 'takut' ? -7 : 0) + (aksi === 'palu' ? 4 * swg : 0)} 0 -560)`}>
      {/* lengan & kaki belakang (lebih gelap) */}
      <g opacity={0.92}><Limb a={sh} b={e2} ra={30} rb={25} fill={w ? "#a9a290" : backArm} /><Limb a={e2} b={h2} ra={25} rb={20} fill={w ? "#a9a290" : backArm} />{hand(h2, B3 + B4)}</g>
      {sk ? shoe([sw2 * 18, -34]) : <g><Limb a={hip} b={kf2} ra={46} rb={34} fill={INK} /><Limb a={kf2} b={af2} ra={34} rb={22} fill={INK} />{shoe(af2)}</g>}
      {/* batang tubuh */}
      <path d="M -44 -562 L 52 -562 C 56 -640 62 -720 62 -772 C 58 -808 16 -824 -14 -814 C -46 -802 -60 -770 -54 -700 C -52 -650 -48 -600 -44 -562 Z" fill={w ? '#2a1810' : 'url(#tsh)'} />
      <path d="M -6 -812 C 6 -790 18 -766 20 -740" fill="none" stroke={"#2a1d12"} strokeWidth={3} opacity={0.9} />
      <path d="M 30 -700 C 36 -660 36 -620 30 -580" fill="none" stroke={"#2a1d12"} strokeWidth={2} opacity={0.4} />
      {!w && <g fill="none" stroke="#6b4a2c" strokeLinecap="round" opacity={0.8}>
        <path d="M -20 -816 C -8 -800 4 -792 14 -800 C 24 -812 34 -814 44 -808" strokeWidth={3} />
        <path d="M 6 -800 L 10 -566" strokeWidth={2} opacity={0.6} />
        {[-760, -700, -640].map((yy) => <circle key={yy} cx={8} cy={yy} r={2.6} fill="#6b4a2c" stroke="none" />)}
        <path d="M 24 -690 L 46 -690 L 46 -640 L 24 -640" strokeWidth={2} opacity={0.7} />
        <path d="M -40 -600 C -10 -592 24 -590 50 -598" strokeWidth={2.5} opacity={0.6} />
        <path d="M -30 -740 C -20 -720 -22 -690 -34 -660" strokeWidth={1.8} opacity={0.45} />
        <path d="M 30 -780 C 40 -750 44 -730 40 -700" strokeWidth={1.8} opacity={0.4} />
      </g>}
      {/* kaki depan */}
      {sk && sit ? <g>{shoe([300, -34])}<path d="M -52 -590 L 56 -590 L 300 -572 L 322 -290 L 280 -40 L 190 -40 L 198 -300 L 60 -362 L -50 -362 Z" fill={sarung && !w ? '#2c2418' : INK} /></g> : sk ? <g>{shoe([sw * 18, -34])}<path d={`M -52 -590 L 56 -590 C 64 -400 84 -200 ${90 + sw * 6} -26 L ${-70 + sw * 6} -26 C -66 -200 -58 -400 -52 -590 Z`} fill={sarung && !w ? '#2c2418' : INK} /></g> : <g><Limb a={hip} b={kf1} ra={48} rb={36} fill={INK} /><Limb a={kf1} b={af1} ra={36} rb={23} fill={INK} />{shoe(af1)}</g>}
      {/* lengan depan */}
      <Limb a={sh} b={e1} ra={32} rb={26} fill={sleeve} /><Limb a={e1} b={h1} ra={26} rb={20} fill={sleeve} />{hand(h1, B1 + B2)}{senter && <g transform={`translate(${h1[0]} ${h1[1]}) rotate(${-(B1 + B2)})`}><rect x={-10} y={-8} width={20} height={78} rx={6} fill={INK} /></g>}{lampu && <g transform={`translate(${h1[0]} ${h1[1] + 8})`}><circle cx={0} cy={30} r={130} fill="url(#kglow)" opacity={0.6} style={{ mixBlendMode: 'screen' }} /><rect x={-15} y={0} width={30} height={48} rx={6} fill="#ffcf7a" opacity={0.9} /><rect x={-19} y={-4} width={38} height={8} fill={INK} /><rect x={-19} y={46} width={38} height={8} fill={INK} /></g>}{(hold === 'palu' || aksi === 'palu') && <g transform={`translate(${h1[0]} ${h1[1] + 10}) rotate(${-(B1 + B2)})`}><rect x={-9} y={-30} width={18} height={200} rx={4} fill={INK} /><rect x={-44} y={158} width={88} height={50} rx={6} fill="#8a8882" /><rect x={-44} y={158} width={88} height={16} rx={6} fill="#d4d0c4" opacity={0.85} /></g>}{hold === 'tongkat' && <Limb a={[h1[0], h1[1] + 20]} b={[h1[0] + 14, -2]} ra={9} rb={9} fill={INK} />}{hold === 'cangkul' && <g><Limb a={[h1[0] - 70, h1[1] - 150]} b={[h1[0] + 110, h1[1] + 330]} ra={9} rb={9} fill="#2a1a0c" /><path d={`M ${h1[0] + 96} ${h1[1] + 320} L ${h1[0] + 190} ${h1[1] + 352} L ${h1[0] + 124} ${h1[1] + 400} Z`} fill={INK} /></g>}
      {!w && <g fill="none" stroke="#6b4a2c" strokeLinecap="round" opacity={0.75}>
        <path d={`M ${e1[0] - 22} ${e1[1] - 6} Q ${e1[0]} ${e1[1] + 8} ${e1[0] + 22} ${e1[1] - 4}`} strokeWidth={2.2} />
        <path d={`M ${e1[0] - 14} ${e1[1] + 22} Q ${e1[0]} ${e1[1] + 30} ${e1[0] + 16} ${e1[1] + 20}`} strokeWidth={1.6} opacity={0.6} />
        <g transform={`translate(${h1[0]} ${h1[1]}) rotate(${-(B1 + B2)})`}><path d="M -20 -4 L 20 -4" strokeWidth={3} /></g>
      </g>}
      {/* leher & kepala */}
      <path d="M -18 -850 L 30 -850 L 36 -796 L -22 -796 Z" fill={INK} />
      <g transform={`rotate(${(aksi === 'menoleh' ? 10 * Math.sin(ap * Math.PI) : look * 6) + (aksi === 'takut' ? -8 : 0) - fear * 5 + Math.sin(t * 0.5) * 1.4} 0 -840)`}><g opacity={1 - Math.min(1, turn * 2.2)}>{w ? (hijab ? <g><path d={HEAD_F} fill={INK} /><path d={HIJAB} fill={INK} /></g> : <g><path d={HEAD_F} fill={INK} /><path d={SANGGUL} fill={INK} /><circle cx={-48} cy={-930} r={34} fill={INK} /></g>) : <g><path d={HEAD} fill={INK} />{!bald && hat !== 'caping' && <path d={HAIR} fill={INK} />}{!bald && hat !== 'caping' && rambut === 'panjang' && <path d="M -46 -910 C -62 -880 -60 -820 -42 -790 C -30 -800 -22 -830 -26 -870 Z" fill={INK} />}{rambut === 'kuncir' && <g><path d="M -48 -930 C -80 -920 -88 -880 -76 -850 C -68 -870 -58 -890 -44 -900 Z" fill={INK} /></g>}{rambut === 'keriting' && !bald && <g fill={INK}>{[-50,-30,-8,16,40,58].map((cx,k)=><circle key={k} cx={cx} cy={-978 + Math.abs(k-2.5)*8} r={18} />)}</g>}{rambut === 'poni' && !bald && <path d="M 56 -956 C 62 -930 58 -918 52 -912 C 40 -930 10 -944 -20 -946 Z" fill={INK} />}<g fill="none" stroke="#6b4a2c" strokeLinecap="round" opacity={0.8}><path d="M -10 -900 C -20 -904 -20 -884 -10 -880" strokeWidth={2.2} /><path d="M 28 -928 L 50 -932" strokeWidth={3} />{rambut === 'uban' && <path d="M -30 -960 C -10 -975 20 -975 40 -962" stroke="#9a9684" strokeWidth={3} opacity={0.9} />}{umur > 55 && <g strokeWidth={1.6} opacity={0.7}><path d="M 20 -910 L 40 -908" /><path d="M 12 -870 C 22 -860 34 -862 40 -868" /><path d="M 42 -898 C 46 -886 46 -880 42 -876" /></g>}</g>{extra}{hat === 'peci' && <path d="M -48 -950 L -44 -1008 C -14 -1024 50 -1024 74 -1008 L 76 -952 C 44 -972 -10 -970 -48 -950 Z" fill="#0a0604" />}{hat === 'kopiah' && <path d="M -46 -946 C -46 -1000 40 -1014 72 -960 C 40 -972 -6 -968 -46 -946 Z" fill="#d8d0bc" />}{hat === 'sorban' && <path d="M -54 -930 C -64 -1000 -10 -1030 40 -1018 C 80 -1004 82 -950 70 -930 C 40 -950 -10 -950 -54 -930 Z" fill="#cfc7b2" />}{hat === 'caping' && <g><path d="M -150 -950 L 12 -1060 L 170 -950 C 90 -932 -70 -932 -150 -950 Z" fill="#1a1007" /><path d="M -150 -950 C -70 -932 90 -932 170 -950" fill="none" stroke="#6b5632" strokeWidth={4} opacity={0.6} /></g>}</g>}</g>{turn > 0.01 && <g opacity={Math.min(1, Math.max(0, turn * 2.2 - 0.4))} transform="translate(8 -800) scale(0.9)"><circle cx={0} cy={-176} r={32} fill={INK} /><ellipse cx={0} cy={-100} rx={64} ry={78} fill={INK} /><ellipse cx={2} cy={-96} rx={44} ry={58} fill="#d9c9a4" /><ellipse cx={-14} cy={-104} rx={11} ry={16} fill={INK} /><ellipse cx={18} cy={-104} rx={11} ry={16} fill={INK} /><path d="M -22 -62 Q 2 -42 26 -62 Q 2 -54 -22 -62 Z" fill={INK} stroke={INK} strokeWidth={5} />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={-17 + k * 6} y={-62} width={3.6} height={7} fill="#efe6c8" />)}</g>}</g>
    </g>
  </g>);
};

// posisi tangan depan di dunia (untuk cahaya senter/lampu di scene)
export const tokohHand = (p: { x: number; y: number; s: number; dir: 1 | -1; arm: [number, number]; sit?: boolean; fat?: number; tall?: number }) => {
  const a = p.arm, e: P = [4 + 215 * Math.sin(rad(a[0])), -790 + 215 * Math.cos(rad(a[0]))];
  const h: P = [e[0] + 205 * Math.sin(rad(a[0] + a[1])), e[1] + 205 * Math.cos(rad(a[0] + a[1]))];
  return { x: p.x + p.dir * p.s * (p.fat ?? 1) * h[0], y: p.y + p.s * (p.tall ?? 1) * (h[1] + (p.sit ? 236 : 0)) };
};
