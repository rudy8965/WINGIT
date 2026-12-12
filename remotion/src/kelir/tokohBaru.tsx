import React, { useId } from 'react';
import { gerakTokoh, Pose, ik, rotP, HIP_Y } from './gerak';

// TOKOH BARU (rig jalan menapak, dipakai karakter baru bergaya kelir; Tokoh lama di tokoh.tsx tidak diubah).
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

export type TokohBaruP = { x: number; y: number; s?: number; dir?: 1 | -1; t?: number; walk?: number; arm?: [number, number]; shirt?: string; lean?: number; look?: number; sit?: boolean; w?: boolean; hijab?: boolean; hat?: 'peci' | 'caping' | 'kopiah' | 'sorban' | 'blangkon' | 'none'; fat?: number; tall?: number; bald?: boolean; sarung?: boolean; hold?: 'tongkat' | 'cangkul' | 'palu' | 'none'; aksi?: 'palu' | 'tunjuk' | 'takut' | 'menoleh' | 'none'; ap?: number; fear?: number; turn?: number; senter?: boolean; lampu?: boolean; utama?: boolean; rambut?: "pendek" | "panjang" | "keriting" | "uban" | "kuncir" | "poni" | "tergerai"; celana?: "panjang" | "pendek"; umur?: number; rim?: boolean; extra?: React.ReactNode; polos?: boolean; jarak?: number; laju?: number; pakaian?: React.ReactNode | ((b: Busana) => React.ReactNode);
  /** pose tubuh dan perpindahannya: pose tujuan, dari pose asal, alih 0..1; bangku = tinggi dudukan */
  pose?: Pose; dari?: Pose; alih?: number; bangku?: number; walkDari?: number; jarakDari?: number; lajuDari?: number; /** menenteng barang di tangan dekat (ayunan lengan diredam) */ menenteng?: boolean; /** gambar di belakang badan (koordinat badan atas), mis. cahaya lampu */ belakang?: (b: Busana) => React.ReactNode };
/** data gerak untuk pakaian tambahan (selendang, bakul, rambut): koordinat lokal badan atas */
export type Busana = { t: number; lag: number; spd: number; jalan: boolean; h1: P; h2: P; e1: P; ayun: number; /** 0..1, 1 = berbaring */ baring: number; /** sudut condong badan atas dan sudut kepala (derajat), 0..1 lari */ rot: number; kepala: number; run: number };

