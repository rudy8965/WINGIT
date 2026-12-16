import React from 'react';
import type { SP } from '../tipe';
import { W, H, mix, sm, cl, sn, R, uid } from '../visual/alat';
import { Pendar, Kabur } from '../visual/cahaya';
import { GESTUR, jalankanGestur, type Pose } from '../visual/gestur';
import type { CeritaIrama } from '../irama/irama';
import type { Bingkai } from '../visual/framing';
import { KALIMAT_KENTONGAN } from './kalimat';
import { HITAM, TEPI, SU_DESA, LangitDesa, RumahPapan, Bambu, PagarBambu, Rumput, KabutRendah } from './alam';
import { POS, Kentongan, Pemukul, JamBeker, AsapRokok, KorekApi, LampuLentera } from './pos';
import { OrangK, POSE_ROKOK, POSE_PEMUKUL, type OrangKP } from './tokoh';
import { WajahLaki } from './wajah';
import { DesaBukit, JendelaWarga, PintuPalang, RumahRusmanLuar, RumahDalam, KursiKayu, DesaBakar, DALAM_L } from './rumah';
import { DuniaPos, Pandang, Sil, Kenangan, Bayang, apiPos, ts_, p_, dur_, bicara, RUSMAN, DARTO, S_ORANG, UJUNG, LAMPU_S, type Pt } from './dunia';

// VIDEO: "Kentongan Tiga Kali". Semua tokoh, tempat dan benda baru (folder kentongan/).
// Satu sumber cahaya hangat per shot: lampu minyak lentera di tiang pos ronda (sebagian besar shot), teplok di rumah
// Pak Rusman, api desa terbakar (kenangan), korek api di wajah Darto. Storyboard: /mnt/project-files/kentongan/storyboard-kentongan.md

const L0 = apiPos(0);
const KAL = KALIMAT_KENTONGAN;
/** detik di dalam shot saat suara "Tok" mulai (shot tunggal per kalimat) */
const TOK = (k: number) => (KAL[k].speech?.[0] ?? KAL[k].start) - KAL[k].start;
/** posisi berdiri Darto setelah bangkit, lelaki tua di bawah lampu */
const DARTO_B: Pt = [470, POS.tanah], LELAKI: Pt = [744, POS.tanah];

/** tokoh di dunia pos: bayangan di tanah menjauhi lampu + garis cahaya tepi dari lampu */
const Org: React.FC<{ p: OrangKP; L?: Pt; bayang?: boolean }> = ({ p, L = L0, bayang = true }) => {
  const s = p.s ?? S_ORANG;
  return (<g>
    {bayang && <Bayang x={p.x} L={L} op={0.45}><OrangK {...p} c="#000" /></Bayang>}
    <Sil L={L} c={[p.x, p.y - 500 * s]}><OrangK {...p} /></Sil>
  </g>);
};
const rus = (t: number, o: Partial<OrangKP> = {}): OrangKP => ({ x: RUSMAN[0], y: RUSMAN[1], s: S_ORANG, t, jenis: 'rusman', duduk: 1, dir: 1, pose: GESTUR.tunggu, seed: 1, ...o });
const dar = (t: number, o: Partial<OrangKP> = {}): OrangKP => ({ x: DARTO[0], y: DARTO[1], s: S_ORANG, t, jenis: 'darto', duduk: 1, dir: -1, pose: POSE_ROKOK, bawa: 'rokok', seed: 2, ...o });
const lel = (t: number, o: Partial<OrangKP> = {}): OrangKP => ({ x: LELAKI[0], y: LELAKI[1], s: S_ORANG, t, jenis: 'lelaki', dir: -1, pose: POSE_PEMUKUL, bawa: 'pemukul', seed: 3, ...o });

/** latar kabur untuk shot wajah dekat: dunia pos dari dekat, kabur dan gelap */
const LatarDekat: React.FC<{ t: number; cx?: number; cy?: number; z?: number; ayun?: number; gelap?: number }> = ({ t, cx = 560, cy = 1250, z = 2.4, ayun = 0, gelap = 0.45 }) => (<g>
  <Kabur b={12}><Pandang cx={cx} cy={cy} z={z}><DuniaPos t={t} ayun={ayun} /></Pandang></Kabur>
  <rect width={W} height={H} fill="#060304" opacity={gelap} />
</g>);
const LatarRumah: React.FC<{ t: number; gelap?: number; cx?: number }> = ({ t, gelap = 0.4, cx = 600 }) => (<g>
  <Kabur b={12}><Pandang cx={cx} cy={1200} z={1.8}><RumahDalam t={t} /></Pandang></Kabur>
  <rect width={W} height={H} fill="#060304" opacity={gelap} />
</g>);
/** vinyet tambahan shot dekat */
const Vinyet: React.FC<{ k?: number }> = ({ k = 0.85 }) => {
  const id = uid('vn');
  return (<g><defs><radialGradient id={id} cx="0.5" cy="0.45" r="0.75"><stop offset="0.45" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={k} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></g>);
};

/** belakang kepala Darto dari dekat: rambut pendek, telinga, kerah, cahaya tepi lampu di sisi kanan */
const KepalaBelakang: React.FC<{ x: number; y: number; s?: number; t: number; gemetar?: number }> = ({ x, y, s = 1, t, gemetar = 0 }) => {
  const id = uid('kb'), g = gemetar * 4 * sn(t * 31);
  return (<g transform={`translate(${x + g} ${y}) scale(${s})`}>
    <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor="#0c0806" /><stop offset="0.6" stopColor="#24160c" /><stop offset="1" stopColor="#a8683a" /></linearGradient></defs>
    {/* bahu dan kemeja */}
    <path d="M -600 900 C -560 600 -340 480 -160 440 L 170 440 C 360 480 580 600 620 900 Z" fill="#0a0809" />
    <path d="M 170 440 C 360 480 580 600 620 900" stroke={TEPI} strokeOpacity={0.45} strokeWidth={6} fill="none" />
    <path d="M -150 300 L -160 450 L 170 450 L 160 300 Z" fill={`url(#${id})`} />
    <path d="M -170 440 Q 0 480 180 440 L 190 470 Q 0 520 -180 470 Z" fill="#1a1a20" />
    {/* kepala dari belakang */}
    <path d="M -260 -60 C -270 -300 -120 -400 10 -400 C 150 -400 280 -300 266 -60 C 262 120 190 300 100 330 L -90 330 C -190 300 -258 120 -260 -60 Z" fill={`url(#${id})`} />
    {/* telinga kanan tersinari */}
    <path d="M 262 -60 C 320 -80 336 10 300 70 C 286 90 270 92 258 80 Z" fill="#6a3a1c" />
    <path d="M 270 -50 C 312 -40 316 20 290 60" stroke="#ffb070" strokeWidth={5} fill="none" opacity={0.6} />
    {/* rambut pendek: helai-helai ke bawah, cahaya tepi di kanan */}
    {Array.from({ length: 70 }, (_, i) => { const a = -Math.PI * 0.95 + (i / 69) * Math.PI * 0.9, r = 380 + 20 * R(i, 4), bx = Math.cos(a) * 270, by = -60 + Math.sin(a) * r * 0.9;
      return <path key={i} d={`M ${bx} ${by} q ${4 * sn(t + i)} 30 ${bx > 0 ? 6 : -6} ${50 + 50 * R(i, 5)}`} stroke={bx > 150 ? '#8a5a30' : '#1a120c'} strokeWidth={4} fill="none" opacity={0.85} />; })}
    <path d="M 60 -400 C 250 -340 290 -180 268 -40" stroke={TEPI} strokeOpacity={0.9} strokeWidth={10} fill="none" />
    {/* tengkuk dan helai rambut tipis */}
    {Array.from({ length: 16 }, (_, i) => <path key={`n${i}`} d={`M ${-120 + i * 16} 250 q 2 20 0 40`} stroke="#0a0604" strokeWidth={3} />)}
  </g>);
};

