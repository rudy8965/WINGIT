import React, { useId } from 'react';
import { gerakTokoh, Pose, rotP, HIP_Y } from './gerak';
import type { Busana } from './tokohBaru';

// TOKOH KERTAS: wayang potongan kertas di balik kelir (desain WINGIT sendiri).
// Bentuk sederhana dan datar: badan kotak tegak, leher panjang, kepala bulat dengan rambut datar,
// lengan dan kaki berupa batang tipis kaku, tangan bulat, kain trapesium bersisi lurus; tepi sedikit lembut
// seperti bayangan yang jatuh di kain kelir. Rig gerak sama dengan TokohBaru (gerak.ts): jalan, lari, duduk, lesehan, jongkok, tidur.
type P = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const KERTAS = '#1b120c';

/** batang kaku dengan ujung membulat */
const Batang: React.FC<{ a: P; b: P; r: number; r2?: number }> = ({ a, b, r, r2 = r }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  return <g><path d={`M ${a[0] + nx * r} ${a[1] + ny * r} L ${b[0] + nx * r2} ${b[1] + ny * r2} L ${b[0] - nx * r2} ${b[1] - ny * r2} L ${a[0] - nx * r} ${a[1] - ny * r} Z`} /><circle cx={a[0]} cy={a[1]} r={r} /><circle cx={b[0]} cy={b[1]} r={r2} /></g>;
};

const BADAN = 'M -66 -496 L -66 -758 Q -66 -798 -28 -798 L 46 -798 Q 84 -798 86 -752 L 82 -640 L 78 -496 Z';
const BADAN_W = 'M -60 -536 L -62 -756 Q -62 -796 -26 -796 L 40 -796 Q 76 -796 80 -750 C 86 -720 84 -700 72 -680 L 66 -536 Z';
const KEPALA = 'M -44 -900 C -46 -960 -20 -992 12 -992 C 46 -992 62 -966 62 -932 L 68 -914 L 60 -908 C 60 -880 46 -856 18 -852 C -20 -852 -42 -872 -44 -900 Z';
const KEPALA_W = 'M -40 -902 C -42 -958 -18 -988 12 -988 C 42 -988 58 -964 58 -932 L 62 -916 L 56 -910 C 56 -884 44 -860 18 -856 C -18 -856 -38 -874 -40 -902 Z';
// Bentuk "raka": mengikuti gambar contoh user (kepala dengan rambut datar terpotong di belakang, leher panjang,
// badan kotak, kain kertas kaku memanjang ke betis, lengan batang lurus berengsel di tengah badan, tangan bulat).
const KEPALA_RAKA = 'M 46 -996 L 63 -979 L 65 -954 L 58 -950 L 60 -944 C 64 -934 68 -924 69 -912 C 70 -900 64 -892 58 -886 C 54 -872 44 -862 32 -858 C 28 -852 26 -850 24 -846 L 24 -800 L -24 -800 L -24 -854 C -38 -862 -48 -872 -49 -882 L -50 -922 L -62 -922 C -64 -950 -60 -972 -44 -982 C -30 -996 -12 -1001 4 -1001 C 22 -1001 36 -1000 46 -996 Z';
const BADAN_RAKA = 'M -73 -481 L -81 -614 C -84 -650 -88 -690 -88 -725 L -88 -770 Q -88 -797 -64 -804 L 18 -806 C 46 -804 60 -786 70 -762 C 78 -748 84 -734 84 -722 L 81 -660 L 78 -590 L 70 -481 Z';
const RAMBUT: Record<string, string> = {
  cepak: 'M -52 -908 C -56 -976 -30 -1010 10 -1010 C 46 -1010 66 -994 68 -966 L 52 -964 L 46 -936 L 38 -964 C 10 -970 -20 -964 -34 -948 L -42 -904 Z',
  gundul: 'M -46 -930 C -46 -970 -22 -996 10 -996 C 38 -996 56 -980 60 -960 C 30 -972 -10 -968 -46 -930 Z',
  sanggul: 'M -46 -900 C -52 -968 -26 -1002 12 -1000 C 44 -998 62 -980 62 -956 C 36 -970 0 -966 -22 -950 L -34 -900 Z',
  tergerai: 'M -46 -900 C -52 -968 -26 -1002 12 -1000 C 44 -998 62 -980 62 -956 C 36 -970 0 -966 -22 -950 L -34 -900 Z',
};

