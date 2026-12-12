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
/** hitam pekat dan garis rinci seperti karakter lama (tokoh.tsx) */
export const INK_K = '#120a06';
const HLK = '#6b4a2c';
const hl = (d: string, w = 3, op = 0.8, warna = HLK) => <path d={d} fill="none" stroke={warna} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={op} />;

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
// Varian kepala gaya kertas untuk tokoh lain (wajah sama dengan Raka, rambut/topi berbeda)
const KEPALA_K = 'M -50 -930 C -52 -966 -28 -992 6 -992 C 36 -992 56 -976 60 -950 C 64 -934 68 -924 69 -912 C 70 -900 64 -892 58 -886 C 54 -872 44 -862 32 -858 C 28 -852 26 -850 24 -846 L 24 -800 L -24 -800 L -24 -854 C -38 -862 -48 -872 -49 -882 Z';
// kepala rinci: dahi, alis menonjol, hidung, bibir, dagu, rahang (untuk karakter lama bentuk kertas)
const KEPALA_RINCI = 'M -50 -930 C -52 -966 -28 -992 6 -992 C 36 -992 54 -978 58 -958 L 61 -946 L 57 -938 C 62 -928 70 -918 74 -908 L 63 -902 L 66 -895 L 60 -890 L 65 -884 C 64 -874 60 -864 52 -860 C 44 -856 36 -856 28 -852 L 24 -846 L 24 -800 L -24 -800 L -24 -854 C -38 -862 -48 -872 -49 -882 Z';
const TOPI_RAMBUT = 'M 46 -996 L 60 -975 C 30 -972 -20 -966 -50 -930 L -58 -930 C -62 -956 -58 -974 -44 -984 C -30 -996 -12 -1001 4 -1001 C 22 -1001 36 -1000 46 -996 Z';
const RAMBUT_K: Record<string, string[]> = {
  poni: ['M 46 -996 L 63 -979 L 66 -938 L 50 -944 C 20 -956 -20 -952 -50 -922 L -62 -922 C -64 -950 -60 -972 -44 -982 C -30 -996 -12 -1001 4 -1001 C 22 -1001 36 -1000 46 -996 Z'],
  kuncir: [TOPI_RAMBUT, 'M -48 -962 C -92 -962 -112 -930 -114 -884 C -98 -904 -82 -926 -52 -934 Z'],
  panjang: [TOPI_RAMBUT, 'M -38 -990 C -70 -972 -74 -900 -72 -816 L -34 -816 C -44 -876 -44 -938 -22 -982 Z'],
  keriting: ['M -56 -930 C -76 -950 -64 -984 -40 -988 C -34 -1012 -2 -1018 12 -1004 C 30 -1020 62 -1006 60 -982 C 76 -972 72 -952 60 -948 C 30 -962 -20 -958 -56 -930 Z'],
  uban: [TOPI_RAMBUT], cepak: [TOPI_RAMBUT], gundul: [], botak: [],
  sanggul: [TOPI_RAMBUT], tergerai: [TOPI_RAMBUT, 'M -38 -990 C -72 -960 -78 -860 -74 -700 L -34 -700 C -42 -820 -44 -930 -22 -982 Z'],
};
const TOPI_K: Record<string, string> = {
  peci: 'M -54 -950 L 58 -958 L 54 -1022 Q 2 -1032 -50 -1016 Z',
  kopiah: 'M -56 -948 C -60 -1014 58 -1022 60 -954 Z',
  sorban: 'M -62 -936 C -76 -1012 66 -1026 68 -950 C 40 -938 -30 -932 -62 -936 Z',
  blangkon: 'M -54 -930 C -58 -990 -30 -1012 8 -1012 C 44 -1012 64 -994 64 -960 L 58 -950 C 30 -962 -10 -960 -44 -940 Z',
};
const HIJAB_K = 'M -64 -872 C -78 -956 -42 -1010 10 -1008 C 50 -1006 70 -980 64 -946 L 58 -932 L 60 -904 C 62 -882 52 -862 40 -852 C 56 -832 66 -812 74 -794 C 40 -778 -26 -780 -62 -796 C -60 -828 -64 -850 -64 -872 Z';
const RAMBUT: Record<string, string> = {
  cepak: 'M -52 -908 C -56 -976 -30 -1010 10 -1010 C 46 -1010 66 -994 68 -966 L 52 -964 L 46 -936 L 38 -964 C 10 -970 -20 -964 -34 -948 L -42 -904 Z',
  gundul: 'M -46 -930 C -46 -970 -22 -996 10 -996 C 38 -996 56 -980 60 -960 C 30 -972 -10 -968 -46 -930 Z',
  sanggul: 'M -46 -900 C -52 -968 -26 -1002 12 -1000 C 44 -998 62 -980 62 -956 C 36 -970 0 -966 -22 -950 L -34 -900 Z',
  tergerai: 'M -46 -900 C -52 -968 -26 -1002 12 -1000 C 44 -998 62 -980 62 -956 C 36 -970 0 -966 -22 -950 L -34 -900 Z',
};