/** tangan tua pucat keriput menggenggam pemukul. (x, y) = genggaman, sudut = arah pemukul (0 = ke bawah) */
const TanganTua: React.FC<{ x: number; y: number; s?: number; sudut?: number; t: number; gemetar?: number; lengan?: number }> = ({ x, y, s = 1, sudut = 0, t, gemetar = 0, lengan = -40 }) => {
  const id = uid('tt'), g = gemetar * 3 * sn(t * 27);
  return (<g transform={`translate(${x + g} ${y}) rotate(${sudut}) scale(${s})`}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c6c3ac" /><stop offset="0.45" stopColor="#8e907c" /><stop offset="1" stopColor="#34362c" /></linearGradient></defs>
    {/* pemukul */}
    <Pemukul x={0} y={0} s={1.6} sudut={0} c="#1a0f08" tepi={0.7} />
    {/* lengan baju lurik dari atas */}
    <g transform={`rotate(${lengan})`}>
      <path d="M -60 -120 L 70 -120 L 90 -620 L -90 -620 Z" fill="#2a1e14" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-80 + i * 20} -600 L ${-56 + i * 15} -130`} stroke={i % 3 === 0 ? '#a88a62' : '#4a3424'} strokeWidth={i % 3 === 0 ? 6 : 4} opacity={0.7} />)}
      <path d="M -54 -60 L 56 -60 L 70 -140 L -64 -140 Z" fill={`url(#${id})`} />
      <path d="M -30 -130 q 10 30 -6 70 M 20 -136 q -8 40 6 74" stroke="#5a6a70" strokeWidth={3} fill="none" opacity={0.6} />
    </g>
    {/* punggung tangan kurus bertulang dan empat jari melingkar di depan pemukul */}
    <path d="M -76 -66 C -46 -92 58 -100 92 -62 C 100 -20 100 30 94 64 C 60 80 -30 82 -80 62 C -90 20 -88 -30 -76 -66 Z" fill={`url(#${id})`} />
    {[-50, -6, 38, 74].map((x0, i) => <path key={`u${i}`} d={`M ${x0 + 18} -78 C ${x0 + 10} -40 ${x0 + 14} -10 ${x0 + 30} 30`} stroke="#f0e8d0" strokeWidth={3} fill="none" opacity={0.18} />)}
    {[0, 1, 2, 3].map((i) => { const yy = -46 + i * 33, h = [30, 32, 30, 25][i], tip = [-70, -76, -72, -60][i]; return <g key={i}>
      <path d={`M 86 ${yy + 2} C 106 ${yy + 4} 106 ${yy + h - 2} 86 ${yy + h} L 26 ${yy + h - 1} Q 18 ${yy + h - 5} 10 ${yy + h - 1} L -30 ${yy + h - 3} Q -38 ${yy + h - 7} -44 ${yy + h - 3} L ${tip + 6} ${yy + h - 6} C ${tip - 6} ${yy + h - 8} ${tip - 8} ${yy + 6} ${tip + 4} ${yy + 4} L -44 ${yy + 3} Q -38 ${yy + 6} -30 ${yy + 2} L 10 ${yy + 1} Q 18 ${yy + 5} 26 ${yy + 1} Z`} fill={`url(#${id})`} stroke="#24251c" strokeWidth={1.4} />
      <path d={`M 26 ${yy + 1} Q 18 ${yy + 5} 10 ${yy + 1} M 84 ${yy + 3} C 98 ${yy + 4} 100 ${yy + 9} 98 ${yy + 12}`} stroke="#efd8a8" strokeWidth={2.4} fill="none" opacity={0.55} />
      {[22, -36].map((jx) => <path key={jx} d={`M ${jx} ${yy + 6} q -5 ${h / 2 - 4} 0 ${h - 10} M ${jx + 6} ${yy + 7} q -4 ${h / 2 - 5} 0 ${h - 12} M ${jx - 6} ${yy + 8} q -3 ${h / 2 - 6} 0 ${h - 14}`} stroke="#3c3c30" strokeWidth={1.3} fill="none" opacity={0.75} />)}
      <path d={`M ${tip + 12} ${yy + 6} C ${tip - 10} ${yy + 4} ${tip - 16} ${yy + h / 2} ${tip - 6} ${yy + h - 7} L ${tip + 10} ${yy + h - 9} C ${tip + 4} ${yy + h / 2} ${tip + 6} ${yy + 10} ${tip + 12} ${yy + 6} Z`} fill="#8c8462" stroke="#2e2a1e" strokeWidth={1.3} />
      <path d={`M ${tip + 8} ${yy + 8} C ${tip - 4} ${yy + 8} ${tip - 8} ${yy + h / 2} ${tip - 2} ${yy + h - 10}`} stroke="#c8bc94" strokeWidth={1.5} fill="none" opacity={0.6} />
      <path d={`M 84 ${yy + h} L -40 ${yy + h - 2}`} stroke="#121208" strokeWidth={3} opacity={0.65} />
    </g>; })}
    {/* ibu jari kurus di atas */}
    <path d="M 74 -68 C 40 -104 -30 -108 -66 -88 C -74 -84 -72 -74 -62 -74 C -30 -80 20 -76 62 -56 Z" fill={`url(#${id})`} stroke="#24251c" strokeWidth={1.4} />
    <path d="M -66 -88 C -76 -84 -74 -76 -64 -76 L -50 -80 C -54 -86 -58 -88 -66 -88 Z" fill="#8c8462" stroke="#2e2a1e" strokeWidth={1.2} />
    <path d="M 60 -84 C 20 -100 -30 -102 -60 -90" stroke="#efd8a8" strokeWidth={2.4} fill="none" opacity={0.5} />
    {/* urat dan bintik tua */}
    <path d="M 88 -50 q -30 14 -46 50 M 92 -10 q -20 10 -30 40" stroke="#4a6066" strokeWidth={3} fill="none" opacity={0.45} />
    {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-20 + 90 * R(i, 3)} cy={-80 + 26 * R(i, 4)} rx={2 + 3 * R(i, 5)} ry={2 + 2 * R(i, 6)} fill="#5a4a30" opacity={0.45} />)}
  </g>);
};

/** jalan desa dilihat dari samping, rumah-rumah bergeser (kamera ikut Darto berlari) */
/** langit jalan: biru bulan, bukan jingga */
const SU_JALAN = { ...SU_DESA, layar: ['#8a7e96', '#3a3652', '#0c0e18'] as [string, string, string] };
const JalanSamping: React.FC<{ t: number; off: number; children?: React.ReactNode }> = ({ t, off, children }) => {
  const L: Pt = [540, 1100];
  return (<g>
    <LangitDesa t={t} lx={L[0]} ly={L[1]} r={1500} su={SU_JALAN} bulan={[300, 420, 40]} awan={0.45} bintang={0.6} seed={12} />
    {Array.from({ length: 6 }, (_, i) => { const x = ((i * 300 + off * 0.4) % 1800 + 1800) % 1800 - 360; return <RumahPapan key={`j${i}`} x={x} y={1360} s={0.3} t={t} c="#1a1216" seed={i + 20} cahaya={0} tutup={1} tepiOp={0.1} />; })}
    <KabutRendah y={1380} t={t} op={0.5} c="#9a8e98" tebal={120} seed={6} />
    {Array.from({ length: 4 }, (_, i) => { const x = ((i * 520 + off) % 2080 + 2080) % 2080 - 500; return <g key={`r${i}`}>
      <RumahPapan x={x} y={1560} s={0.72} t={t} c="#0e090b" seed={i + 2} cahaya={0} tutup={1} tepiOp={0.2} />
      <Bambu x={x + 300} y={1560} s={0.6} t={t} c="#0a0708" n={5} seed={i + 9} condong={0.2} /></g>; })}
    <PagarBambu x0={-60} x1={1140} y={1610} h={70} c="#0a0708" t={t} />
    <rect x={-50} y={1600} width={W + 100} height={H} fill="#1c120e" />
    {Array.from({ length: 14 }, (_, i) => { const x = ((i * 160 + off * 1.6) % 2240 + 2240) % 2240 - 200; return <ellipse key={`k${i}`} cx={x} cy={1700 + 120 * R(i, 3)} rx={20 + 30 * R(i, 4)} ry={6} fill="#060302" opacity={0.7} />; })}
    {children}
    {Array.from({ length: 8 }, (_, i) => { const x = ((i * 300 + off * 2.4) % 2400 + 2400) % 2400 - 300; return <Rumput key={`d${i}`} x0={x} x1={x + 160} y={1940} h={260} n={10} c="#040203" t={t} seed={i} />; })}
  </g>);
};