export type TokohKertasP = { x: number; y: number; s?: number; dir?: 1 | -1; t?: number; walk?: number; arm?: [number, number]; lean?: number; look?: number;
  w?: boolean; sarung?: boolean; umur?: number; fat?: number; tall?: number; rambut?: 'cepak' | 'gundul' | 'sanggul' | 'tergerai'; hat?: 'caping' | 'blangkon' | 'none'; hold?: 'tongkat' | 'none';
  aksi?: 'menoleh' | 'takut' | 'none'; ap?: number; jarak?: number; laju?: number; pose?: Pose; dari?: Pose; alih?: number; bangku?: number;
  walkDari?: number; jarakDari?: number; lajuDari?: number; menenteng?: boolean; bentuk?: 'baku' | 'raka'; warna?: string; lembut?: number;
  pakaian?: React.ReactNode | ((b: Busana) => React.ReactNode); /** pakaian di belakang badan (mis. rambut panjang, bakul) */ belakang?: (b: Busana) => React.ReactNode };

export const TokohKertas: React.FC<TokohKertasP> = ({ x, y, s = 0.42, dir = 1, t = 0, walk = 0, arm = [4, 10], lean = 0, look = 0, w = false, sarung = false, umur = 30, fat = 1, tall = 1,
  rambut, hat = 'none', hold = 'none', aksi = 'none', ap = 0, jarak, laju, pose, dari, alih, bangku, walkDari, jarakDari, lajuDari, menenteng = false, bentuk = 'baku', warna = KERTAS, lembut = 1.3, pakaian, belakang }) => {
  const fid = 'kts' + useId().replace(/:/g, '');
  const sk = w || sarung;
  const G = gerakTokoh({ s, t, walk, w, sarung, umur, fat, jarak, laju, bawa: menenteng ? 1 : 0, tongkat: hold === 'tongkat', pose, dari, alih, bangku, walkDari, jarakDari, lajuDari });
  const br = Math.sin(t * 1.2) * 0.5 + 0.5;
  const sh: P = [22, -772 - br * 2], A1 = 200, A2 = 188;
  const arm_ = (a: number, b: number): [P, P] => { const e: P = [sh[0] + A1 * Math.sin(rad(a)), sh[1] + A1 * Math.cos(rad(a))]; return [e, [e[0] + A2 * Math.sin(rad(a + b)), e[1] + A2 * Math.cos(rad(a + b))]]; };
  const aw = G.armW * (1 - 0.6 * G.run);
  const B1 = aksi === 'takut' ? 62 + Math.sin(t * 9) * 3 : arm[0] * aw + G.arm1[0], B2 = aksi === 'takut' ? 52 : arm[1] * aw + G.arm1[1];
  const B3 = aksi === 'takut' ? 48 : -4 + G.arm2[0], B4 = aksi === 'takut' ? 60 : 6 + G.arm2[1];
  const [e1, h1] = arm_(B1, B2), [e2, h2] = arm_(B3, B4);
  const rotDeg = lean * (1 - G.baring) + G.rot + (aksi === 'takut' ? -7 : 0);
  const UB = `translate(${G.dx} ${G.dy}) rotate(${rotDeg} 0 ${HIP_Y})`;
  const ub = (q: P): P => { const r = rotP(q, rotDeg, [0, HIP_Y]); return [r[0] + G.dx, r[1] + G.dy]; };
  const hip: P = [G.hip[0], HIP_Y + G.dy];
  const headRot = (aksi === 'menoleh' ? 10 * Math.sin(ap * Math.PI) : look * 6) + (aksi === 'takut' ? -8 : 0) + Math.sin(t * 0.5) * 1.4 + G.head;
  const ayun = (G.jalan ? -Math.min(10, G.spd * 0.012) + 3 * G.lag : 0) + 1.5 * Math.sin(t * 1.3 + 0.4);
  const bus: Busana = { t, lag: G.jalan ? G.lag : 0, spd: G.spd, jalan: G.jalan, h1, h2, e1, ayun, baring: G.baring, rot: rotDeg, kepala: headRot, run: G.run };
  const tangan = (e: P, h: P) => { const a = Math.atan2(h[1] - e[1], h[0] - e[0]); return <ellipse cx={h[0] + Math.cos(a) * 14} cy={h[1] + Math.sin(a) * 14} rx={32} ry={25} transform={`rotate(${(a * 180) / Math.PI} ${h[0] + Math.cos(a) * 14} ${h[1] + Math.sin(a) * 14})`} />; };
  const kaki = (k: P, an: P, ang: number) => <g><Batang a={hip} b={k} r={sk ? 19 : 24} r2={sk ? 17 : 21} /><Batang a={k} b={an} r={sk ? 17 : 21} r2={sk ? 14 : 17} />
    <g transform={`translate(${an[0]} ${an[1]}) rotate(${ang})`}><path d="M -20 -12 L 18 -12 L 56 26 L 56 34 L -24 34 Z" /></g></g>;
  // kain trapesium bersisi lurus (jalan/berdiri), atau menyelimuti rantai kaki (duduk, jongkok, tidur)
  const kain = () => {
    if (G.kainRantai) {
      const Wf = ub([70, -580]), Wb = ub([-62, -580]);
      return <g><path d={`M ${Wb[0]} ${Wb[1]} L ${Wf[0]} ${Wf[1]} L ${G.k1[0]} ${G.k1[1]} L ${G.a1[0]} ${G.a1[1]} L ${G.a2[0]} ${G.a2[1]} L ${G.k2[0]} ${G.k2[1]} Z`} />
        <Batang a={hip} b={G.k2} r={64} r2={54} /><Batang a={hip} b={G.k1} r={66} r2={56} /><Batang a={G.k2} b={G.a2} r={52} r2={58} /><Batang a={G.k1} b={G.a1} r={54} r2={60} /></g>;
    }
    const Wf = ub([74, -576]), Wb = ub([-64, -576]), hy = G.gy - 22, drag = -Math.min(14, G.spd * 0.02) + G.lag * 5 * (G.jalan ? 1 : 0);
    const xf = Math.max(G.a1[0], G.a2[0], Wf[0] + 6) + 46 + drag, xb = Math.min(G.a1[0], G.a2[0], Wb[0] - 4) - 44 + drag * 1.3;
    return <path d={`M ${Wb[0]} ${Wb[1]} L ${Wf[0]} ${Wf[1]} L ${xf} ${hy - 6} L ${mix(xb, xf, 0.35)} ${hy} L ${xb - 10} ${hy + 8} Z`} />;
  };
  const tip: P = (() => { const hW = ub(h1), tanam: P = G.cane ?? [hW[0] + 14, G.gy - 2]; return [mix(tanam[0], hW[0] + 130, G.caneLift), mix(tanam[1], hW[1] + 250, G.caneLift)]; })();
  const rb = rambut ?? (w ? 'sanggul' : 'cepak');
  const pk = typeof pakaian === 'function' ? pakaian(bus) : pakaian;
  const defs = <defs><filter id={fid} x="-20%" y="-10%" width="140%" height="120%"><feGaussianBlur stdDeviation={lembut / Math.max(0.05, s)} /></filter></defs>;
  if (bentuk === 'raka') {
    // lengan batang lurus dari engsel di tengah badan, seperti wayang kertas
    const pv: P = [10, -643 - br * 2], LR = 262;
    const lurus = (a: number, b: number) => { const g = a + 0.35 * b; return [pv, [pv[0] + LR * Math.sin(rad(g)), pv[1] + LR * Math.cos(rad(g))]] as [P, P]; };
    const [p1, q1] = lurus(B1, B2), [p2, q2] = lurus(B3 + 22 * (1 - G.baring), B4);
    const tg = (a: P, b: P) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]), c: P = [b[0] + Math.cos(g) * 16, b[1] + Math.sin(g) * 16]; return <ellipse cx={c[0]} cy={c[1]} rx={34} ry={28} transform={`rotate(${(g * 180) / Math.PI} ${c[0]} ${c[1]})`} />; };
    const kk = (k: P, an: P, ang: number) => <g><Batang a={hip} b={k} r={14} r2={12} /><Batang a={k} b={an} r={12} r2={10} />
      <g transform={`translate(${an[0]} ${an[1]}) rotate(${ang})`}><path d="M -16 -9 L 12 -9 L 44 20 L 44 26 L -18 26 Z" /></g></g>;
    // kain kertas kaku: digantung di pinggang, sedikit berayun; saat duduk/tidur membungkus kaki
    const sw = G.kainRantai ? 0 : cl(-ayun * 0.35 + (G.jalan ? 2 * G.lag : 0), -6, 6);
    const rok = G.kainRantai ? kain() : <g transform={`translate(${G.dx} ${G.dy}) rotate(${sw} 0 -476)`}><path d="M -80 -488 L 70 -488 L 82 -470 L 105 -100 L 116 -42 L 30 -78 L -103 -84 L -100 -110 L -84 -470 Z" /></g>;
    // kaki hanya tampak di bawah kain kertas (lutut tidak menembus sisi kain)
    const kd = <defs><clipPath id={`${fid}k`}><rect x={-2000} y={G.dy - 130} width={4000} height={2000} /></clipPath></defs>;
    return (<g transform={`translate(${x} ${y}) scale(${dir * s * fat} ${s * tall})`}>{defs}{kd}
      <g filter={`url(#${fid})`} fill={warna}>
        {belakang && <g transform={UB}>{belakang(bus)}</g>}
        <g transform={UB}><Batang a={p2} b={q2} r={17} r2={16} />{tg(p2, q2)}</g>
        {G.kainRantai ? <g>{kk(G.k2, G.a2, G.f2)}{kk(G.k1, G.a1, G.f1)}</g>
          : <g clipPath={`url(#${fid}k)`}>{kk(G.k2, G.a2, G.f2)}{kk(G.k1, G.a1, G.f1)}</g>}
        <g transform={UB}><path d={BADAN_RAKA} /><g transform={`rotate(${headRot} 0 -820)`}><path d={KEPALA_RAKA} /></g></g>
        {rok}
        <g transform={UB}><Batang a={p1} b={q1} r={18} r2={17} />{tg(p1, q1)}{pk}</g>
      </g>
    </g>);
  }
  return (<g transform={`translate(${x} ${y}) scale(${dir * s * fat} ${s * tall})`}>
    {defs}
    <g filter={`url(#${fid})`} fill={warna}>
      {belakang && <g transform={UB}>{belakang(bus)}</g>}
      {rb === 'tergerai' && <g transform={UB}><path d={`M -40 -960 C -70 -900 ${-74 + ayun * 2} -780 ${-70 + ayun * 6} -640 L ${-30 + ayun * 6} -650 C -30 -760 -24 -880 -10 -940 Z`} /></g>}
      <g transform={UB}><Batang a={sh} b={e2} r={17} /><Batang a={e2} b={h2} r={16} />{tangan(e2, h2)}</g>
      {sk ? <g>{kaki(G.k2, G.a2, G.f2)}{kaki(G.k1, G.a1, G.f1)}</g> : kaki(G.k2, G.a2, G.f2)}
      <g transform={UB}>
        <path d={w ? BADAN_W : BADAN} />
        <rect x={-8} y={-880} width={34} height={100} rx={8} />
        <g transform={`rotate(${headRot} 8 -856)`}><path d={w ? KEPALA_W : KEPALA} />{hat !== 'caping' && RAMBUT[rb] && <path d={RAMBUT[rb]} />}{hat === 'none' && (rb === 'sanggul' || rb === 'tergerai') && <ellipse cx={-56 + Math.min(0, ayun) * 0.4} cy={-934} rx={32} ry={28} />}
          {hat === 'caping' && <path transform={`rotate(${90 * G.baring} 10 -960)`} d="M -156 -948 L 8 -1056 L 176 -948 C 90 -936 -70 -936 -156 -948 Z" />}
          {hat === 'blangkon' && <g><path d="M -50 -912 C -56 -976 -30 -1010 10 -1010 C 46 -1010 66 -990 66 -956 L 60 -944 C 30 -958 -10 -956 -40 -936 Z" /><ellipse cx={-62} cy={-930} rx={30} ry={26} /></g>}</g>
      </g>
      {sk ? kain() : kaki(G.k1, G.a1, G.f1)}
      <g transform={UB}><Batang a={sh} b={e1} r={18} /><Batang a={e1} b={h1} r={17} />{tangan(e1, h1)}{pk}</g>
      {hold === 'tongkat' && G.baring < 0.5 && <Batang a={ub([h1[0], h1[1] + 20])} b={tip} r={9} />}
    </g>
  </g>);
};