export const TokohBaru: React.FC<TokohBaruP> = ({ x, y, s = 0.42, dir = 1, t = 0, walk = 0, arm = [4, 10], shirt: shirtIn, lean = 0, look = 0, sit = false, w = false, hijab = false, hat = 'none', fat = 1, tall = 1, bald = false, sarung = false, hold = 'none', aksi = 'none', ap = 0, fear = 0, turn = 0, senter = false, lampu = false, utama = false, rambut = 'pendek', umur = 30, rim = true, extra, jarak, laju, pakaian, celana = 'panjang', polos = false, pose, dari, alih, bangku, walkDari, jarakDari, lajuDari, menenteng = false, belakang }) => {
  const rid = 'trim' + useId().replace(/:/g, ''); const rr = Math.max(1, 1.5 / s);
  const shirt = polos ? INK : shirtIn ?? '#120a06', shirtEnd = shirt, backArm = shirt;
  const sk = w || sarung;
  const swg = 0.5 + 0.5 * Math.sin(ap * Math.PI * 2 - Math.PI / 2);
  const sitY = 0;
  const G = gerakTokoh({ s, t, walk, sit, w, sarung, umur, fat, jarak, laju, bawa: menenteng || senter || lampu || hold === 'palu' || hold === 'cangkul' || aksi !== 'none' ? 1 : 0, tongkat: hold === 'tongkat', pose, dari, alih, bangku, walkDari, jarakDari, lajuDari });
  const br = Math.sin(t * 1.2) * 0.5 + 0.5;
  // rambut panjang/kuncir: tertinggal ke belakang saat berjalan dan memantul tiap langkah
  const rambutAyun = (G.jalan ? -Math.min(10, G.spd * 0.012) + 3 * G.lag : 0) + 1.5 * Math.sin(t * 1.3 + 0.4);
  const sh: P = [4, -790 - br * 2];
  const A1 = 215, A2 = 205;
  const arm_ = (a: number, b: number): [P, P] => { const e: P = [sh[0] + A1 * Math.sin(rad(a)), sh[1] + A1 * Math.cos(rad(a))]; const h: P = [e[0] + A2 * Math.sin(rad(a + b)), e[1] + A2 * Math.cos(rad(a + b))]; return [e, h]; };
  const aw = G.armW * (1 - 0.6 * G.run), a1 = arm[0] * aw + G.arm1[0], a2 = arm[1] * aw + G.arm1[1], a3 = -4 + G.arm2[0], a4 = 6 + G.arm2[1];
  const B1 = aksi === 'palu' ? 165 - 120 * swg : aksi === 'tunjuk' ? 86 : aksi === 'takut' ? 62 + Math.sin(t * 9) * 3 : a1;
  const B2 = aksi === 'palu' ? 10 + 30 * swg : aksi === 'tunjuk' ? 2 : aksi === 'takut' ? 52 : a2;
  const B3 = aksi === 'takut' ? 48 + Math.sin(t * 8 + 1) * 3 : a3, B4 = aksi === 'takut' ? 60 : a4;
  const [e1, h1] = arm_(B1, B2), [e2, h2] = arm_(B3, B4);
  const shoe = (an: P, ang = 0) => <g transform={`translate(${an[0]} ${an[1]}) rotate(${ang})`}><path d="M -26 -10 L 22 -10 C 52 -4 62 20 54 34 L -28 34 Z" fill={INK} /></g>;
  const hand = (h: P, a: number) => <g transform={`translate(${h[0]} ${h[1]}) rotate(${-a})`} fill={INK}><path d="M -16 -6 C -20 20 -14 50 -4 60 C 8 66 18 56 18 40 C 22 26 20 8 16 -6 Z" /><path d="M 10 12 C 26 22 34 38 30 48 C 24 50 14 38 8 28 Z" /><g fill="none" stroke="#6b4a2c" strokeWidth={1.6} opacity={polos ? 0 : 0.75}><path d="M -8 44 L -7 62" /><path d="M 2 48 L 3 66" /><path d="M 11 46 L 13 62" /><path d="M -14 12 C -12 20 -10 24 -6 28" /></g></g>;
  const sleeve = polos ? INK : w ? '#2a1810' : shirt;
  // badan atas berputar di pinggul (condong) dan naik-turun mengikuti langkah; kaki tetap di tanah
  const rotDeg = lean * (1 - G.baring) + G.rot - fear * 5 + (aksi === 'takut' ? -7 : 0) + (aksi === 'palu' ? 4 * swg : 0);
  const UB = `translate(${G.dx} ${G.dy}) rotate(${rotDeg} 0 ${HIP_Y})`;
  const ub = (q: P): P => { const r = rotP(q, rotDeg, [0, HIP_Y]); return [r[0] + G.dx, r[1] + G.dy]; };
  const hip: P = [G.hip[0], HIP_Y + G.dy];
  // kain untuk duduk/jongkok/tidur: menyelimuti rantai kedua kaki (siluet menyatu)
  const kainRantai = () => {
    const Wf = ub([56, -590]), Wb = ub([-52, -590]), c = sarung && !w && !polos ? '#2c2418' : INK;
    const hem = (k: P, a: P) => { const d = Math.hypot(a[0] - k[0], a[1] - k[1]) || 1, ux = (a[0] - k[0]) / d, uy = (a[1] - k[1]) / d, nx = -uy, ny = ux, e: P = [a[0] + ux * 22, a[1] + uy * 22];
      return `M ${k[0] + nx * 54} ${k[1] + ny * 54} L ${e[0] + nx * 62} ${e[1] + ny * 62} L ${e[0] - nx * 62} ${e[1] - ny * 62} L ${k[0] - nx * 54} ${k[1] - ny * 54} Z`; };
    return <g fill={c}><path d={`M ${Wb[0]} ${Wb[1]} L ${Wf[0]} ${Wf[1]} L ${G.k1[0]} ${G.k1[1]} L ${G.a1[0]} ${G.a1[1]} L ${G.a2[0]} ${G.a2[1]} L ${G.k2[0]} ${G.k2[1]} Z`} />
      <Limb a={hip} b={G.k2} ra={70} rb={56} fill={c} /><Limb a={hip} b={G.k1} ra={72} rb={58} fill={c} /><path d={hem(G.k2, G.a2)} /><path d={hem(G.k1, G.a1)} />
      <circle cx={(Wf[0] + Wb[0]) / 2} cy={(Wf[1] + Wb[1]) / 2} r={58} /></g>;
  };
  // kain/sarung: pinggang ikut badan, ujung bawah melebar mengikuti dua kaki, sedikit tertinggal (berat kain)
  const kain = () => {
    const Wf = ub([56, -590]), Wb = ub([-52, -590]), hy = G.gy - 26, drag = -Math.min(14, G.spd * 0.02) + G.lag * 5 * (G.jalan ? 1 : 0);
    const xf = Math.max(G.a1[0], G.a2[0], Wf[0] - 10) + 48 + drag, xb = Math.min(G.a1[0], G.a2[0], Wb[0] + 10) - 50 + drag * 1.3;
    const kf = G.k1[0] > G.k2[0] ? G.k1 : G.k2, kb = G.k1[0] > G.k2[0] ? G.k2 : G.k1;
    // satu lengkung halus pinggang->ujung; lutut hanya mendorong kain sedikit (kain jarik ketat)
    const cf = Math.max(mix(Wf[0], xf, 0.75), Math.min(kf[0] + 26, xf + 10)), cb = Math.min(mix(Wb[0], xb, 0.75), Math.max(kb[0] - 30, xb - 10));
    const mid = (xf + xb) / 2, sag = 4 + 3 * G.lag;
    const d = `M ${Wb[0]} ${Wb[1]} L ${Wf[0]} ${Wf[1]} C ${Wf[0] + 6} ${Wf[1] + 200} ${cf} ${kf[1] - 20} ${xf} ${hy} Q ${mid} ${hy + sag} ${xb} ${hy} C ${cb} ${kb[1] - 20} ${Wb[0] - 6} ${Wb[1] + 200} ${Wb[0]} ${Wb[1]} Z`;
    const fold = `M ${mix(Wb[0], Wf[0], 0.6)} ${Wf[1] + 40} Q ${Math.min(kf[0] - 6, cf - 34)} ${kf[1]} ${Math.min(mix(kf[0], xf, 0.3), xf - 34)} ${hy - 40}`;
    return <g><path d={d} fill={sarung && !w && !polos ? '#2c2418' : INK} /><path d={fold} fill="none" stroke="#2a1d12" strokeWidth={3} opacity={polos ? 0.3 : 0.55} /></g>;
  };
  const kakiTrouser = (k: P, an: P, ang: number, front: boolean) => celana === 'pendek'
    ? <g><Limb a={hip} b={[mix(hip[0], k[0], 0.72), mix(hip[1], k[1], 0.72)]} ra={front ? 50 : 48} rb={front ? 44 : 42} fill={INK} /><Limb a={hip} b={k} ra={front ? 40 : 38} rb={front ? 27 : 26} fill={INK} /><Limb a={k} b={an} ra={front ? 27 : 26} rb={front ? 18 : 17} fill={INK} />{shoe(an, ang)}</g>
    : <g><Limb a={hip} b={k} ra={front ? 48 : 46} rb={front ? 36 : 34} fill={INK} /><Limb a={k} b={an} ra={front ? 36 : 34} rb={front ? 23 : 22} fill={INK} />{shoe(an, ang)}</g>;
  // tongkat: ujungnya menapak bergantian dengan kaki jauh
  const hW = ub(h1), tanam: P = G.cane ?? [hW[0] + 14, G.gy - 2], caneTip: P = [mix(tanam[0], hW[0] + 130, G.caneLift), mix(tanam[1], hW[1] + 250, G.caneLift)];
  const headRot = (aksi === 'menoleh' ? 10 * Math.sin(ap * Math.PI) : look * 6) + (aksi === 'takut' ? -8 : 0) - fear * 5 + Math.sin(t * 0.5) * 1.4 + G.head;
  const bus: Busana = { t, lag: G.jalan ? G.lag : 0, spd: G.spd, jalan: G.jalan, h1, h2, e1, ayun: rambutAyun, baring: G.baring, rot: rotDeg, kepala: headRot, run: G.run };
  const pk = typeof pakaian === 'function' ? pakaian(bus) : pakaian;
  const gerai = rambut === 'tergerai' && !bald ? (() => { const b1 = rambutAyun * 2.6, b2 = rambutAyun * 6.5, b3 = rambutAyun * 9; return <path d={`M 10 -992 C -46 -998 -74 -950 -68 -900 C -64 -840 ${-78 + b1} -780 ${-76 + b2} -700 C ${-74 + b3} -660 ${-62 + b3} -630 ${-50 + b3} -612 C ${-46 + b2} -650 ${-40 + b2} -690 ${-38 + b1} -740 C -34 -800 -30 -850 -26 -890 Z`} fill={INK} />; })() : null;
  return (<g transform={`translate(${x} ${y + sitY * s}) scale(${dir * s * fat} ${s * tall})`}>
    <defs><filter id={rid} x="-15%" y="-8%" width="130%" height="116%"><feMorphology in="SourceAlpha" operator="dilate" radius={rr} result="d" /><feGaussianBlur in="d" stdDeviation={rr * 0.7} result="b" /><feFlood floodColor="#e8e4d0" floodOpacity="0.5" /><feComposite in2="b" operator="in" result="rim" /><feMerge><feMergeNode in="rim" /><feMergeNode in="SourceGraphic" /></feMerge></filter><linearGradient id="tsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={shirt} /><stop offset="0.55" stopColor={shirt} /><stop offset="1" stopColor={shirtEnd} /></linearGradient></defs>
    <g filter={rim ? `url(#${rid})` : undefined}>
      {belakang && <g transform={UB}>{belakang(bus)}</g>}
      {/* lengan belakang (lebih gelap) */}
      <g transform={UB} opacity={polos ? 1 : 0.92}><Limb a={sh} b={e2} ra={30} rb={25} fill={w && !polos ? "#a9a290" : backArm} /><Limb a={e2} b={h2} ra={25} rb={20} fill={w && !polos ? "#a9a290" : backArm} />{hand(h2, B3 + B4)}</g>
      {/* kaki belakang */}
      {sk ? <g opacity={0.95}>{shoe(G.a2, G.f2)}</g> : kakiTrouser(G.k2, G.a2, G.f2, false)}
      {/* batang tubuh */}
      <g transform={UB}>{gerai}
      <path d="M -44 -562 L 52 -562 C 56 -640 62 -720 62 -772 C 58 -808 16 -824 -14 -814 C -46 -802 -60 -770 -54 -700 C -52 -650 -48 -600 -44 -562 Z" fill={polos ? INK : w ? '#2a1810' : 'url(#tsh)'} />
      <path d="M -6 -812 C 6 -790 18 -766 20 -740" fill="none" stroke={"#2a1d12"} strokeWidth={3} opacity={0.9} />
      <path d="M 30 -700 C 36 -660 36 -620 30 -580" fill="none" stroke={"#2a1d12"} strokeWidth={2} opacity={0.4} />
      {!w && !polos && <g fill="none" stroke="#6b4a2c" strokeLinecap="round" opacity={0.8}>
        <path d="M -20 -816 C -8 -800 4 -792 14 -800 C 24 -812 34 -814 44 -808" strokeWidth={3} />
        <path d="M 6 -800 L 10 -566" strokeWidth={2} opacity={0.6} />
        {[-760, -700, -640].map((yy) => <circle key={yy} cx={8} cy={yy} r={2.6} fill="#6b4a2c" stroke="none" />)}
        <path d="M 24 -690 L 46 -690 L 46 -640 L 24 -640" strokeWidth={2} opacity={0.7} />
        <path d="M -40 -600 C -10 -592 24 -590 50 -598" strokeWidth={2.5} opacity={0.6} />
        <path d="M -30 -740 C -20 -720 -22 -690 -34 -660" strokeWidth={1.8} opacity={0.45} />
        <path d="M 30 -780 C 40 -750 44 -730 40 -700" strokeWidth={1.8} opacity={0.4} />
      </g>}
      </g>
      {/* kaki depan / kain */}
      {sk ? <g>{shoe(G.a1, G.f1)}{G.kainRantai ? kainRantai() : kain()}</g> : kakiTrouser(G.k1, G.a1, G.f1, true)}
      {/* lengan depan, leher & kepala */}
      <g transform={UB}>
      <Limb a={sh} b={e1} ra={32} rb={26} fill={sleeve} /><Limb a={e1} b={h1} ra={26} rb={20} fill={sleeve} />{hand(h1, B1 + B2)}{senter && <g transform={`translate(${h1[0]} ${h1[1]}) rotate(${-(B1 + B2)})`}><rect x={-10} y={-8} width={20} height={78} rx={6} fill={INK} /></g>}{lampu && <g transform={`translate(${h1[0]} ${h1[1] + 8})`}><circle cx={0} cy={30} r={130} fill="url(#kglow)" opacity={0.6} style={{ mixBlendMode: 'screen' }} /><rect x={-15} y={0} width={30} height={48} rx={6} fill="#ffcf7a" opacity={0.9} /><rect x={-19} y={-4} width={38} height={8} fill={INK} /><rect x={-19} y={46} width={38} height={8} fill={INK} /></g>}{(hold === 'palu' || aksi === 'palu') && <g transform={`translate(${h1[0]} ${h1[1] + 10}) rotate(${-(B1 + B2)})`}><rect x={-9} y={-30} width={18} height={200} rx={4} fill={INK} /><rect x={-44} y={158} width={88} height={50} rx={6} fill="#8a8882" /><rect x={-44} y={158} width={88} height={16} rx={6} fill="#d4d0c4" opacity={0.85} /></g>}{hold === 'cangkul' && <g><Limb a={[h1[0] - 70, h1[1] - 150]} b={[h1[0] + 110, h1[1] + 330]} ra={9} rb={9} fill="#2a1a0c" /><path d={`M ${h1[0] + 96} ${h1[1] + 320} L ${h1[0] + 190} ${h1[1] + 352} L ${h1[0] + 124} ${h1[1] + 400} Z`} fill={INK} /></g>}
      {!w && !polos && <g fill="none" stroke="#6b4a2c" strokeLinecap="round" opacity={0.75}>
        <path d={`M ${e1[0] - 22} ${e1[1] - 6} Q ${e1[0]} ${e1[1] + 8} ${e1[0] + 22} ${e1[1] - 4}`} strokeWidth={2.2} />
        <path d={`M ${e1[0] - 14} ${e1[1] + 22} Q ${e1[0]} ${e1[1] + 30} ${e1[0] + 16} ${e1[1] + 20}`} strokeWidth={1.6} opacity={0.6} />
        <g transform={`translate(${h1[0]} ${h1[1]}) rotate(${-(B1 + B2)})`}><path d="M -20 -4 L 20 -4" strokeWidth={3} /></g>
      </g>}
      {/* leher & kepala */}
      <path d="M -18 -850 L 30 -850 L 36 -796 L -22 -796 Z" fill={INK} />
      <g transform={`rotate(${headRot} 0 -840)`}><g opacity={1 - Math.min(1, turn * 2.2)}>{w ? (hijab ? <g><path d={HEAD_F} fill={INK} /><path d={HIJAB} fill={INK} /></g> : <g><path d={HEAD_F} fill={INK} /><path d={SANGGUL} fill={INK} /><circle cx={-48 + Math.min(0, rambutAyun) * 0.4} cy={-930 + G.lag * 2 * (G.jalan ? 1 : 0)} r={34} fill={INK} /></g>) : <g><path d={HEAD} fill={INK} />{!bald && hat !== 'caping' && <path d={HAIR} fill={INK} />}{!bald && hat !== 'caping' && rambut === 'panjang' && <g transform={`rotate(${rambutAyun} -40 -905)`}><path d="M -46 -910 C -62 -880 -60 -820 -42 -790 C -30 -800 -22 -830 -26 -870 Z" fill={INK} /></g>}{rambut === 'kuncir' && <g transform={`rotate(${rambutAyun * 1.6} -46 -918)`}><path d="M -48 -930 C -80 -920 -88 -880 -76 -850 C -68 -870 -58 -890 -44 -900 Z" fill={INK} /></g>}{rambut === 'keriting' && !bald && <g fill={INK}>{[-50,-30,-8,16,40,58].map((cx,k)=><circle key={k} cx={cx} cy={-978 + Math.abs(k-2.5)*8} r={18} />)}</g>}{rambut === 'poni' && !bald && <path d="M 56 -956 C 62 -930 58 -918 52 -912 C 40 -930 10 -944 -20 -946 Z" fill={INK} />}<g fill="none" stroke="#6b4a2c" strokeLinecap="round" opacity={polos ? 0 : 0.8}><path d="M -10 -900 C -20 -904 -20 -884 -10 -880" strokeWidth={2.2} /><path d="M 28 -928 L 50 -932" strokeWidth={3} />{rambut === 'uban' && <path d="M -30 -960 C -10 -975 20 -975 40 -962" stroke="#9a9684" strokeWidth={3} opacity={0.9} />}{umur > 55 && <g strokeWidth={1.6} opacity={0.7}><path d="M 20 -910 L 40 -908" /><path d="M 12 -870 C 22 -860 34 -862 40 -868" /><path d="M 42 -898 C 46 -886 46 -880 42 -876" /></g>}</g>{extra}{hat === 'blangkon' && <g fill="#0a0604"><path d="M -52 -926 C -58 -990 -12 -1016 30 -1008 C 60 -1002 70 -974 64 -942 C 40 -960 -2 -960 -32 -940 Z" /><ellipse cx={-58} cy={-928} rx={24} ry={28} /><path d="M -70 -912 L -86 -880 L -66 -886 Z" /><path d="M -40 -950 C -10 -968 30 -972 60 -956" fill="none" stroke="#3a2a1a" strokeWidth={3} opacity={0.6} /></g>}{hat === 'peci' && <path d="M -48 -950 L -44 -1008 C -14 -1024 50 -1024 74 -1008 L 76 -952 C 44 -972 -10 -970 -48 -950 Z" fill="#0a0604" />}{hat === 'kopiah' && <path d="M -46 -946 C -46 -1000 40 -1014 72 -960 C 40 -972 -6 -968 -46 -946 Z" fill="#d8d0bc" />}{hat === 'sorban' && <path d="M -54 -930 C -64 -1000 -10 -1030 40 -1018 C 80 -1004 82 -950 70 -930 C 40 -950 -10 -950 -54 -930 Z" fill="#cfc7b2" />}{hat === 'caping' && <g transform={`rotate(${90 * G.baring} 30 -930)`}><path d="M -150 -950 L 12 -1060 L 170 -950 C 90 -932 -70 -932 -150 -950 Z" fill={polos ? INK : "#1a1007"} /><path d="M -150 -950 C -70 -932 90 -932 170 -950" fill="none" stroke="#6b5632" strokeWidth={4} opacity={0.6} /></g>}</g>}</g>{turn > 0.01 && <g opacity={Math.min(1, Math.max(0, turn * 2.2 - 0.4))} transform="translate(8 -800) scale(0.9)"><circle cx={0} cy={-176} r={32} fill={INK} /><ellipse cx={0} cy={-100} rx={64} ry={78} fill={INK} /><ellipse cx={2} cy={-96} rx={44} ry={58} fill="#d9c9a4" /><ellipse cx={-14} cy={-104} rx={11} ry={16} fill={INK} /><ellipse cx={18} cy={-104} rx={11} ry={16} fill={INK} /><path d="M -22 -62 Q 2 -42 26 -62 Q 2 -54 -22 -62 Z" fill={INK} stroke={INK} strokeWidth={5} />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={-17 + k * 6} y={-62} width={3.6} height={7} fill="#efe6c8" />)}</g>}</g>
        {pk}
      </g>
      {hold === 'tongkat' && G.baring < 0.5 && <Limb a={[hW[0], hW[1] + 20]} b={caneTip} ra={9} rb={9} fill={INK} />}
    </g>
  </g>);
};
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