// =====================================================================================
// SHOT
// =====================================================================================
/** 1. ECU kentongan kayu tergantung dalam gelap, lampu minyak di sampingnya (judul) */
const S1: React.FC<SP> = ({ t }) => (<Pandang cx={612} cy={1200} z={4.2}><DuniaPos t={t} /></Pandang>);
/** 2. ESW desa dari bukit */
const S2: React.FC<SP> = ({ t }) => <DesaBukit t={t} />;
/** 3. WS gapura dan rumah warga: daun jendela menutup, cahaya meredup */
const S3: React.FC<SP> = ({ t, o }) => <JendelaWarga t={t} tutup={sm(cl(ts_(o) / (dur_(o) * 0.8)))} redup={sm(cl((ts_(o) - 0.6) / 1.4))} />;
/** 4. MS pos ronda kosong: kentongan dan pemukul di tiang */
const S4: React.FC<SP> = ({ t }) => (<Pandang cx={540} cy={1260} z={2.3}><DuniaPos t={t} /></Pandang>);
/** 5. SISIP tangan memasang palang pintu, cahaya luar meredup */
const S5: React.FC<SP> = ({ t, o }) => <PintuPalang t={t} palang={sm(cl(ts_(o) / 1.2))} redup={sm(cl((ts_(o) - 1) / 1))} />;
/** 6. FS Darto dan Pak Rusman duduk di bale-bale */
const S6: React.FC<SP> = ({ t }) => (<Pandang cx={430} cy={1320} z={1.9}><DuniaPos t={t} dalam={<g><Org p={rus(t)} /><Org p={dar(t, { bawa: null, pose: GESTUR.tunggu })} /></g>} /></Pandang>);
/** 7. MCU Darto, menoleh pelan */
const S7: React.FC<SP> = ({ t, o }) => (<g><LatarDekat t={t} cx={300} cy={1280} gelap={0.28} /><Pendar x={860} y={760} r={640} t={t} op={0.7} />
  <WajahLaki jenis="darto" x={560} y={980} s={0.78} t={t} lampu={1} lirik={mix(-0.6, 0.5, sm(p_(o)))} seed={2} /><Vinyet /></g>);
/** 8. Dari belakang Darto: jalan desa yang asing berkabut */
const S8: React.FC<SP> = ({ t }) => (<g>
  <Pandang cx={820} cy={1320} z={2.1}><DuniaPos t={t} kabut={0.6} /></Pandang>
  <g transform="translate(0 0)"><Sil L={[1080, 400]} c={[300, 1400]}><OrangK x={580} y={2080} s={1.3} t={t} jenis="darto" duduk={1} dir={1} noleh={1} pose={GESTUR.tunggu} c="#050304" seed={2} /></Sil></g>
  <Vinyet k={0.6} />
</g>);
/** 9. Dari bahu Pak Rusman: Darto bertanya */
const S9: React.FC<SP> = ({ t, o }) => {
  const ps = jalankanGestur([[0, 'tunggu'], [0.4, 'tanya']], ts_(o), { seed: 2 });
  return (<g>
    <Pandang cx={420} cy={1380} z={3.1}><DuniaPos t={t} dalam={<Org p={dar(t, { bawa: null, pose: ps, angguk: -4 })} />} /></Pandang>
    <Sil L={[1080, 500]} c={[100, 1400]}><OrangK x={490} y={2160} s={1.4} t={t} jenis="rusman" duduk={1} dir={1} noleh={0.75} pose={GESTUR.tunggu} c="#040303" seed={1} /></Sil>
    <Vinyet k={0.6} />
  </g>);
};
/** 10. ECU korek api menyala di depan wajah Darto, rokok di bibir */
const S10: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), n = sm(cl((ts - 0.2) / 0.3)), tarik = sm(cl((ts - 0.9) / 0.6));
  return (<g>
    <rect width={W} height={H} fill="#070405" />
    <g transform="translate(-120 40)"><WajahLaki jenis="darto" x={540} y={940} s={1.25} t={t} lampu={1} rokok={1} pejam={0.35} terang={0.4 + 0.9 * n} seed={2} /></g>
    <KorekApi x={mix(980, 900, tarik)} y={1150} s={1.6} t={t} nyala={n * (1 - 0.3 * tarik)} seed={4} />
    {tarik > 0 && <AsapRokok x={760} y={1040} s={1.6} t={t} op={0.5 * tarik} />}
    <Vinyet />
  </g>);
};
/** 11. CU Pak Rusman diam, mata ke jalan */
const S11: React.FC<SP> = ({ t, o }) => (<g><LatarDekat t={t} cx={700} cy={1300} />
  <WajahLaki jenis="rusman" x={520} y={960} s={0.95} t={t} lampu={1} lirik={0.7} kedipan seed={1} /><Vinyet /></g>);
/** 12. POV jalan desa gelap berkabut, beringin di ujung */
const S12: React.FC<SP> = ({ t }) => (<g><Pandang cx={UJUNG[0]} cy={UJUNG[1] - 40} z={3.4}><DuniaPos t={t} kabut={0.75} /></Pandang><Vinyet k={0.7} /></g>);
/** 13. MCU Pak Rusman bicara, telunjuk mengacung */
const S13: React.FC<SP> = ({ t, o }) => {
  const ps = jalankanGestur([[0, 'tunggu'], [0.5, 'ancam']], ts_(o), { seed: 1, bicara: [[0.1, dur_(o)]] });
  return (<Pandang cx={250} cy={1370} z={3.6}><DuniaPos t={t} dalam={<g><Org p={rus(t, { pose: ps, condong: 6 })} /><Org p={dar(t)} /></g>} /></Pandang>);
};
/** 14. SISIP pemukul di paku bergoyang sendiri */
const S14: React.FC<SP> = ({ t, o }) => (<Pandang cx={600} cy={1190} z={5}><DuniaPos t={t} pemukul={14 * sn(t * 2.6) * mix(0.3, 1, sm(p_(o)))} /></Pandang>);
/** 15. MS Darto tertawa kecil, asap rokok */
const S15: React.FC<SP> = ({ t, o }) => {
  const k = 4 * Math.abs(sn(t * 9)) * cl(1 - p_(o) * 0.8);
  return (<Pandang cx={420} cy={1420} z={3.4}><DuniaPos t={t} dalam={<g><Org p={rus(t)} /><Org p={dar(t, { angguk: -6 - k })} />
    <AsapRokok x={DARTO[0] - 70} y={1270} s={0.5} t={t} op={0.6} /></g>} /></Pandang>);
};
/** 16. MS dua: Darto mengibaskan tangan, Pak Rusman diam */
const S16: React.FC<SP> = ({ t, o }) => {
  const ps = jalankanGestur([[0, POSE_ROKOK], [0.3, 'jelaskan'], [1.4, POSE_ROKOK]], ts_(o), { seed: 2, bicara: [[0.1, dur_(o)]] });
  return (<Pandang cx={330} cy={1400} z={2.7}><DuniaPos t={t} dalam={<g><Org p={rus(t, { angguk: 6 })} /><Org p={dar(t, { pose: ps })} /></g>} /></Pandang>);
};
/** 17. SISIP jam beker pukul dua */
const S17: React.FC<SP> = ({ t }) => (<Pandang cx={POS.baleKanan - 70} cy={POS.bale - 36} z={7}><DuniaPos t={t} jam={[2, 0]} /></Pandang>);
/** 18. FS ikut: Pak Rusman berdiri dan berjalan pergi ke kiri, Darto tinggal */
const S18: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), bangun = sm(cl(ts / 0.8)), jalan = Math.max(0, ts - 0.8), x = RUSMAN[0] - jalan * 120, cx = mix(360, 200, sm(cl(jalan / 2.5)));
  return (<Pandang cx={cx} cy={1350} z={1.8}><DuniaPos t={t} jam={[2, 0]} dalam={<g>
    <Org p={dar(t, { dir: 1 })} />
    <Org p={rus(t, { x, duduk: 1 - bangun, dir: -1, jarak: jalan * 120, henti: jalan > 0 ? 0 : 1, pose: GESTUR.diam, bawa: null })} />
  </g>} /></Pandang>);
};
/** 19. ESW pos kecil sendirian di tepi jalan */
const S19: React.FC<SP> = ({ t }) => (<Pandang cx={560} cy={1000} z={1.02}><DuniaPos t={t} jam={[2, 5]} dalam={<Org p={dar(t, { dir: 1 })} />} /></Pandang>);
/** 20. ECU lampu minyak berayun pelan, api berkedip */
const S20: React.FC<SP> = ({ t }) => { const ay = 7 * sn(t * 1.3); return (<Pandang cx={662} cy={1186} z={6.4}><DuniaPos t={t} ayun={ay} L={apiPos(ay)} /></Pandang>); };
/** 21. WS ujung jalan berkabut, kosong (hening sebelum bunyi) */
const S21: React.FC<SP> = ({ t }) => (<g><Pandang cx={UJUNG[0] - 60} cy={UJUNG[1]} z={2.7}><DuniaPos t={t} kabut={0.85} /></Pandang><Vinyet k={0.75} /></g>);
/** 22. Tok pertama: MS Darto membeku, rokok berhenti di depan bibir */
const S22: React.FC<SP> = ({ t, o }) => {
  const kaku = ts_(o) > TOK(17) ? 1 : 0;
  return (<Pandang cx={420} cy={1400} z={3}><DuniaPos t={t} dalam={<Org p={dar(t, { dir: 1, angguk: -4 * kaku, gemetar: 0.3 * kaku })} />} /></Pandang>);
};
/** 23. CU Darto menoleh ke ujung jalan */
const S23: React.FC<SP> = ({ t, o }) => {
  const u = sm(cl(ts_(o) / 0.7));
  return (<g><LatarDekat t={t} cx={800} cy={1300} />
    <g transform={`translate(${mix(-60, 40, u)} 0)`}><WajahLaki jenis="darto" x={540} y={960} s={0.95} t={t} lampu={1} lirik={mix(-0.8, 1, u)} keringat={0.3} seed={2} /></g><Vinyet /></g>);
};
/** 24. POV jalan kosong, kabut (tahan) */
const S24: React.FC<SP> = ({ t }) => (<g><Pandang cx={UJUNG[0] - 140} cy={UJUNG[1] + 40} z={2.2}><DuniaPos t={t} kabut={0.8} /></Pandang><Vinyet k={0.7} /></g>);
/** 25. Tok kedua: WS rendah dari rumput tepi jalan ke arah pos, bunyi lebih dekat */
const S25: React.FC<SP> = ({ t }) => (<g>
  <Pandang cx={520} cy={1450} z={1.8}><DuniaPos t={t} kabut={0.7} dalam={<Org p={dar(t, { dir: 1 })} />} /></Pandang>
  <Rumput x0={-80} x1={1160} y={2000} h={420} n={34} c="#030202" t={t} seed={12} />
  <Vinyet k={0.6} />
</g>);
/** 26. Daun pisang dekat pos bergoyang */
const S26: React.FC<SP> = ({ t }) => (<g><Pandang cx={1010} cy={1330} z={2.5}><DuniaPos t={t} /></Pandang><Vinyet k={0.6} /></g>);
/** 27. Darto bangkit, rokok jatuh ke tanah */
const S27: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), b = sm(cl(ts / 0.7)), jt = cl((ts - 0.15) / 0.5), ry = mix(1290, POS.tanah - 6, jt * jt);
  return (<Pandang cx={430} cy={1440} z={2.7}><DuniaPos t={t} dalam={<g>
    <Org p={dar(t, { dir: 1, duduk: 1 - b, bawa: null, pose: GESTUR.diam, condong: 8 * (1 - b) })} />
    <g transform={`translate(${DARTO[0] + 50 + 30 * jt} ${ry}) rotate(${jt * 300})`}><rect x={-14} y={-3} width={28} height={6} fill="#e8e0d2" /><rect x={12} y={-3} width={5} height={6} fill="#ff5a1e" /></g>
    {jt >= 1 && <Pendar x={DARTO[0] + 80} y={POS.tanah - 6} r={30} c="#ff7a30" t={t} op={0.7} />}
  </g>} /></Pandang>);
};
/** 28. MS Darto berdiri di samping kentongan yang diam */
const S28: React.FC<SP> = ({ t, o }) => (<Pandang cx={530} cy={1300} z={2.9}><DuniaPos t={t} kentongan={{ ayun: 0 }} pemukul={0} dalam={<Org p={dar(t, { x: DARTO_B[0], duduk: 0, dir: -1, bawa: null, pose: GESTUR.pelukDiri, angguk: -8 })} />} /></Pandang>);
/** 29. ECU kentongan tergantung diam */
const S29: React.FC<SP> = ({ t }) => (<Pandang cx={560} cy={1196} z={5.6}><DuniaPos t={t} kentongan={{ ayun: 0 }} pemukul={0} /></Pandang>);
/** 30. CU mata Darto melirik ke kiri-kanan, keringat (hening) */
const S30: React.FC<SP> = ({ t, o }) => (<g><LatarDekat t={t} cx={300} cy={1300} gelap={0.55} />
  <WajahLaki jenis="darto" x={540} y={900} s={1.2} t={t} lampu={1} lirik={Math.sign(sn(t * 1.7)) * 0.9} keringat={0.8} seed={2} /><Vinyet k={0.9} /></g>);