export type TokohKertasP = { x: number; y: number; s?: number; dir?: 1 | -1; t?: number; walk?: number; arm?: [number, number]; lean?: number; look?: number;
  w?: boolean; sarung?: boolean; umur?: number; fat?: number; tall?: number; rambut?: 'cepak' | 'gundul' | 'sanggul' | 'tergerai' | 'pendek' | 'poni' | 'kuncir' | 'panjang' | 'keriting' | 'uban' | 'botak'; hat?: 'caping' | 'blangkon' | 'peci' | 'kopiah' | 'sorban' | 'none'; hijab?: boolean; hold?: 'tongkat' | 'none';
  aksi?: 'menoleh' | 'takut' | 'none'; ap?: number; jarak?: number; laju?: number; pose?: Pose; dari?: Pose; alih?: number; bangku?: number;
  walkDari?: number; jarakDari?: number; lajuDari?: number; menenteng?: boolean; bentuk?: 'baku' | 'raka' | 'kertas'; warna?: string; lembut?: number; /** cahaya tepi tipis seperti karakter lama */ rim?: boolean;
  pakaian?: React.ReactNode | ((b: Busana) => React.ReactNode); /** pakaian di belakang badan (mis. rambut panjang, bakul) */ belakang?: (b: Busana) => React.ReactNode };