/** 31. Tok ketiga, KEJUT: belakang kepala Darto, bunyi tepat di telinga */
const S31: React.FC<SP> = ({ t, o }) => {
  const k = ts_(o) > TOK(25) ? 1 : 0;
  return (<g><LatarDekat t={t} cx={250} cy={1250} z={3} gelap={0.34} /><Pendar x={940} y={620} r={700} t={t} op={0.8} />
    <KepalaBelakang x={560} y={980} s={1.25} t={t} gemetar={k} /><Vinyet k={0.9} /></g>);
};
/** 32. MCU dari belakang Darto: gelap di balik bahu, cahaya lampu bergeser (tahan) */
const S32: React.FC<SP> = ({ t }) => { const ay = 3 * sn(t * 0.8); return (<g><LatarDekat t={t} cx={680} cy={1250} z={2.6} ayun={ay} gelap={0.4} />
  <KepalaBelakang x={380} y={1250} s={0.85} t={t} gemetar={0.5} /><Vinyet k={0.85} /></g>); };
/** 33. MS Darto membalikkan badan pelan (hening) */
const S33: React.FC<SP> = ({ t, o }) => {
  const u = sm(p_(o)), dir: 1 | -1 = u < 0.5 ? -1 : 1, nol = u < 0.5 ? u * 2 : (1 - u) * 2;
  return (<Pandang cx={500} cy={1330} z={2.6}><DuniaPos t={t} pemukul={null} dalam={<Org p={dar(t, { x: DARTO_B[0], duduk: 0, dir, noleh: nol, bawa: null, pose: GESTUR.pelukDiri })} />} /></Pandang>);
};
/** 34. KEJUT: lelaki tua berbaju lurik berdiri di bawah lampu */
const S34: React.FC<SP> = ({ t }) => (<Pandang cx={600} cy={1320} z={1.9}><DuniaPos t={t} pemukul={null} dalam={<g>
  <Org p={dar(t, { x: DARTO_B[0], duduk: 0, dir: 1, bawa: null, pose: GESTUR.kaget, gemetar: 0.6 })} />
  <Org p={lel(t)} />
</g>} /></Pandang>);
/** 35. FS lelaki tua: kamera naik dari kaki ke wajah, baju lurik */
const S35: React.FC<SP> = ({ t, o }) => (<Pandang cx={LELAKI[0] - 30} cy={mix(1500, 1340, sm(p_(o)))} z={3.4}><DuniaPos t={t} pemukul={null} dalam={<Org p={lel(t)} />} /></Pandang>);
/** 36. CU wajah pucat, cahaya lampu dari atas */
const S36: React.FC<SP> = ({ t, o }) => (<g><LatarDekat t={t} cx={760} cy={1200} z={2.8} gelap={0.6} />
  <WajahLaki jenis="lelaki" x={540} y={980} s={0.95} t={t} lampu={-1} cekung={0.2} kedipan={false} seed={3} /><Vinyet k={0.9} /></g>);
/** 37. ECU mata cekung */
const S37: React.FC<SP> = ({ t, o }) => (<g><rect width={W} height={H} fill="#050304" />
  <WajahLaki jenis="lelaki" x={700} y={1180} s={mix(2.3, 2.5, p_(o))} t={t} lampu={-1} cekung={1} kedipan={false} seed={3} /><Vinyet k={0.95} /></g>);
/** 38. SISIP tangan keriput memegang pemukul */
const S38: React.FC<SP> = ({ t, o }) => (<g><LatarDekat t={t} cx={720} cy={1350} z={3.2} gelap={0.55} />
  <TanganTua x={540} y={mix(980, 940, p_(o))} s={1.5} sudut={-8} t={t} gemetar={0.4} /><Vinyet k={0.85} /></g>);
/** 39. MS Darto berhadapan dengan lelaki tua yang memegang pemukul */
const S39: React.FC<SP> = ({ t }) => (<Pandang cx={610} cy={1360} z={2.6}><DuniaPos t={t} pemukul={null} dalam={<g>
  <Org p={dar(t, { x: DARTO_B[0], duduk: 0, dir: 1, bawa: null, pose: GESTUR.pelukDiri, gemetar: 0.5 })} /><Org p={lel(t)} /></g>} /></Pandang>);
/** 40. CU lelaki tua bicara pelan */
const S40: React.FC<SP> = ({ t, o }) => (<g><LatarDekat t={t} cx={760} cy={1220} z={2.6} gelap={0.6} />
  <WajahLaki jenis="lelaki" x={560} y={960} s={1.05} t={t} lampu={-1} cekung={0.4} mulut={bicara(o, 3) * 0.6} senyum={0.1} kedipan={false} seed={3} /><Vinyet k={0.9} /></g>);
/** 41. Dari bahu lelaki tua: Darto pucat di depannya */
const S41: React.FC<SP> = ({ t }) => (<g>
  <Pandang cx={470} cy={1350} z={3.3}><DuniaPos t={t} pemukul={null} dalam={<Org p={dar(t, { x: DARTO_B[0], duduk: 0, dir: 1, bawa: null, pose: GESTUR.tutupMulut, gemetar: 0.7 })} />} /></Pandang>
  <Sil L={[300, 300]} c={[1000, 1400]}><OrangK x={1060} y={2700} s={2.2} t={t} jenis="lelaki" dir={-1} noleh={0.8} pose={POSE_PEMUKUL} c="#040303" seed={3} /></Sil>
  <Vinyet k={0.6} />
</g>);
/** 42. FS Darto mundur sampai punggungnya menabrak tiang kiri */
const TABRAK = 2.1;
const S42: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl(ts / TABRAK)), x = mix(DARTO_B[0], POS.kiri + 46, u);
  return (<Pandang cx={430} cy={1330} z={1.9}><DuniaPos t={t} pemukul={null} ayun={ts > TABRAK ? 10 * Math.exp(-(ts - TABRAK) * 1.5) * sn((ts - TABRAK) * 8) : 0} dalam={<g>
    <Org p={dar(t, { x, duduk: 0, dir: 1, bawa: null, jarak: -u * 340, henti: u < 1 ? 0 : 1, pose: GESTUR.larang, gemetar: 0.6, condong: -6 })} /><Org p={lel(t)} /></g>} /></Pandang>);
};
/** 43. SISIP lampu berayun keras setelah tiang tertabrak */
const S43: React.FC<SP> = ({ t, o }) => { const ay = 16 * Math.exp(-ts_(o) * 0.9) * sn(ts_(o) * 6); return (<Pandang cx={676} cy={1180} z={4.6}><DuniaPos t={t} ayun={ay} L={apiPos(ay)} pemukul={null} /></Pandang>); };
/** 44. CU Darto gemetar di tiang: "Bapak... siapa?" */
const S44: React.FC<SP> = ({ t, o }) => (<g><LatarDekat t={t} cx={160} cy={1250} z={2.8} gelap={0.55} />
  <g transform={`translate(${3 * sn(t * 29)} ${2 * sn(t * 23)})`}><WajahLaki jenis="darto" x={540} y={960} s={1} t={t} lampu={1} lirik={0.8} mulut={bicara(o, 2) * 0.7} keringat={1} terang={0.75} seed={2} /></g><Vinyet k={0.9} /></g>);
/** 45. CU lelaki tua tersenyum, senyum melebar (tahan) */
const S45: React.FC<SP> = ({ t, o }) => (<g><LatarDekat t={t} cx={760} cy={1220} z={2.6} gelap={0.65} />
  <WajahLaki jenis="lelaki" x={540} y={930} s={mix(1.05, 1.15, p_(o))} t={t} lampu={-1} cekung={mix(0.4, 0.9, p_(o))} senyum={sm(cl(ts_(o) / 1.2))} seram={mix(0.35, 0.7, p_(o))} kedipan={false} seed={3} /><Vinyet k={0.95} /></g>);
/** 46. MCU lelaki tua menunjuk pos, berbicara */
const S46: React.FC<SP> = ({ t, o }) => {
  const ps = jalankanGestur([[0, POSE_PEMUKUL], [0.5, 'tunjuk']], ts_(o), { seed: 3, bicara: [[0.1, dur_(o)]] });
  return (<Pandang cx={700} cy={1370} z={3.4}><DuniaPos t={t} pemukul={null} dalam={<Org p={lel(t, { pose: ps })} />} /></Pandang>);
};
/** 47. KENANGAN: desa terbakar tiga puluh tahun lalu */
const S47: React.FC<SP> = ({ t }) => <Kenangan panas={1}><DesaBakar t={t} /></Kenangan>;
/** 48. WS ikut: Darto berlari di jalan desa yang gelap */
const S48: React.FC<SP> = ({ t, o }) => { const ts = ts_(o); return (<g transform="translate(0 -230)"><JalanSamping t={t} off={ts * 520}>
  <Sil L={[540, 1100]} c={[540, 1400]}><OrangK x={540} y={1640} s={0.56} t={t} jenis="darto" dir={-1} lari={1} henti={0} jarak={ts * 520} pose={GESTUR.diam} seed={2} /></Sil>
</JalanSamping></g>); };
/** 49. MS Darto berlari, terengah */
const S49: React.FC<SP> = ({ t, o }) => { const ts = ts_(o); return (<Pandang cx={540} cy={1460} z={2.4}><JalanSamping t={t} off={ts * 520 + 900}>
  <Sil L={[540, 1100]} c={[540, 1500]}><OrangK x={540} y={1640} s={0.38} t={t} jenis="darto" dir={-1} lari={1} henti={0} jarak={ts * 520} pose={GESTUR.diam} seed={2} /></Sil>
</JalanSamping></Pandang>); };
/** 50. WS rumah Pak Rusman, pintu terbuka, cahaya teplok tumpah; Darto berhenti di halaman */
const S50: React.FC<SP> = ({ t, o }) => { const ts = ts_(o), u = sm(cl(ts / 1)); return (<g><RumahRusmanLuar t={t} /><Pendar x={540} y={1360} r={560} t={t} op={0.55} />
  <Sil L={[540, 1300]} c={[mix(140, 330, u), 1400]}><OrangK x={mix(140, 330, u)} y={1560} s={0.4} t={t} jenis="darto" dir={1} lari={1 - u} henti={u} jarak={u * 200} pose={GESTUR.diam} condong={8} seed={2} /></Sil></g>); };
/** 51. FS Pak Rusman duduk di kursi, menghadap pintu */
const RusmanKursi: React.FC<{ t: number; o?: Partial<OrangKP> }> = ({ t, o = {} }) => (<g>
  <KursiKayu x={600} y={1560} s={0.34} />
  <Sil L={DALAM_L} c={[600, 1400]}><OrangK x={600} y={1560} s={0.42} t={t} jenis="rusman" duduk={1} kursi={40} dir={-1} pose={GESTUR.tunggu} seed={1} {...o} /></Sil>
</g>);
const S51: React.FC<SP> = ({ t }) => (<Pandang cx={540} cy={1250} z={1.5}><RumahDalam t={t} tokoh={<RusmanKursi t={t} />} /></Pandang>);
/** 52. CU wajah Pak Rusman pucat */
const S52: React.FC<SP> = ({ t }) => (<g><LatarRumah t={t} />
  <WajahLaki jenis="rusman" x={540} y={980} s={1} t={t} lampu={1} pucat={0.55} keringat={0.6} lirik={-0.5} seed={1} /><Vinyet /></g>);
/** 53. Dari bahu Pak Rusman ke Darto di ambang pintu: "Kamu dengar tiga kali?" */
const S53: React.FC<SP> = ({ t, o }) => (<g>
  <Pandang cx={360} cy={1230} z={1.6}><RumahDalam t={t} pintu={<Sil L={DALAM_L} c={[270, 1300]}><OrangK x={270} y={1560} s={0.42} t={t} jenis="darto" dir={1} pose={GESTUR.pelukDiri} gemetar={0.5} condong={10} seed={2} /></Sil>} /></Pandang>
  <Sil L={[1080, 700]} c={[960, 1400]}><OrangK x={580} y={2160} s={1.4} t={t} jenis="rusman" duduk={1} dir={-1} noleh={0.75} pose={GESTUR.tunggu} c="#040303" seed={1} /></Sil>
  <Pendar x={330} y={1180} r={520} t={t} op={0.6} />
  <Vinyet k={0.45} />
</g>);
/** 54. CU mata Pak Rusman naik ke Darto */
const S54: React.FC<SP> = ({ t, o }) => (<g><LatarRumah t={t} cx={800} />
  <WajahLaki jenis="rusman" x={560} y={940} s={1.15} t={t} lampu={1} pucat={0.55} pejam={mix(0.55, 0, sm(cl(ts_(o) / 0.6)))} lirik={-0.7} seed={1} /><Vinyet k={0.9} /></g>);