export const TokohKertas: React.FC<TokohKertasP> = ({ x, y, s = 0.42, dir = 1, t = 0, walk = 0, arm = [4, 10], lean = 0, look = 0, w = false, sarung = false, umur = 30, fat = 1, tall = 1,
  rambut, hat = 'none', hijab = false, hold = 'none', aksi = 'none', ap = 0, jarak, laju, pose, dari, alih, bangku, walkDari, jarakDari, lajuDari, menenteng = false, bentuk = 'baku', warna = KERTAS, lembut = 1.3, rim = false, pakaian, belakang }) => {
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
  const pakaiFilter = lembut > 0 || rim;
  const defs = pakaiFilter ? <defs><filter id={fid} x="-25%" y="-10%" width="150%" height="120%">{lembut > 0 && <feGaussianBlur in="SourceGraphic" stdDeviation={lembut} result="g" />}
    {rim && <><feMorphology in="SourceAlpha" operator="dilate" radius={1.4} result="d" /><feGaussianBlur in="d" stdDeviation={1} result="b" /><feFlood floodColor="#e8e4d0" floodOpacity="0.45" /><feComposite in2="b" operator="in" result="rim" />
      <feMerge><feMergeNode in="rim" /><feMergeNode in={lembut > 0 ? 'g' : 'SourceGraphic'} /></feMerge></>}</filter></defs> : null;
  const flt = pakaiFilter ? `url(#${fid})` : undefined;
  if (bentuk === 'raka' || bentuk === 'kertas') {
    const bentukRaka = bentuk === 'raka', rinci = bentuk === 'kertas';
    // lengan batang lurus dari engsel di tengah badan, seperti wayang kertas
    const pv: P = [10, -643 - br * 2], LR = 262;
    const lurus = (a: number, b: number) => { const g = a + 0.35 * b; return [pv, [pv[0] + LR * Math.sin(rad(g)), pv[1] + LR * Math.cos(rad(g))]] as [P, P]; };
    const [p1, q1] = lurus(B1, B2), [p2, q2] = lurus(B3 + 22 * (1 - G.baring), B4);
    const tg = (a: P, b: P) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]), c: P = [b[0] + Math.cos(g) * 16, b[1] + Math.sin(g) * 16];
      // tangan rinci: telapak, ibu jari, garis jari, ujung lengan baju
      if (rinci) return <g transform={`translate(${b[0]} ${b[1]}) rotate(${(g * 180) / Math.PI})`}><path d="M -8 -22 C 18 -30 44 -24 60 -10 C 70 0 66 18 52 22 C 32 28 8 26 -8 20 Z" /><path d="M 8 -18 C 20 -36 38 -40 46 -32 C 42 -22 30 -16 20 -8 Z" />
        {hl('M 42 -6 L 60 -4', 2, 0.75)}{hl('M 42 5 L 60 8', 2, 0.75)}{hl('M 38 15 L 52 19', 2, 0.75)}{hl('M 6 -14 C 14 -10 18 -4 20 2', 1.8, 0.6)}{hl('M -16 -17 L -16 17', 2.4, 0.55)}</g>;
      return <ellipse cx={c[0]} cy={c[1]} rx={34} ry={28} transform={`rotate(${(g * 180) / Math.PI} ${c[0]} ${c[1]})`} />; };
    const tb = w || sarung || bentukRaka ? 1 : 1.45;
    const kk = (k: P, an: P, ang: number) => <g><Batang a={hip} b={k} r={14 * tb} r2={12 * tb} /><Batang a={k} b={an} r={12 * tb} r2={10 * tb} />
      <g transform={`translate(${an[0]} ${an[1]}) rotate(${ang})`}>{rinci ? <g><path d="M -18 -10 L 14 -10 C 40 -4 56 10 56 22 L 56 28 L -20 28 Z" />{hl('M -8 2 L 26 6', 2, 0.6)}{hl('M -18 24 L 54 24', 1.6, 0.45)}</g>
        : <path d="M -16 -9 L 12 -9 L 44 20 L 44 26 L -18 26 Z" />}</g></g>;
    // kain kertas kaku: digantung di pinggang, sedikit berayun; saat duduk/tidur membungkus kaki
    const sw = G.kainRantai ? 0 : cl(-ayun * 0.35 + (G.jalan ? 2 * G.lag : 0), -6, 6);
    // ujung kain ikut bergerak: tertinggal saat berjalan, bergoyang pelan oleh angin saat diam (pinggang tetap)
    const angin = G.kainRantai ? 0 : cl((G.jalan ? -Math.min(8, G.spd * 0.012) + 2.5 * G.lag : 0) + 2.2 * Math.sin(t * 1.1 + umur) + Math.sin(t * 2.3 + 1), -10, 10);
    // rambut panjang dan kuncir berayun dari akarnya
    const ayunR = cl(ayun * 0.9 + (G.jalan ? 3 * G.lag : 0) + 2.5 * Math.sin(t * 1.5 + umur * 0.3), -12, 12);
    const AKAR: Record<string, P> = { kuncir: [-50, -940], panjang: [-32, -984], tergerai: [-32, -984] };
    // panjang kain: Raka/sarung sampai betis, perempuan sampai mata kaki, lelaki bercelana memakai baju kurung sampai paha
    const jenisRok = w ? 'w' : sarung || bentukRaka ? 'r' : 'c';
    const ROK = { r: 'M -80 -488 L 70 -488 L 82 -470 L 105 -100 L 116 -42 L 30 -78 L -103 -84 L -100 -110 L -84 -470 Z',
      w: 'M -80 -488 L 70 -488 L 82 -470 L 102 -60 L 112 -22 L 30 -40 L -100 -38 L -96 -100 L -84 -470 Z',
      c: 'M -80 -488 L 70 -488 L 82 -470 L 96 -330 L 104 -300 L 20 -318 L -96 -316 L -92 -340 L -84 -470 Z' }[jenisRok];
    const warnaKain = rinci && sarung && !w ? '#2c2418' : undefined;
    const rinciRok = !rinci ? null : jenisRok === 'r' ? <g>{hl('M -82 -462 C -30 -452 30 -452 76 -462', 2.4, 0.6)}{['M -50 -476 L -58 -84', 'M -10 -478 L -10 -82', 'M 30 -478 L 38 -80', 'M 64 -478 L 84 -90'].map((d, i) => <g key={i}>{hl(d, 2, 0.35)}</g>)}
        {hl('M -92 -300 L 96 -300', 2.4, 0.5)}{hl('M -94 -262 L 98 -262', 2.4, 0.5)}{hl('M -100 -100 L 104 -96', 2, 0.4)}</g>
      : jenisRok === 'w' ? <g>{hl('M -40 -470 C -48 -300 -44 -160 -56 -42', 2, 0.4)}{hl('M 72 -420 L 96 -40', 2.2, 0.55)}{hl('M 58 -420 L 80 -36', 2.2, 0.5)}{hl('M 44 -420 L 64 -38', 2.2, 0.45)}{hl('M -96 -60 L 100 -48', 2, 0.4)}</g>
      : <g>{hl('M -40 -470 C -44 -420 -46 -370 -52 -322', 2, 0.45)}{hl('M -94 -322 L 102 -306', 2.6, 0.6)}{hl('M 94 -334 L 86 -390', 2, 0.5)}</g>;
    const rok = G.kainRantai ? <g fill={warnaKain}>{kain()}</g> : <g transform={`translate(${G.dx} ${G.dy}) rotate(${sw} 0 -476) translate(0 -476) skewX(${angin}) translate(0 476)`} fill={warnaKain}><path d={ROK} />{rinciRok}</g>;
    const bawahRok = jenisRok === 'w' ? -60 : jenisRok === 'r' ? -130 : -2000;
    const kh = umur < 13 ? 1.28 : umur < 18 ? 1.08 : 1;
    const rbK = rambut ?? (w ? 'sanggul' : 'pendek');
    const adaRambut = !hijab && (hat === 'none' || hat === 'caping') && rbK !== 'botak' && rbK !== 'gundul';
    const wajah = !rinci ? null : <g>{!hijab && hl('M -2 -914 C -16 -918 -18 -892 -4 -886', 2.6, 0.8)}{!hijab && hl('M -6 -906 C -10 -902 -10 -896 -6 -894', 1.8, 0.6)}
      {hl('M 30 -944 C 40 -948 48 -948 56 -945', 3, 0.8)}{hl('M 36 -930 C 42 -933 48 -933 53 -930', 2.2, 0.75)}{hl('M 64 -903 C 60 -905 57 -903 56 -899', 1.8, 0.6)}{hl('M 50 -888 L 61 -889', 2, 0.6)}
      {hl('M 22 -846 C 18 -832 18 -818 21 -804', 1.8, 0.5)}{hl('M 4 -872 C 16 -862 28 -858 40 -858', 1.6, 0.4)}
      {umur > 55 && <g>{hl('M 24 -962 L 46 -966', 1.6, 0.6)}{hl('M 26 -954 L 44 -957', 1.6, 0.5)}{hl('M 34 -892 C 40 -880 48 -876 56 -880', 1.8, 0.6)}{hl('M 38 -922 C 44 -918 50 -918 54 -922', 1.6, 0.55)}</g>}
      {adaRambut && (rbK === 'uban' ? <g>{hl('M -44 -972 C -20 -988 14 -994 44 -990', 3, 0.9, '#9a9684')}{hl('M -50 -950 C -34 -970 -10 -978 20 -980', 2.4, 0.8, '#9a9684')}</g>
        : <g>{hl('M -44 -972 C -20 -988 14 -994 44 -990', 2, 0.45)}{hl('M -50 -948 C -36 -966 -14 -974 10 -976', 1.8, 0.35)}</g>)}
      {hat === 'peci' && hl('M -52 -964 L 56 -972', 2.5, 0.6)}{hat === 'sorban' && <g>{hl('M -60 -950 C -20 -980 30 -990 66 -966', 2.4, 0.8, '#9a9480')}{hl('M -56 -978 C -20 -1000 30 -1006 62 -990', 2.4, 0.8, '#9a9480')}</g>}
      {hijab && hl('M 56 -930 C 60 -900 58 -876 44 -856', 2, 0.5)}</g>;
    const warnaTopi = rinci && hat === 'kopiah' ? '#d8d0bc' : rinci && hat === 'sorban' ? '#cfc7b2' : undefined;
    const kepalaK = bentukRaka || (!rinci && rbK === 'pendek' && hat === 'none' && !hijab) ? <path d={KEPALA_RAKA} />
      : <g><path d={rinci ? KEPALA_RINCI : KEPALA_K} />{hijab ? <g><path d={HIJAB_K} /><path d="M -60 -884 C -82 -850 -90 -808 -84 -772 L -58 -792 C -60 -820 -58 -850 -52 -874 Z" transform={`rotate(${ayunR * 0.8} -58 -880)`} /></g> : <g>
          {hat !== 'none' && hat !== 'caping' ? null : (RAMBUT_K[rbK] ?? [TOPI_RAMBUT]).map((d, i) => i > 0 && AKAR[rbK] ? <path key={i} d={d} transform={`rotate(${ayunR} ${AKAR[rbK][0]} ${AKAR[rbK][1]})`} /> : <path key={i} d={d} />)}
          {!hat || hat === 'none' ? (rbK === 'sanggul' ? <ellipse cx={-66 + Math.min(0, ayun) * 0.4} cy={-944} rx={34} ry={30} /> : null) : null}
          {hat === 'caping' ? <path transform={`rotate(${90 * G.baring} 10 -960)`} d="M -150 -946 L 6 -1050 L 166 -946 C 80 -934 -66 -934 -150 -946 Z" /> : TOPI_K[hat] ? <path d={TOPI_K[hat]} fill={warnaTopi} /> : null}</g>}{wajah}</g>;
    const tongkatK = hold === 'tongkat' && G.baring < 0.5 ? (() => { const hW = ub(q1), tanam: P = G.cane ?? [hW[0] + 14, G.gy - 2];
      const tp: P = [mix(tanam[0], hW[0] + 130, G.caneLift), mix(tanam[1], hW[1] + 250, G.caneLift)]; return <Batang a={hW} b={tp} r={10} />; })() : null;
    // kaki hanya tampak di bawah kain kertas (lutut tidak menembus sisi kain)
    const kd = <defs><clipPath id={`${fid}k`}><rect x={-2000} y={G.dy + bawahRok} width={4000} height={4000} /></clipPath></defs>;
    // blur dipasang di luar skala (skala x dan y bisa beda karena fat/tall) supaya kelembutan tepi seragam
    return (<g transform={`translate(${x} ${y})`}>{defs}<g filter={flt}><g transform={`scale(${dir * s * fat} ${s * tall})`}>{kd}
      <g fill={warna}>
        {belakang && <g transform={UB}>{belakang(bus)}</g>}
        <g transform={UB}><Batang a={p2} b={q2} r={17} r2={16} />{tg(p2, q2)}</g>
        {G.kainRantai ? <g>{kk(G.k2, G.a2, G.f2)}{kk(G.k1, G.a1, G.f1)}</g>
          : <g clipPath={`url(#${fid}k)`}>{kk(G.k2, G.a2, G.f2)}{kk(G.k1, G.a1, G.f1)}</g>}
        <g transform={UB}><path d={BADAN_RAKA} fill={rinci && w ? '#2a1810' : undefined} />{rinci && (w ? <g>{hl('M -40 -800 C -16 -770 6 -740 24 -700', 2.6, 0.7)}{hl('M 52 -800 C 44 -770 34 -740 24 -700', 2.6, 0.7)}
            {[-690, -640, -590].map((yy) => <circle key={yy} cx={24 + (yy + 690) * -0.02} cy={yy} r={4} fill={HLK} opacity={0.75} />)}{hl('M -74 -520 C -20 -540 30 -540 78 -522', 2.2, 0.5)}{hl('M -62 -720 C -56 -680 -58 -640 -66 -600', 1.8, 0.4)}</g>
          : <g>{hl('M -46 -802 C -24 -786 0 -778 14 -786 C 26 -796 38 -800 52 -796', 3, 0.8)}{hl('M 14 -786 L 20 -500', 2, 0.6)}{[-750, -690, -630, -570].map((yy) => <circle key={yy} cx={16 + (yy + 786) * 0.016} cy={yy} r={3.2} fill={HLK} opacity={0.8} />)}
            {hl('M 40 -720 L 66 -720 L 66 -674 L 40 -674', 2, 0.65)}{hl('M -74 -506 C -20 -498 30 -498 72 -506', 3, 0.65)}{hl('M -62 -744 C -52 -704 -54 -664 -66 -624', 1.8, 0.45)}{hl('M 52 -772 C 64 -742 68 -714 64 -682', 1.8, 0.4)}</g>)}<g transform={`rotate(${headRot} 0 -820) translate(0 -820) scale(${kh}) translate(0 820)`}>{kepalaK}</g></g>
        {rok}
        <g transform={UB}><Batang a={p1} b={q1} r={18} r2={17} />{tg(p1, q1)}{pk}</g>
        {tongkatK}
      </g>
    </g></g></g>);
  }
  return (<g transform={`translate(${x} ${y})`}>
    {defs}<g filter={flt}><g transform={`scale(${dir * s * fat} ${s * tall})`}>
    <g fill={warna}>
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
  </g></g></g>);
};