/** 55. MCU Darto terengah, mengangguk */
const S55: React.FC<SP> = ({ t, o }) => { const ang = 22 * Math.max(0, sn(ts_(o) * 5)) * cl(1 - p_(o)); return (<g><LatarRumah t={t} cx={300} gelap={0.28} /><Pendar x={860} y={780} r={620} t={t} op={0.7} />
  <g transform={`translate(0 ${ang}) rotate(${ang * 0.15} 540 1300)`}><WajahLaki jenis="darto" x={540} y={1000} s={0.8} t={t} lampu={1} keringat={1} mulut={0.15 + 0.1 * sn(t * 8)} terang={0.8} seed={2} /></g><Vinyet /></g>); };
/** 56. MS Pak Rusman menunduk (tahan) */
const S56: React.FC<SP> = ({ t, o }) => (<Pandang cx={600} cy={1360} z={2.6}><RumahDalam t={t} tokoh={<RusmanKursi t={t} o={{ angguk: 24 * sm(cl(ts_(o) / 1)) }} />} /></Pandang>);
/** 57. KENANGAN: penjaga ronda lama duduk sendirian di pos */
const S57: React.FC<SP> = ({ t }) => (<Kenangan><Pandang cx={480} cy={1320} z={1.9}><DuniaPos t={t} jam={[2, 0]} dalam={<Org p={{ x: DARTO[0], y: DARTO[1], s: S_ORANG, t, jenis: 'penjaga', duduk: 1, dir: 1, pose: GESTUR.tunggu, seed: 5 }} />} /></Pandang></Kenangan>);
/** 58. KENANGAN: penjaga lama menoleh ke ujung jalan */
const S58: React.FC<SP> = ({ t, o }) => (<Kenangan><Pandang cx={420} cy={1400} z={3}><DuniaPos t={t} jam={[2, 0]} dalam={<Org p={{ x: DARTO[0], y: DARTO[1], s: S_ORANG, t, jenis: 'penjaga', duduk: 1, dir: 1, noleh: 0, angguk: -6, pose: GESTUR.pelukDiri, gemetar: sm(p_(o)) * 0.6, seed: 5 }} />} /></Pandang></Kenangan>);
/** 59. KENANGAN: pos kosong, pemukul jatuh di tanah, lampu berayun */
const S59: React.FC<SP> = ({ t }) => { const ay = 5 * sn(t * 1.1); return (<Kenangan><Pandang cx={480} cy={1380} z={2.2}><DuniaPos t={t} ayun={ay} L={apiPos(ay)} pemukul={null} jam={[2, 0]} dalam={<Pemukul x={430} y={POS.tanah - 14} s={0.6} sudut={-78} />} /></Pandang></Kenangan>); };
/** 60. ESW desa dari atas, cahaya pos di kejauhan (hening) */
const S60: React.FC<SP> = ({ t }) => <DesaBukit t={t} jendela={0.25} />;
/** 61. Tok: ECU tangan pucat memukul kentongan */
const Pukul: React.FC<{ t: number; ts: number; tok: number; s?: number; x?: number; y?: number }> = ({ t, ts, tok, s = 1, x = 540, y = 960 }) => {
  const d = ts - tok, sudut = d < -0.25 ? -60 : d < 0 ? mix(-60, 10, sm((d + 0.25) / 0.25)) : mix(10, -30, sm(cl(d / 0.5)));
  return (<g>
    <Kentongan x={x + 40 * s} y={y - 700 * s} s={3.2 * s} t={t} getar={d > 0 ? Math.exp(-d * 4) : 0} lx={x - 600} ly={y - 600} />
    <TanganTua x={x + 460 * s} y={y - 440 * s} s={1.3 * s} sudut={sudut + 60} t={t} lengan={-60} />
  </g>);
};
const S61: React.FC<SP> = ({ t, o }) => (<g><LatarDekat t={t} cx={560} cy={1150} z={3.4} gelap={0.38} /><Pendar x={300} y={900} r={620} t={t} op={0.75} /><Pukul t={t} ts={ts_(o)} tok={TOK(47)} /><Vinyet k={0.9} /></g>);
/** 62. Tok: MS Darto dan Pak Rusman menatap pintu (tahan) */
const S62: React.FC<SP> = ({ t, o }) => {
  const k = ts_(o) > TOK(48) ? 1 : 0;
  return (<Pandang cx={480} cy={1340} z={2.2}><RumahDalam t={t} tokoh={<g>
    <RusmanKursi t={t} o={{ angguk: -4, gemetar: 0.4 * k }} />
    <Sil L={DALAM_L} c={[500, 1300]}><OrangK x={500} y={1560} s={0.42} t={t} jenis="darto" dir={-1} pose={GESTUR.tutupMulut} gemetar={0.6} angguk={-4} seed={2} /></Sil>
  </g>} /></Pandang>);
};
/** 63. Tok: WS pos ronda, lelaki tua di samping kentongan memukul, lampu padam (ekor) */
const S63: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), d = ts - TOK(49), padam = sm(cl((d - 0.6) / 0.5));
  const sudut = d < -0.25 ? -70 : d < 0 ? mix(-70, 10, sm((d + 0.25) / 0.25)) : mix(10, -60, sm(cl(d / 0.6)));
  return (<Pandang cx={540} cy={1260} z={mix(1.6, 1.45, sm(p_(o)))}><DuniaPos t={t} padam={padam} pemukul={null} kentongan={{ getar: d > 0 ? Math.exp(-d * 4) : 0, ayun: 0 }} dalam={
    <Org p={lel(t, { x: POS.kentongan[0] + 120, dir: -1, sudutPemukul: sudut })} />} /></Pandang>);
};

// ---------------- daftar shot, irama dan gerak kamera ----------------
type G = NonNullable<CeritaIrama['shots'][number]['gerak']>;
const dr = (x: number, y: number, z = 0.07): G => [{ jenis: 'dorong', ke: [x, y], z }];
const md = (x: number, y: number, z = 0.08): G => [{ jenis: 'mundur', dari: [x, y], z }];
const gg = (k = 0.5): G => [{ jenis: 'genggam', kuat: k }];
const SHOTS_KENTONGAN: CeritaIrama['shots'] = [
  { k: 0, set: 's1', cam: 'ECU DORONG', isi: 'Kentongan tergantung dalam gelap, lampu minyak di sampingnya', gerak: dr(560, 1000, 0.08) },
  { k: 1, b: 1.2, set: 's2', cam: 'ESW MUNDUR', isi: 'Desa Wonokerto dari bukit, cahaya pos ronda di tengah', gerak: md(560, 1260, 0.1) },
  { k: 1, b: 0.8, set: 's3', cam: 'WS GESER', isi: 'Gapura desa, daun jendela warga menutup', gerak: [{ jenis: 'geser', dx: -40 }] },
  { k: 2, b: 1.1, set: 's4', cam: 'MS DORONG', isi: 'Pos ronda kosong: kentongan dan pemukul', gerak: dr(560, 1000, 0.07) },
  { k: 2, b: 0.9, set: 's5', cam: 'SISIP', isi: 'Tangan memasang palang pintu, cahaya luar meredup', gerak: gg(0.3) },
  { k: 3, set: 's6', cam: 'FS GESER', isi: 'Darto dan Pak Rusman duduk di bale-bale', gerak: [{ jenis: 'geser', dx: 40 }] },
  { k: 4, set: 's7', cam: 'MCU DORONG', isi: 'Darto, menoleh pelan', gerak: dr(560, 960, 0.06) },
  { k: 5, set: 's8', cam: 'BELAKANG DORONG', isi: 'Dari belakang Darto: jalan desa asing berkabut', gerak: dr(820, 1100, 0.07) },
  { k: 6, set: 's9', cam: 'BAHU', isi: 'Dari bahu Pak Rusman: Darto bertanya', gerak: gg(0.5) },
  { k: 7, set: 's10', cam: 'ECU DORONG', isi: 'Korek api menyala di depan wajah Darto', gerak: dr(700, 1100, 0.07) },
  { k: 8, set: 's11', cam: 'CU TAHAN', isi: 'Pak Rusman diam, mata ke jalan', tahan: 0.6, gerak: dr(560, 940, 0.05) },
  { k: 9, set: 's12', cam: 'POV DORONG', isi: 'Jalan gelap berkabut, beringin di ujung', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.08, ease: 'lin' }] },
  { k: 10, b: 1.2, set: 's13', cam: 'MCU', isi: 'Pak Rusman bicara, telunjuk mengacung', gerak: dr(400, 900, 0.05) },
  { k: 10, b: 0.8, set: 's14', cam: 'SISIP', isi: 'Pemukul di paku bergoyang sendiri', gerak: dr(540, 900, 0.06) },
  { k: 11, set: 's15', cam: 'MS GENGGAM', isi: 'Darto tertawa kecil, asap rokok', gerak: gg(0.5) },
  { k: 12, set: 's16', cam: 'MS DUA', isi: 'Darto mengibaskan tangan, Pak Rusman diam', gerak: gg(0.4) },
  { k: 13, b: 0.8, set: 's17', cam: 'SISIP', isi: 'Jam beker pukul dua', gerak: dr(540, 960, 0.06) },
  { k: 13, b: 1.2, set: 's18', cam: 'FS IKUT', isi: 'Pak Rusman berjalan pergi, Darto tinggal', gerak: gg(0.4) },
  { k: 14, set: 's19', cam: 'ESW MUNDUR', isi: 'Pos kecil sendirian di tepi jalan', gerak: md(400, 1300, 0.08) },
  { k: 15, set: 's20', cam: 'ECU TAHAN', isi: 'Lampu minyak berayun pelan, api berkedip', tahan: 0.6, gerak: dr(540, 960, 0.05) },
  { k: 16, set: 's21', cam: 'WS HENING', isi: 'Ujung jalan berkabut, kosong', hening: 0.8, gerak: [{ jenis: 'dorong', ke: [540, 960], z: 0.07, ease: 'lin' }] },
  { k: 17, set: 's22', cam: 'MS KERAS', isi: 'Tok pertama: Darto membeku', potong: 'keras', gerak: [{ jenis: 'getar', pada: TOK(17), kuat: 3, lama: 0.5 }] },
  { k: 18, set: 's23', cam: 'CU', isi: 'Darto menoleh ke ujung jalan', gerak: gg(0.4) },
  { k: 19, set: 's24', cam: 'POV TAHAN', isi: 'Jalan kosong, kabut', tahan: 0.5, gerak: dr(540, 960, 0.06) },
  { k: 20, set: 's25', cam: 'WS KERAS', isi: 'Tok kedua dari rumput tepi jalan, lebih dekat', potong: 'keras', gerak: [{ jenis: 'getar', pada: TOK(20), kuat: 5, lama: 0.5 }] },
  { k: 21, set: 's26', cam: 'MS RENDAH', isi: 'Daun pisang dekat pos bergoyang', gerak: dr(540, 900, 0.06) },
  { k: 22, set: 's27', cam: 'FS RENDAH', isi: 'Darto bangkit, rokok jatuh', gerak: gg(0.6) },
  { k: 23, b: 1.1, set: 's28', cam: 'MS', isi: 'Darto di samping kentongan yang diam', gerak: dr(560, 1000, 0.05) },
  { k: 23, b: 0.9, set: 's29', cam: 'ECU', isi: 'Kentongan tergantung diam', gerak: [{ jenis: 'dorong', ke: [540, 960], z: 0.06, ease: 'lin' }] },
  { k: 24, set: 's30', cam: 'CU TAHAN HENING', isi: 'Mata Darto melirik, keringat', tahan: 0.4, hening: 0.9, gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.08, ease: 'lin' }] },
  { k: 25, set: 's31', cam: 'KEJUT', isi: 'Tok ketiga tepat di belakang telinga Darto', potong: 'keras', gerak: [{ jenis: 'hentak', pada: TOK(25), z: 0.07 }, { jenis: 'getar', pada: TOK(25), kuat: 7, lama: 0.6 }] },
  { k: 26, set: 's32', cam: 'BELAKANG TAHAN', isi: 'Dari belakang Darto, gelap di balik bahu', tahan: 0.5, gerak: dr(600, 900, 0.06) },
  { k: 27, set: 's33', cam: 'MS HENING', isi: 'Darto membalikkan badan pelan', hening: 0.7, gerak: gg(0.3) },
  { k: 28, b: 1.1, set: 's34', cam: 'WS KEJUT', isi: 'Lelaki tua berbaju lurik di bawah lampu', kejut: true, gerak: [{ jenis: 'hentak', pada: 0.05, z: 0.07 }] },
  { k: 28, b: 0.9, set: 's35', cam: 'FS NAIK', isi: 'Kamera naik dari kaki ke wajah, baju lurik' },
  { k: 29, set: 's36', cam: 'CU DORONG', isi: 'Wajah pucat, lampu dari atas', gerak: [{ jenis: 'dorong', ke: [540, 920], z: 0.07, ease: 'lin' }] },
  { k: 30, set: 's37', cam: 'ECU', isi: 'Mata cekung', gerak: dr(560, 1000, 0.05) },
  { k: 31, b: 1, set: 's38', cam: 'SISIP', isi: 'Tangan keriput memegang pemukul', gerak: [{ jenis: 'geser', dy: -30 }] },
  { k: 31, b: 1, set: 's39', cam: 'MS', isi: 'Darto berhadapan dengan lelaki tua', gerak: gg(0.4) },
  { k: 32, set: 's40', cam: 'CU DORONG', isi: 'Lelaki tua bicara pelan', gerak: [{ jenis: 'dorong', ke: [560, 900], z: 0.08, ease: 'lin' }] },
  { k: 33, set: 's41', cam: 'BAHU', isi: 'Dari bahu lelaki tua: Darto pucat', gerak: gg(0.5) },
  { k: 34, b: 1.3, set: 's42', cam: 'FS GETAR', isi: 'Darto mundur, punggung menabrak tiang', gerak: [{ jenis: 'getar', pada: TABRAK, kuat: 5, lama: 0.5 }] },
  { k: 34, b: 0.7, set: 's43', cam: 'SISIP', isi: 'Lampu berayun keras', gerak: gg(0.8) },
  { k: 35, set: 's44', cam: 'CU', isi: 'Darto gemetar: Bapak siapa', gerak: gg(0.8) },
  { k: 36, set: 's45', cam: 'CU TAHAN', isi: 'Senyum lelaki tua melebar', tahan: 0.6, gerak: [{ jenis: 'dorong', ke: [540, 920], z: 0.08, ease: 'lin' }] },
  { k: 37, b: 1.1, set: 's46', cam: 'MCU', isi: 'Lelaki tua menunjuk pos, bicara', gerak: dr(700, 1000, 0.05) },
  { k: 37, b: 0.9, set: 's47', cam: 'KENANGAN', isi: 'Kenangan: desa terbakar', potong: 'fade', gerak: md(540, 1200, 0.08) },
  { k: 38, b: 1.1, set: 's48', cam: 'WS IKUT', isi: 'Darto berlari di jalan desa gelap', potong: 'fade', gerak: gg(0.7) },
  { k: 38, b: 0.9, set: 's49', cam: 'MS', isi: 'Darto berlari, terengah', gerak: gg(0.9) },
  { k: 39, set: 's50', cam: 'WS DORONG', isi: 'Rumah Pak Rusman, pintu terbuka', gerak: dr(540, 1200, 0.07) },
  { k: 40, b: 1.1, set: 's51', cam: 'FS', isi: 'Pak Rusman duduk di kursi', gerak: dr(600, 1100, 0.05) },
  { k: 40, b: 0.9, set: 's52', cam: 'CU', isi: 'Wajah Pak Rusman pucat', gerak: dr(540, 960, 0.05) },
  { k: 41, set: 's53', cam: 'BAHU', isi: 'Dari bahu Pak Rusman ke Darto di pintu', gerak: gg(0.4) },
  { k: 42, set: 's54', cam: 'CU', isi: 'Mata Pak Rusman naik' },
  { k: 43, set: 's55', cam: 'MCU', isi: 'Darto terengah, mengangguk', gerak: gg(0.6) },
  { k: 44, set: 's56', cam: 'MS TAHAN', isi: 'Pak Rusman menunduk', tahan: 0.5, gerak: dr(600, 1000, 0.05) },
  { k: 45, b: 1, set: 's57', cam: 'KENANGAN', isi: 'Kenangan: penjaga lama duduk sendirian di pos', potong: 'fade', gerak: dr(500, 1100, 0.05) },
  { k: 45, b: 1, set: 's58', cam: 'KENANGAN', isi: 'Kenangan: penjaga lama gemetar', potong: 'fade', gerak: dr(540, 960, 0.05) },
  { k: 45, b: 1, set: 's59', cam: 'KENANGAN', isi: 'Kenangan: pos kosong, pemukul jatuh', potong: 'fade', gerak: md(540, 1300, 0.06) },
  { k: 46, set: 's60', cam: 'ESW HENING', isi: 'Desa dari atas, cahaya pos di kejauhan', potong: 'fade', hening: 0.8, gerak: [{ jenis: 'dorong', ke: [560, 1260], z: 0.08, ease: 'lin' }] },
  { k: 47, set: 's61', cam: 'ECU TAHAN', isi: 'Tok: tangan pucat memukul kentongan', potong: 'keras', tahan: 0.7, gerak: [{ jenis: 'getar', pada: TOK(47), kuat: 3, lama: 0.4 }] },
  { k: 48, set: 's62', cam: 'MS TAHAN', isi: 'Tok: Darto dan Pak Rusman menatap pintu', potong: 'keras', tahan: 0.7, gerak: [{ jenis: 'getar', pada: TOK(48), kuat: 2, lama: 0.4 }] },
  { k: 49, set: 's63', cam: 'WS MUNDUR', isi: 'Tok: lelaki tua di samping kentongan, lampu padam', potong: 'keras', tahan: 0.4, gerak: md(540, 1200, 0.06) },
];
// titik fokus dorong/mundur ditarik 25% ke arah tokoh (set sudah membingkai tokohnya sendiri)
const fokus = (p: [number, number]): [number, number] => [540 + (p[0] - 540) * 0.25, 960 + (p[1] - 960) * 0.25];
SHOTS_KENTONGAN.forEach((sh) => {
  sh.gerak = (sh.gerak ?? []).map((g) => g.jenis === 'dorong' ? { ...g, ke: fokus(g.ke), pusat: g.pusat ?? 0 } : g.jenis === 'mundur' ? { ...g, dari: fokus(g.dari), pusat: g.pusat ?? 0 } : g);
});

/** framing tiap shot (urut), dipakai cek framing */
const bk = (ukuran: Bingkai['ukuran'], sudut: Bingkai['sudut'], subjek: string, tempat: string): Bingkai => ({ ukuran, sudut, subjek, tempat });
export const BINGKAI_KENTONGAN: Bingkai[] = [
  bk('ECU', 'mata', 'kentongan', 'pos'), bk('ESW', 'tinggi', 'desa', 'bukit'), bk('WS', 'mata', 'rumah', 'desa'), bk('MS', 'mata', 'pos', 'pos'),
  bk('SISIP', 'mata', 'pintu', 'rumah'), bk('FS', 'mata', 'dua', 'pos'), bk('MCU', 'profil', 'darto', 'pos'), bk('FS', 'belakang', 'jalan', 'pos'),
  bk('MS', 'bahu', 'darto', 'pos'), bk('ECU', 'mata', 'korek', 'pos'), bk('CU', 'mata', 'rusman', 'pos'), bk('WS', 'pov', 'jalan', 'pos'),
  bk('MCU', 'mata', 'rusman', 'pos'), bk('SISIP', 'mata', 'pemukul', 'pos'), bk('MS', 'rendah', 'darto', 'pos'), bk('MS', 'mata', 'dua', 'pos'),
  bk('SISIP', 'tinggi', 'jam', 'pos'), bk('FS', 'mata', 'rusman', 'pos'), bk('ESW', 'mata', 'pos', 'pos'), bk('ECU', 'mata', 'lampu', 'pos'),
  bk('WS', 'mata', 'jalan', 'pos'), bk('MS', 'mata', 'darto', 'pos'), bk('CU', 'profil', 'darto', 'pos'), bk('WS', 'pov', 'jalan', 'pos'),
  bk('WS', 'rendah', 'pos', 'pos'), bk('MS', 'rendah', 'pisang', 'pos'), bk('FS', 'rendah', 'darto', 'pos'), bk('MS', 'mata', 'kentongan', 'pos'),
  bk('ECU', 'mata', 'kentongan', 'pos'), bk('CU', 'mata', 'darto', 'pos'), bk('ECU', 'belakang', 'darto', 'pos'), bk('MCU', 'belakang', 'darto', 'pos'),
  bk('MS', 'mata', 'darto', 'pos'), bk('WS', 'mata', 'lelaki', 'pos'), bk('FS', 'rendah', 'lelaki', 'pos'), bk('CU', 'rendah', 'lelaki', 'pos'),
  bk('ECU', 'mata', 'lelaki', 'pos'), bk('SISIP', 'mata', 'tangan', 'pos'), bk('MS', 'profil', 'dua', 'pos'), bk('CU', 'mata', 'lelaki', 'pos'),
  bk('MS', 'bahu', 'darto', 'pos'), bk('FS', 'mata', 'darto', 'pos'), bk('SISIP', 'mata', 'lampu', 'pos'), bk('CU', 'mata', 'darto', 'pos'),
  bk('CU', 'profil', 'lelaki', 'pos'), bk('MCU', 'rendah', 'lelaki', 'pos'), bk('WS', 'mata', 'kenangan', 'kenangan'), bk('WS', 'mata', 'darto', 'jalan'),
  bk('MS', 'profil', 'darto', 'jalan'), bk('WS', 'mata', 'rumah', 'rumah'), bk('FS', 'mata', 'rusman', 'rumah'), bk('CU', 'mata', 'rusman', 'rumah'),
  bk('FS', 'bahu', 'darto', 'rumah'), bk('CU', 'profil', 'rusman', 'rumah'), bk('MCU', 'mata', 'darto', 'rumah'), bk('MS', 'tinggi', 'rusman', 'rumah'),
  bk('FS', 'mata', 'kenangan', 'kenangan'), bk('MS', 'mata', 'kenangan', 'kenangan'), bk('MS', 'tinggi', 'kenangan', 'kenangan'), bk('ESW', 'tinggi', 'desa', 'bukit'),
  bk('ECU', 'mata', 'tangan', 'pos'), bk('MS', 'mata', 'dua', 'rumah'), bk('WS', 'mata', 'pos', 'pos'),
];

/** kejadian suara latar per shot (shot ke-n, detik di dalam shot). Tanpa bunyi langkah, tanpa derak api. */
export const SUARA_KENTONGAN = {
  kejadian: [
    { shot: 3, t: 0.4, jenis: 'jendela' }, { shot: 3, t: 1.3, jenis: 'jendela' }, { shot: 5, t: 1.1, jenis: 'palang' },
    { shot: 10, t: 0.2, jenis: 'korek' }, { shot: 14, t: 0.1, jenis: 'derit' },
    { shot: 22, t: TOK(17), jenis: 'tokJauh' }, { shot: 25, t: TOK(20), jenis: 'tokDekat' }, { shot: 27, t: 0.6, jenis: 'rokokJatuh' },
    { shot: 31, t: TOK(25), jenis: 'tokTelinga' }, { shot: 34, t: 0.05, jenis: 'kejut' }, { shot: 42, t: TABRAK, jenis: 'tabrak' },
    { shot: 43, t: 0.05, jenis: 'derit' }, { shot: 47, t: 0.1, jenis: 'apiDesa' }, { shot: 48, t: 0.1, jenis: 'napas' }, { shot: 55, t: 0.05, jenis: 'napas' },
    { shot: 61, t: TOK(47), jenis: 'tokAkhir' }, { shot: 62, t: TOK(48), jenis: 'tokAkhir' }, { shot: 63, t: TOK(49), jenis: 'tokAkhir' }, { shot: 63, t: TOK(49) + 0.6, jenis: 'padam' },
  ],
};

export const KENTONGAN: CeritaIrama = {
  id: 'Kentongan', judul: 'Kentongan Tiga Kali', bagian: '', audio: 'vo/kentongan-campur.mp3', judulAtas: true, ekor: 2.4,
  kalimat: KALIMAT_KENTONGAN, label: { Darto: 'DARTO', Rusman: 'PAK RUSMAN', Lelaki: 'LELAKI TUA' }, gaib: ['Lelaki'],
  shots: SHOTS_KENTONGAN,
  sets: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7, s8: S8, s9: S9, s10: S10, s11: S11, s12: S12, s13: S13, s14: S14, s15: S15, s16: S16, s17: S17, s18: S18, s19: S19, s20: S20, s21: S21, s22: S22, s23: S23, s24: S24, s25: S25, s26: S26, s27: S27, s28: S28, s29: S29, s30: S30, s31: S31, s32: S32, s33: S33, s34: S34, s35: S35, s36: S36, s37: S37, s38: S38, s39: S39, s40: S40, s41: S41, s42: S42, s43: S43, s44: S44, s45: S45, s46: S46, s47: S47, s48: S48, s49: S49, s50: S50, s51: S51, s52: S52, s53: S53, s54: S54, s55: S55, s56: S56, s57: S57, s58: S58, s59: S59, s60: S60, s61: S61, s62: S62, s63: S63 },
};
