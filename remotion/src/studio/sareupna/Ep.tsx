import React from 'react';
import { Cerita, SP } from '../tipe';
import { perkiraanWaktu } from '../waktu';
import { PS, Pal, R, sn, cl, sm, mix, Lapis, Bayangan, BayangTanah, BayangDinding, Kabut, KainLayar, Pendar, HITAM, nyala } from './alat';
import { Orang, Cangkul } from './orang';
const tl = (o: Record<string, any>) => (o._p ?? 0) * (o._dur ?? 1); // detik sejak shot mulai
import { Langit, Bukit, Sawah, Pematang, RumpunBambu, Kelapa, RumahSunda, Surau, Kelelawar, Layangan, Kaleng, Cempor, Ruang2, PintuPalang, Tikar, Bale, Tidur } from './dunia';
import { Tangan, Korek, WajahPerempuan } from './dekat';
import { MasjidDesa, RumahGedek, KelapaDesa, BambuDesa, PisangDekat, JalanTanah, GangDepan, PohonKampung, JamaahKecil, Kuntul } from './desa';

// "Layangan Sareupna": cerita asli WINGIT. Semua set, tokoh dan benda dibuat baru untuk video ini.
// Daftar periksa tiap shot: satu cahaya hangat terlihat, satu objek utama detail, tokoh kecil di dunia berlapis,
// framing beda dari shot sebelumnya, bayangan menjauhi cahaya, kepala tokoh dan latar selalu bergerak.
const W = 1080, H = 1920;
const GELAP = '#060302';

/** latar luar umum: langit, bukit jauh berkabut, bukit tengah; matahari = satu-satunya sumber cahaya */
const Jauh: React.FC<{ pal: Pal; t: number; mh?: [number, number] | null; rMh?: number; y?: number; awan?: number }> = ({ pal, t, mh = [700, 1000], rMh = 62, y = 1060, awan = 1 }) => (<g>
  <Langit pal={pal} mh={mh} rMh={rMh} t={t} awan={awan} />
  <Lapis blur={2.5}><Bukit y={y - 50} c={pal.lapis[0]} seed={2} tinggi={190} t={t} /></Lapis>
  <Kabut y={y - 30} c={pal.kabut} op={0.35} t={t} />
  <Lapis blur={1.2}><Bukit y={y + 10} c={pal.lapis[1]} seed={7} tinggi={120} t={t} /></Lapis>
  <Kabut y={y + 30} c={pal.kabut} op={0.22} t={t + 40} tebal={60} />
</g>);
/** lapis depan: rumput/daun kabur besar di tepi bingkai */
const DaunDepan: React.FC<{ t: number; sisi?: -1 | 1; y?: number; blur?: number; c?: string }> = ({ t, sisi = -1, y = 1500, blur = 12, c = GELAP }) => (<Lapis blur={blur}>
  {Array.from({ length: 9 }, (_, i) => { const x0 = sisi < 0 ? -40 + i * 26 : W + 40 - i * 26, a = sisi * (0.35 + i * 0.1) + 0.05 * sn(t * 0.8 + i), L = 420 + R(i, 3) * 380, ex = x0 + Math.sin(a) * L, ey = y - Math.cos(a) * L;
    return <path key={i} d={`M ${x0 - 14} ${y + 300} Q ${x0 + Math.sin(a) * L * 0.4} ${y - L * 0.6} ${ex} ${ey} Q ${x0 + Math.sin(a) * L * 0.4 + 20} ${y - L * 0.5} ${x0 + 18} ${y + 300} Z`} fill={c} />; })}
</Lapis>);
const Akhir: React.FC = () => <KainLayar />;

// ───────────────────────── SET ─────────────────────────
/** 1. kampung Cibeureum saat matahari turun: rumah panggung, sawah memantulkan langit, warga pulang bercangkul */
const Kampung: React.FC<SP> = ({ t, o }) => { const pal = PS.senja, gy = 1160, ar = -1;
  const warga = (x: number, s: number, seed: number, jenis: 'warga' | 'wargaIbu', jr: number) => <g key={seed}><BayangTanah x={x} y={gy + 4} arah={1} panjang={0.12}><Orang jenis={jenis} x={x} y={gy + 4} s={s} t={t} dir={-1} gerak="jalan" jarak={jr} seed={seed} bawaA={jenis === 'warga' ? <Cangkul /> : undefined} lenganA={jenis === 'warga' ? [175, 10] : undefined} /></BayangTanah>
    <Bayangan arah={1} tepi={0.8}><Orang jenis={jenis} x={x} y={gy + 4} s={s} t={t} dir={-1} gerak="jalan" jarak={jr} seed={seed} bawaA={jenis === 'warga' ? <Cangkul /> : undefined} lenganA={jenis === 'warga' ? [175, 10] : undefined} /></Bayangan></g>;
  const v = 95, jx = (base: number) => base - t * v;
  return (<g>
    <Jauh pal={pal} t={t} mh={[760, 1010]} rMh={58} />
    <Lapis blur={0.8}><Kelapa x={960} y={1110} s={0.55} c={pal.lapis[2]} t={t} condong={-8} /><Kelapa x={880} y={1120} s={0.42} c={pal.lapis[2]} t={t} condong={6} seed={2} /></Lapis>
    <Lapis blur={0.6}><RumahSunda x={330} y={1140} s={0.42} c={pal.lapis[2]} t={t} pintu={0.9} tutup={o.tutup ?? 0} /><RumpunBambu x={70} y={1150} s={0.38} c={pal.lapis[2]} t={t} seed={4} /></Lapis>
    <Sawah pal={pal} y0={1150} y1={1330} t={t} />
    <Pematang y={1166} c={pal.lapis[3]} t={t} rumput={0.6} />
    <rect y={1190} width={W} height={20} fill={pal.lapis[3]} opacity={0} />
    {warga(jx(820), 0.15, 1, 'warga', t * v)}{warga(jx(900), 0.14, 2, 'wargaIbu', t * v + 30)}{warga(jx(1010), 0.15, 3, 'warga', t * v + 55)}
    <rect y={1330} width={W} height={600} fill={GELAP} />
    <DaunDepan t={t} sisi={1} y={1560} />
    <Akhir />{void ar}
  </g>); };

/** 2. rumah dekat: daun jendela ditutup dari dalam, cahaya cempor menyempit */
const JendelaTutup: React.FC<SP> = ({ t, o }) => { const pal = PS.senja;
  return (<g>
    <Jauh pal={pal} t={t} mh={[150, 1040]} rMh={50} y={1080} />
    <Lapis blur={1.4}><Kelapa x={110} y={1180} s={0.7} c={pal.lapis[2]} t={t} condong={8} /></Lapis>
    <RumahSunda x={470} y={1260} s={1.15} c={pal.lapis[3]} t={t} pintu={0} tutup={o.tutup ?? 0} />
    <BayangTanah x={470} y={1262} arah={1} panjang={0.1} op={0.4}><RumahSunda x={470} y={1262} s={1.15} c="#000" t={t} pintu={0} /></BayangTanah>
    <rect y={1262} width={W} height={700} fill={GELAP} />
    <Pematang y={1262} c={GELAP} t={t} rumput={1.2} />
    <DaunDepan t={t} sisi={-1} y={1600} blur={16} />
    <Akhir />
  </g>); };

/** 3. langit merah, kelelawar keluar; kamera turun ke bukit */
const LangitMerah: React.FC<SP> = ({ t }) => { const pal = PS.senja;
  return (<g>
    <Langit pal={pal} mh={[540, 1240]} rMh={80} t={t} awan={1.4} />
    {Array.from({ length: 9 }, (_, i) => <Kelelawar key={i} x={((R(i, 1) * 1400 + t * (50 + R(i, 2) * 40)) % 1400) - 160} y={380 + R(i, 3) * 520 + 20 * sn(t + i)} s={0.7 + R(i, 4) * 0.8} t={t} c={pal.lapis[3]} seed={i * 3} />)}
    <Lapis blur={1.5}><Bukit y={1270} c={pal.lapis[1]} seed={11} tinggi={140} t={t} /></Lapis>
    <Kabut y={1270} c={pal.kabut} op={0.3} t={t} />
    <Bukit y={1330} c={pal.lapis[2]} seed={4} tinggi={90} t={t} />
    <Kelapa x={140} y={1400} s={1.0} c={pal.lapis[3]} t={t} condong={9} /><Kelapa x={980} y={1420} s={0.85} c={pal.lapis[3]} t={t} condong={-7} seed={4} />
    <rect y={1380} width={W} height={600} fill={GELAP} />
    <Akhir />
  </g>); };

/** 4. ibu menarik anaknya masuk ke rumah, matahari rendah di kiri, bayangan panjang ke kanan */
const AnakPulang: React.FC<SP> = ({ t, o }) => { const pal = PS.senja, gy = 1180, p = o._p ?? 0, jr = tl(o) * 170, ix = 140 + jr;
  const ibu = (c?: string) => <Orang jenis="ibu" x={ix} y={gy} s={0.36} t={t} dir={1} gerak="jalan" jarak={jr} lenganB={[-30, 12]} seed={4} warna={c} noleh={0.85 * sm((p - 0.55) / 0.2)} />;
  const anak = (c?: string) => <Orang jenis="anakKecil" x={ix - 150} y={gy} s={0.21} t={t} dir={1} gerak="jalan" jarak={jr} pjLangkah={1.2} lenganA={[60, 0]} seed={6} warna={c} angguk={-10} />;
  return (<g>
    <Jauh pal={pal} t={t} mh={[140, 1060]} rMh={56} y={1110} />
    <Lapis blur={0.9}><RumpunBambu x={260} y={1150} s={0.5} c={pal.lapis[2]} t={t} seed={8} /></Lapis>
    <Lapis blur={0.5}><RumahSunda x={900} y={1185} s={0.62} c={pal.lapis[3]} t={t} pintu={1} /></Lapis>
    <rect y={gy} width={W} height={760} fill={pal.lapis[3]} />
    <Pematang y={gy} c={pal.lapis[3]} t={t} rumput={0.8} />
    {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={20 + i * 60} y={gy - 120 - (i % 2) * 14} width={12} height={126} fill={pal.lapis[3]} /></g>)}
    <path d={`M 10 ${gy - 90} L 560 ${gy - 96} M 10 ${gy - 40} L 560 ${gy - 44}`} stroke={pal.lapis[3]} strokeWidth={8} />
    <BayangTanah x={ix} y={gy} arah={1} panjang={0.18} op={0.6}>{ibu()}{anak()}</BayangTanah>
    <Bayangan arah={-1}>{ibu()}{anak()}</Bayangan>
    <path d={`M ${ix - 128 + 0} ${gy - 120} Q ${ix - 80} ${gy - 160} ${ix - 40} ${gy - 230}`} stroke={HITAM} strokeWidth={0} />
    <rect y={gy + 60} width={W} height={700} fill={GELAP} />
    <DaunDepan t={t} sisi={1} y={1620} />
    <Akhir />
  </g>); };

/** 5. aki di bale-bale menoleh, bara rokok berdenyut; sawah dan bambu jauh di belakang */
const Rokok: React.FC<{ t: number }> = ({ t }) => { const bara = 0.6 + 0.4 * Math.max(0, sn(t * 1.4));
  return <g><path d="M -4 52 L 52 60" stroke="#e8dcc6" strokeWidth={7} strokeLinecap="round" /><circle cx={56} cy={60} r={7} fill="#ffb050" opacity={bara} /><Pendar x={56} y={60} r={70} c="#ff9a40" op={bara * 0.9} /></g>; };
const Aki: React.FC<SP> = ({ t, o }) => { const pal = PS.senja, gy = 1260;
  const aki = (c?: string) => <Orang jenis="aki" x={430} y={gy - 10} s={0.95} t={t} dir={1} duduk noleh={o.noleh ?? 0} angguk={6} lenganA={[38 + 4 * sn(t * 0.5), 118]} lenganB={[30, 20]} seed={9} warna={c} bawaA={<Rokok t={t} />} />;
  return (<g>
    <Jauh pal={pal} t={t} mh={[860, 1080]} rMh={48} y={1120} />
    <Lapis blur={2}><RumpunBambu x={900} y={1150} s={0.45} c={pal.lapis[2]} t={t} seed={3} /></Lapis>
    <Sawah pal={pal} y0={1150} y1={1260} t={t} />
    <rect y={gy} width={W} height={700} fill={GELAP} />
    <Bale x={500} y={gy + 40} s={1.6} c={HITAM} />
    <Bayangan arah={1} sorot="#ffb468" kuat={0.75}>{aki()}</Bayangan>
    {aki('none')}
    <Akhir />
  </g>); };

/** 6. rumpun bambu gelap di ujung sawah, daun bergerak pelan */
const BambuJauh: React.FC<SP> = ({ t }) => { const pal = PS.surup;
  return (<g>
    <Jauh pal={pal} t={t} mh={[260, 1090]} rMh={40} y={1100} />
    <Sawah pal={pal} y0={1150} y1={1290} t={t} />
    <RumpunBambu x={680} y={1170} s={0.85} c={pal.lapis[3]} t={t} seed={12} n={20} />
    <BayangTanah x={680} y={1170} arah={1} panjang={0.12} op={0.5}><RumpunBambu x={680} y={1170} s={0.85} c="#000" t={t} seed={12} n={20} /></BayangTanah>
    <Kabut y={1180} c={pal.kabut} op={0.25} t={t} />
    <rect y={1290} width={W} height={700} fill={GELAP} />
    <DaunDepan t={t} sisi={-1} y={1640} blur={14} />
    <Akhir />
  </g>); };

/** 7. sawah lebar: Dadan kecil di pematang, layangan tinggi, matahari di belakang */
const SawahLebar: React.FC<SP> = ({ t }) => { const pal = PS.senja, gy = 1185, dx = 520, s = 0.17;
  const kx = 800 + 30 * sn(t * 0.6), ky = 470 + 24 * sn(t * 0.9);
  const tangan: [number, number] = [dx + 44, gy - 150];
  const dadan = (c?: string) => <Orang jenis="anak" x={dx} y={gy} s={s} t={t} dir={1} lenganA={[150, 10]} angguk={-25} seed={1} warna={c} />;
  return (<g>
    <Jauh pal={pal} t={t} mh={[300, 1020]} rMh={60} />
    <Lapis blur={0.8}><RumpunBambu x={960} y={1160} s={0.55} c={pal.lapis[2]} t={t} seed={5} /></Lapis>
    <Sawah pal={pal} y0={1150} y1={1340} t={t} />
    <Pematang y={gy} c={pal.lapis[3]} t={t} rumput={0.7} />
    <path d={`M ${tangan[0]} ${tangan[1]} Q ${(tangan[0] + kx) / 2} ${(tangan[1] + ky) / 2 + 120} ${kx} ${ky + 20}`} stroke={HITAM} strokeWidth={2} fill="none" />
    <Layangan x={kx} y={ky} s={0.38} t={t} rot={-10 + 6 * sn(t * 1.1)} tembus={0.85} />
    <BayangTanah x={dx} y={gy} arah={1} panjang={0.12}>{dadan()}</BayangTanah>
    <Bayangan arah={-1}>{dadan()}</Bayangan>
    <rect y={1340} width={W} height={600} fill={GELAP} />
    <DaunDepan t={t} sisi={-1} y={1580} />
    <Akhir />
  </g>); };

/** 8. kamera di belakang Dadan: punggung besar di kiri bawah, benang naik ke layangan kecil */
const DadanBelakang: React.FC<SP> = ({ t }) => { const pal = PS.senja, gy = 1500, dx = 330, s = 0.78;
  const kx = 790 + 20 * sn(t * 0.6), ky = 380 + 14 * sn(t * 0.9);
  return (<g>
    <Jauh pal={pal} t={t} mh={[860, 1050]} rMh={52} y={1090} />
    <Sawah pal={pal} y0={1150} y1={1400} t={t} />
    <path d={`M ${dx + 150} ${gy - 760} Q ${(dx + kx) / 2 + 60} ${(gy - 760 + ky) / 2 + 60} ${kx} ${ky + 20}`} stroke={HITAM} strokeWidth={2.2} fill="none" />
    <Layangan x={kx} y={ky} s={0.22} t={t} rot={-6 + 5 * sn(t * 1.1)} tembus={0.85} />
    <Lapis blur={1.2}><Bayangan arah={1} sorot="#ffb468" kuat={0.7}><Orang jenis="anak" x={dx} y={gy} s={s} t={t} dir={1} noleh={0.5} angguk={-28} lenganA={[155, 30]} seed={2} /></Bayangan></Lapis>
    <rect y={gy} width={W} height={500} fill={GELAP} />
    <Akhir />
  </g>); };

/** 9. surau jauh di bukit, toa di tiang, lampu surau menyala; matahari baru terbenam */
const SurauBukit: React.FC<SP> = ({ t }) => { const pal = PS.surup;
  return (<g>
    <Jauh pal={pal} t={t} mh={[820, 1110]} rMh={44} y={1110} />
    <Lapis blur={0.6}><Surau x={480} y={1090} s={0.42} c={pal.lapis[2]} t={t} /><Kelapa x={230} y={1100} s={0.45} c={pal.lapis[2]} t={t} condong={5} /><Kelapa x={700} y={1095} s={0.4} c={pal.lapis[2]} t={t} condong={-6} seed={3} /></Lapis>
    <Bukit y={1170} c={pal.lapis[2]} seed={15} tinggi={60} pohon={false} t={t} />
    <Sawah pal={pal} y0={1160} y1={1330} t={t} />
    {Array.from({ length: 5 }, (_, i) => <Kelelawar key={i} x={((R(i, 7) * 1300 + t * 60) % 1300) - 110} y={520 + R(i, 8) * 300} s={0.5} t={t} c={pal.lapis[3]} seed={i} />)}
    <rect y={1330} width={W} height={600} fill={GELAP} />
    <DaunDepan t={t} sisi={1} y={1620} blur={14} />
    <Akhir />
  </g>); };

/** 9b. azan magrib di tengah pedesaan: masjid desa beratap tumpang di antara rumah gedek, kelapa dan bambu;
 *  pintu masjid = satu-satunya cahaya hangat, jalan tanah di depan, jamaah kecil berjalan dari dua arah menuju masjid */
const MasjidDesaSet: React.FC<SP> = ({ t, o }) => { const pal = PS.surup, gy = 1266, mx = 540, c2 = pal.lapis[2], c3 = pal.lapis[3];
  const jamaah = (x0: number, v: number, s: number, seed: number, anak?: boolean, mukena?: boolean) => { const x = x0 + tl(o) * v, dir = v > 0 ? 1 : -1, ar = x < mx ? 0.35 : -0.35;
    return <g key={seed}><BayangTanah x={x} y={gy} arah={ar} panjang={0.18} op={0.35} blur={3}><JamaahKecil x={x} y={gy} s={s} c={c3} t={t} dir={dir} seed={seed} anak={anak} mukena={mukena} /></BayangTanah>
      <Bayangan arah={x < mx ? 1 : -1} tepi={0.8} kuat={0.6}><JamaahKecil x={x} y={gy} s={s} c={c3} t={t} dir={dir} seed={seed} anak={anak} mukena={mukena} /></Bayangan></g>; };
  return (<g>
    <Jauh pal={pal} t={t} mh={[880, 1000]} rMh={34} y={960} />
    {Array.from({ length: 6 }, (_, i) => <Kuntul key={i} x={((R(i, 3) * 1500 + t * 40) % 1500) - 210} y={430 + R(i, 4) * 240 + 8 * sn(t * 0.7 + i)} s={0.4 + R(i, 5) * 0.2} t={t} c={pal.lapis[1]} seed={i} />)}
    <Lapis blur={1.2}><PohonKampung x0={-220} x1={1300} y={1130} s={0.9} c={pal.lapis[1]} t={t} seed={5} n={11} />
      <KelapaDesa x={180} y={1150} s={0.62} c={pal.lapis[1]} t={t} condong={-3} seed={1} /><KelapaDesa x={960} y={1150} s={0.7} c={pal.lapis[1]} t={t} condong={4} seed={2} /></Lapis>
    <Kabut y={1100} c={pal.kabut} op={0.22} t={t + 12} tebal={50} />
    <Lapis blur={0.6}><BambuDesa x={-80} y={1190} s={0.45} c={c2} t={t} seed={3} /><BambuDesa x={1160} y={1190} s={0.42} c={c2} t={t} seed={6} />
      <KelapaDesa x={790} y={1190} s={0.6} c={c2} t={t} condong={3} seed={4} />
      <RumahGedek x={250} y={1190} s={0.42} c={c2} t={t} seed={8} celah={false} jauh /><RumahGedek x={850} y={1192} s={0.4} c={c2} t={t} seed={9} balik celah={false} jauh /></Lapis>
    <MasjidDesa x={mx} y={1212} s={0.58} c={c3} t={t} />
    <RumahGedek x={70} y={1222} s={0.62} c={c3} t={t} seed={2} /><RumahGedek x={1020} y={1224} s={0.64} c={c3} t={t} seed={5} balik />
    <JalanTanah y0={1222} y1={1330} c={pal.lapis[2]} terang="#ff9e58" t={t} lx={mx} />
    {jamaah(270, 20, 0.85, 1)}{jamaah(200, 20, 0.85, 2, true)}{jamaah(800, -18, 0.85, 3, false, true)}{jamaah(870, -18, 0.85, 4)}
    <GangDepan y={1330} lx={mx} c={GELAP} tanah="#6a2c18" sisi="#3e1a0e" t={t} />
    <Lapis blur={5}><PisangDekat x={1090} y={1960} s={1.5} c={GELAP} t={t} seed={1} /></Lapis>
    <Akhir />
  </g>); };

/** 10. Ibu di ambang pintu memanggil, cempor di dalam rumah = satu-satunya cahaya; bayangan Ibu jatuh ke tangga */
const IbuPintu: React.FC<SP> = ({ t }) => { const lantai = 1220, ix = 520;
  const ibu = (c?: string) => <Orang jenis="ibu" x={ix} y={lantai} s={0.82} t={t} dir={1} lenganA={[36, 122]} lenganB={[-8, 20]} angguk={-6} seed={7} warna={c} />;
  const f = nyala(t, 1);
  return (<g>
    <rect width={W} height={H} fill="#1a0b06" />
    {/* dinding bilik luar */}
    {Array.from({ length: 40 }, (_, i) => <rect key={i} x={0} y={i * 32} width={W} height={2} fill="#3a1c0c" opacity={0.6} />)}
    <rect x={250} y={260} width={560} height={lantai - 260} fill="#e8964a" opacity={0.92 * f} />
    <rect x={250} y={260} width={560} height={lantai - 260} fill="#7a3a16" opacity={0.25} />
    {/* isi rumah: tiang dalam, rak, cempor */}
    <rect x={640} y={260} width={34} height={lantai - 260} fill="#6a3214" />
    <rect x={300} y={720} width={200} height={14} fill="#5a2a10" /><Cempor x={400} y={720} s={0.5} t={t} pendar={0.9} />
    <Pendar x={520} y={700} r={520} c="#ffb860" op={0.5 * f} />
    <BayangDinding lx={400} kaki={lantai} k={1.2} op={0.4} geser={120} blur={18}>{ibu()}</BayangDinding>
    <Bayangan arah={0}>{ibu()}</Bayangan>
    <rect x={210} y={230} width={40} height={lantai - 230} fill={HITAM} /><rect x={810} y={230} width={40} height={lantai - 230} fill={HITAM} /><rect x={210} y={220} width={640} height={44} fill={HITAM} />
    <rect y={lantai} width={W} height={60} fill={HITAM} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={330} y={lantai + 80 + k * 70} width={400} height={18} fill="#0e0604" />)}
    <path d={`M 470 ${lantai + 60} L 620 ${lantai + 60} L 700 ${H} L 380 ${H} Z`} fill="#ffb060" opacity={0.08 * f} />
    <rect y={lantai + 60} width={W} height={700} fill="#000" opacity={0.55} />
    <Akhir />
  </g>); };

/** 11. tangan Dadan menggulung benang ke kaleng, matahari kabur di belakang */
const GulungBenang: React.FC<SP> = ({ t, o }) => { const pal = PS.senja, p = o._p ?? 0, ptr = t * 1.4;
  return (<g>
    <Langit pal={pal} mh={[300, 760]} rMh={110} t={t} awan={0.6} />
    <Lapis blur={14}><Bukit y={1100} c={pal.lapis[1]} seed={3} tinggi={180} t={t} /></Lapis>
    <Lapis blur={9}><RumpunBambu x={880} y={1250} s={0.7} c={pal.lapis[2]} t={t} seed={6} /></Lapis>
    <rect y={1240} width={W} height={700} fill={GELAP} />
    <path d={`M 600 820 L ${1100} ${-100}`} stroke="#120804" strokeWidth={3} />
    <g transform="translate(560 1020) rotate(-12)"><Kaleng x={0} y={60} s={1.6} t={t} putar={ptr} /></g>
    <Bayangan arah={-1} sorot="#ffb468" kuat={0.8}>
      <Tangan x={420} y={1180} s={1.3} rot={30} tekuk={[0.9, 1, 1, 1, 0.6]} t={t} />
      <Tangan x={760 + 30 * sn(t * 4)} y={1120 + 20 * Math.cos(t * 4)} s={1.25} rot={-55 + 20 * sn(t * 4)} tekuk={[0.6, 0.7, 0.8, 0.9, 0.3]} flip t={t} />
    </Bayangan>
    <rect y={1290} width={W} height={700} fill={GELAP} />
    <Akhir />{void p}
  </g>); };

/** 12. benang tegang di langit lalu putus, kedua ujung melenting */
const BenangPutus: React.FC<SP> = ({ t, o }) => { const pal = PS.senja, p = o._p ?? 0, putus = p > 0.42, u = cl((p - 0.42) / 0.3);
  const a: [number, number] = [-40, 1500], b: [number, number] = [1120, 260], m: [number, number] = [540, 880];
  return (<g>
    <Langit pal={pal} mh={[620, 1060]} rMh={90} t={t} awan={1.2} />
    <Lapis blur={6}><Bukit y={1160} c={pal.lapis[1]} seed={9} tinggi={150} t={t} /></Lapis>
    <rect y={1240} width={W} height={700} fill={GELAP} />
    {!putus ? <path d={`M ${a[0]} ${a[1]} L ${m[0] + 2 * sn(t * 40)} ${m[1]} L ${b[0]} ${b[1]}`} stroke={HITAM} strokeWidth={4} fill="none" />
      : <g><path d={`M ${a[0]} ${a[1]} Q ${m[0] - 120 - u * 60} ${m[1] + 160 + u * 260} ${m[0] - 40 - u * 260} ${m[1] + 280 + u * 420}`} stroke={HITAM} strokeWidth={4} fill="none" />
        <path d={`M ${b[0]} ${b[1]} Q ${m[0] + 160 + u * 80} ${m[1] - 120 - u * 60} ${m[0] + 60 + u * 200} ${m[1] - 30 - u * 120 + u * u * 200}`} stroke={HITAM} strokeWidth={4} fill="none" />
        {[0, 1, 2].map((k) => <path key={k} d={`M ${m[0] + 30 + u * (40 + k * 30)} ${m[1] - 10 - u * 50} l ${8 + k * 6} ${-6 - k * 4}`} stroke={HITAM} strokeWidth={2} opacity={1 - u} />)}</g>}
    <Akhir />
  </g>); };

/** 13. Dadan menengadah, tangan terulur ke benang yang melayang */
const DadanKaget: React.FC<SP> = ({ t, o }) => { const pal = PS.senja, p = o._p ?? 0, gy = 1300, dx = 470;
  const dadan = (c?: string) => <Orang jenis="anak" x={dx} y={gy} s={0.62} t={t} dir={1} angguk={-38 + 4 * sn(t * 3)} lenganA={[mix(60, 168, sm(p * 2)), 8]} lenganB={[-20, 30]} seed={3} warna={c} />;
  return (<g>
    <Jauh pal={pal} t={t} mh={[860, 1120]} rMh={56} y={1140} />
    <Lapis blur={3}><Sawah pal={pal} y0={1190} y1={1300} t={t} /></Lapis>
    <path d={`M ${dx + 160} ${gy - 1030} C ${dx + 260} ${gy - 1100 + 80 * sn(t * 2)} ${dx + 420} ${gy - 1260} ${dx + 560 + 60 * sn(t)} ${gy - 1500}`} stroke={HITAM} strokeWidth={2.5} fill="none" />
    <BayangTanah x={dx} y={gy} arah={-1} panjang={0.12}>{dadan()}</BayangTanah>
    <Bayangan arah={1} kuat={0.8}>{dadan()}</Bayangan>
    <rect y={gy} width={W} height={700} fill={GELAP} />
    <Pematang y={gy} c={GELAP} t={t} rumput={1.2} />
    <Akhir />
  </g>); };

/** 14. layangan lepas melayang pelan ke kanan menuju bambu, benang terjuntai */
const LayanganLepas: React.FC<SP> = ({ t, o }) => { const pal = PS.senja, p = o._p ?? 0, kx = mix(260, 820, sm(p)), ky = mix(560, 760, p) + 30 * sn(t * 1.3);
  return (<g>
    <Langit pal={pal} mh={[200, 1100]} rMh={66} t={t} awan={1.2} />
    <Lapis blur={2}><Bukit y={1170} c={pal.lapis[1]} seed={21} tinggi={130} t={t} /></Lapis>
    <Lapis blur={1}><RumpunBambu x={900} y={1260} s={0.65} c={pal.lapis[2]} t={t} seed={9} /></Lapis>
    <rect y={1250} width={W} height={700} fill={GELAP} />
    <path d={`M ${kx} ${ky + 150} C ${kx - 40} ${ky + 300} ${kx - 90 + 30 * sn(t * 2)} ${ky + 420} ${kx - 160 + 50 * sn(t * 1.6)} ${ky + 620}`} stroke={HITAM} strokeWidth={2.5} fill="none" />
    <Layangan x={kx} y={ky} s={0.62} t={t} rot={-20 + 40 * sn(t * 0.9) + p * 30} tembus={0.85} />
    <Akhir />
  </g>); };

/** 15. layangan tersangkut di pucuk rumpun bambu di ujung sawah */
const BambuLayangan: React.FC<SP> = ({ t }) => { const pal = PS.surup;
  return (<g>
    <Jauh pal={pal} t={t} mh={[180, 1080]} rMh={50} y={1110} />
    <Sawah pal={pal} y0={1160} y1={1320} t={t} />
    <RumpunBambu x={560} y={1180} s={1.0} c={pal.lapis[3]} t={t} seed={31} n={22} />
    <Layangan x={660 + 6 * sn(t * 1.2)} y={420} s={0.34} t={t} rot={28 + 4 * sn(t * 1.5)} tembus={0.8} buntut={0.6} />
    <Kabut y={1190} c={pal.kabut} op={0.22} t={t} />
    <rect y={1320} width={W} height={700} fill={GELAP} />
    <DaunDepan t={t} sisi={1} y={1620} />
    <Akhir />
  </g>); };

/** 16. Dadan berlari menyamping di pematang; latar bergeser (paralaks) */
const LariSamping: React.FC<SP> = ({ t, o }) => { const pal = PS.surup, gy = 1220, dx = 520, v = 700, gs = tl(o) * v;
  const dadan = (c?: string) => <Orang jenis="anak" x={dx} y={gy} s={0.4} t={t} dir={1} gerak="lari" jarak={gs} seed={4} warna={c} />;
  return (<g>
    <Langit pal={pal} mh={[150, 1080]} rMh={48} t={t} />
    <g transform={`translate(${-gs * 0.03} 0)`}><Lapis blur={2.5}><Bukit y={1080} c={pal.lapis[0]} seed={2} tinggi={180} W={1400} /></Lapis></g>
    <Kabut y={1110} c={pal.kabut} op={0.3} t={t} />
    <g transform={`translate(${-gs * 0.25} 0)`}>{[0, 1, 2].map((k) => <Lapis key={k} blur={1}><Kelapa x={200 + k * 700} y={1170} s={0.5} c={pal.lapis[1]} t={t} condong={6} seed={k} /><RumpunBambu x={520 + k * 700} y={1180} s={0.4} c={pal.lapis[1]} t={t} seed={k + 3} /></Lapis>)}</g>
    <Sawah pal={pal} y0={1170} y1={gy} t={t} />
    <g transform={`translate(${-gs} 0)`}><Pematang y={gy} c={pal.lapis[3]} t={t} W={3000} rumput={2.8} /></g>
    <BayangTanah x={dx} y={gy} arah={1} panjang={0.14}>{dadan()}</BayangTanah>
    <Bayangan arah={-1} kuat={0.7}>{dadan()}</Bayangan>
    <rect y={gy + 40} width={W} height={700} fill={GELAP} />
    <g transform={`translate(${-gs * 2.2} 0)`}><Lapis blur={14}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${300 + k * 900} 1900 Q ${360 + k * 900} 1500 ${460 + k * 900} 1380 Q ${400 + k * 900} 1560 ${440 + k * 900} 1900 Z`} fill={GELAP} />)}</Lapis></g>
    <Akhir />
  </g>); };

/** 17. dari belakang: Dadan berlari menjauh ke arah rumpun bambu, makin kecil */
const LariMenjauh: React.FC<SP> = ({ t, o }) => { const pal = PS.surup, p = o._p ?? 0, s = mix(0.42, 0.18, sm(p)), x = mix(380, 600, p), y = mix(1460, 1215, sm(p));
  return (<g>
    <Jauh pal={pal} t={t} mh={[860, 1095]} rMh={40} y={1110} />
    <RumpunBambu x={620} y={1200} s={0.75} c={pal.lapis[3]} t={t} seed={31} n={22} />
    <Sawah pal={pal} y0={1190} y1={1520} t={t} />
    <path d={`M 470 2000 C 520 1600 600 1300 610 1200 L 640 1200 C 650 1300 760 1600 880 2000 Z`} fill={pal.lapis[3]} />
    <Bayangan arah={1} kuat={0.6}><Orang jenis="anak" x={x} y={y} s={s} t={t} dir={1} gerak="lari" fase={tl(o) * 1.45} noleh={0.7} seed={5} /></Bayangan>
    <rect y={1560} width={W} height={400} fill={GELAP} />
    <Akhir />
  </g>); };

/** lorong rumpun bambu: batang melengkung dari dua sisi membentuk terowongan, celah terang jingga di ujung */
const Lorong: React.FC<{ t: number; terang?: number; children?: React.ReactNode; gy?: number; celahX?: number }> = ({ t, terang = 1, children, gy = 1240, celahX = 560 }) => { const pal = PS.gelap;
  return (<g>
    <Langit pal={pal} mh={[celahX, gy - 120]} rMh={34} t={t} awan={0.3} />
    <Pendar x={celahX} y={gy - 160} r={560} c="#ff9a48" op={0.7 * terang} />
    {/* sorot cahaya miring */}
    <g style={{ mixBlendMode: 'screen' }} opacity={0.16 * terang}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${celahX - 40 + k * 30} ${gy - 160} L ${-200 + k * 330} ${gy + 600} L ${-120 + k * 330} ${gy + 600} Z`} fill="#ffb060" />)}</g>
    <Lapis blur={2.5}>{[0, 1, 2, 3, 4, 5].map((k) => <RumpunBambu key={k} x={k < 3 ? 160 - k * 70 : 920 + (k - 3) * 70} y={gy + 20} s={0.9 + k * 0.08} c={pal.lapis[2]} t={t} seed={40 + k} n={10} />)}</Lapis>
    <Kabut y={gy - 10} c={pal.kabut} op={0.3} t={t} tebal={110} />
    <path d={`M -60 ${gy} C 300 ${gy - 14} 700 ${gy - 10} ${W + 60} ${gy + 4} L ${W + 60} ${H} L -60 ${H} Z`} fill={pal.lapis[3]} />
    <path d={`M ${celahX - 30} ${gy} L ${celahX + 30} ${gy} L 820 ${H} L 300 ${H} Z`} fill="#ff9a48" opacity={0.06 * terang} />
    {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={R(i, 1) * W} cy={gy + 10 + R(i, 2) ** 2 * 500} rx={10 + R(i, 3) * 14} ry={3} fill="#3a1a0c" opacity={0.7} transform={`rotate(${R(i, 4) * 60 - 30} ${R(i, 1) * W} ${gy + 10 + R(i, 2) ** 2 * 500})`} />)}
    {children}
    <Lapis blur={16}><RumpunBambu x={-160} y={H + 200} s={2.4} c={GELAP} t={t} seed={50} n={8} /><RumpunBambu x={W + 160} y={H + 200} s={2.4} c={GELAP} t={t} seed={51} n={8} /></Lapis>
  </g>); };

/** 18. lorong bambu: Dadan kecil masuk, kabut tipis, sisa cahaya senja dari celah */
const LorongMasuk: React.FC<SP> = ({ t, o }) => { const gy = 1240, jr = tl(o) * 93, x = 220 + jr;
  const dadan = (c?: string) => <Orang jenis="anak" x={x} y={gy + 120} s={0.24} t={t} dir={1} gerak="jalan" jarak={jr} noleh={0.15} angguk={-8} seed={6} warna={c} />;
  return (<g><Lorong t={t} gy={gy}>
    <BayangTanah x={x} y={gy + 120} arah={-1} panjang={0.2} op={0.5}>{dadan()}</BayangTanah>
    <Bayangan arah={1} kuat={0.8}>{dadan()}</Bayangan>
  </Lorong><rect y={1420} width={W} height={600} fill={GELAP} opacity={0.75} /><Akhir /></g>); };

/** 19. menengadah ke pucuk bambu: dahan kosong, sobekan kertas layangan bergoyang */
const DahanKosong: React.FC<SP> = ({ t }) => { const pal = PS.gelap;
  // batang melengkung dari bawah ke kiri dan kanan, saling silang tidak bertemu di satu titik; pucuk menunduk
  const batang = Array.from({ length: 14 }, (_, i) => { const sd = i % 2 ? 1 : -1, x0 = 300 + R(i, 1) * 480, sw = 12 * sn(t * 0.6 + i), tx = x0 + sd * (160 + R(i, 2) * 420) + sw, ty = 120 + R(i, 3) * 500;
    return { d: `M ${x0} ${H + 60} C ${x0 + sd * 20} 1200 ${x0 + sd * (60 + R(i, 4) * 120)} ${ty + 260} ${tx} ${ty} S ${tx + sd * 140} ${ty - 40 + 30 * R(i, 5)} ${tx + sd * (200 + R(i, 6) * 120)} ${ty + 90}`, w: 22 + R(i, 7) * 20, tx, ty, sd }; });
  return (<g>
    <Langit pal={pal} mh={[600, 1500]} rMh={30} t={t} awan={0.4} />
    <Pendar x={560} y={900} r={700} c="#ff9a48" op={0.45} />
    {batang.map((b, i) => <path key={i} d={b.d} stroke={pal.lapis[3]} strokeWidth={b.w} fill="none" strokeLinecap="round" />)}
    {batang.map((b, i) => Array.from({ length: 6 }, (_, j) => <rect key={i + '-' + j} x={-b.w * 0.6} y={-3} width={b.w * 1.2} height={6} fill={pal.lapis[3]} transform={`translate(${b.tx - b.sd * j * 40} ${b.ty + 100 + j * 110}) rotate(${b.sd * 20})`} />))}
    {Array.from({ length: 140 }, (_, i) => { const b = batang[i % 14], k = R(i, 8), x = b.tx + b.sd * k * 260 + 10 * sn(t * 0.9 + i), y = b.ty + 40 * (k - 0.3) + R(i, 2) * 160, a = b.sd * (40 + R(i, 3) * 90) + 10 * sn(t * 1.1 + i);
      return <path key={'d' + i} transform={`translate(${x} ${y}) rotate(${a})`} d="M 0 0 Q 30 -9 90 0 Q 30 9 0 0 Z" fill={pal.lapis[3]} />; })}
    {/* bekas benang dan sobekan kertas layangan yang tertinggal */}
    <path d={`M 610 470 C ${640 + 10 * sn(t)} 520 ${600 + 14 * sn(t * 0.8)} 600 ${630 + 18 * sn(t * 0.7)} 700`} stroke={pal.lapis[3]} strokeWidth={2.5} fill="none" />
    <path d={`M ${640 + 10 * sn(t * 1.5)} 470 L ${700 + 12 * sn(t * 1.5)} 494 L ${680 + 14 * sn(t * 1.5)} 548 L ${642 + 10 * sn(t * 1.5)} 526 Z`} fill="#c88a4a" opacity={0.8} stroke={HITAM} strokeWidth={3} />
    <Lapis blur={10}><rect y={1500} width={W} height={500} fill={GELAP} /></Lapis>
    <Akhir />
  </g>); };

/** 20. tangan berjari panjang memegang layangan, kertasnya bersinar karena cahaya di belakangnya */
const TanganHantu: React.FC<SP> = ({ t }) => { const pal = PS.gelap;
  return (<g>
    <Langit pal={pal} mh={[640, 760]} rMh={40} t={t} awan={0.3} />
    <Pendar x={640} y={760} r={700} c="#ff9a48" op={0.8} />
    <Lapis blur={9}>{[0, 1, 2].map((k) => <RumpunBambu key={k} x={100 + k * 440} y={1500} s={1.1} c={pal.lapis[3]} t={t} seed={60 + k} n={9} />)}</Lapis>
    <Layangan x={590} y={820 + 6 * sn(t * 0.8)} s={2.3} t={t} rot={-8 + 2 * sn(t * 0.7)} tembus={0.9} buntut={0.5} />
    <Bayangan arah={1} sorot="#ffb070" kuat={0.6}><Tangan x={300} y={1340} s={2.1} rot={38 + 2 * sn(t * 0.9)} tekuk={[0.7, 0.8, 0.9, 1.0, 0.5]} panjang={1.75} kurus={0.72} kuku c="#0a0504" lengan={600} t={t} /></Bayangan>
    <rect y={1520} width={W} height={500} fill={GELAP} opacity={0.85} />
    <Akhir />
  </g>); };

/** si perempuan berkebaya (sumbu: menghadap kanan = membelakangi Dadan yang di kiri) */
const Perempuan: React.FC<{ x: number; y: number; s: number; t: number; noleh?: number; layangan?: boolean; c?: string; dir?: 1 | -1 }> = ({ x, y, s, t, noleh = 0, layangan = true, c, dir = 1 }) =>
  <Orang jenis="hantu" x={x} y={y} s={s} t={t} dir={dir} noleh={noleh} angguk={10} condong={3} lenganB={[-14, 8]} lenganA={[8, 4]} angin={0.6} seed={11} warna={c}
    bawaA={layangan ? <Layangan x={20} y={140} s={0.42} t={t} rot={170} tembus={0} buntut={0.5} c={c ?? HITAM} /> : undefined} />;

/** 21. perempuan berkebaya membelakangi; Dadan besar dan kabur di depan kiri */
const HantuBelakang: React.FC<SP> = ({ t }) => { const gy = 1240;
  return (<g><Lorong t={t} gy={gy} celahX={760}>
    <BayangTanah x={640} y={gy + 40} arah={-1} panjang={0.22} op={0.55}><Perempuan x={640} y={gy + 40} s={0.42} t={t} /></BayangTanah>
    <Bayangan arah={1} kuat={0.7}><Perempuan x={640} y={gy + 40} s={0.42} t={t} /></Bayangan>
  </Lorong>
    <Lapis blur={7}><Orang jenis="anak" x={130} y={2050} s={1.35} t={t} dir={1} angguk={4} seed={8} /></Lapis>
    <rect y={1440} width={W} height={600} fill={GELAP} opacity={0.6} /><Akhir /></g>); };

/** 22. belakang kepala si perempuan, rambut panjang bergerak pelan */
const RambutDekat: React.FC<SP> = ({ t }) => { const pal = PS.gelap;
  return (<g>
    <Langit pal={pal} mh={[860, 900]} rMh={30} t={t} awan={0.2} />
    <Pendar x={860} y={900} r={620} c="#ff9a48" op={0.75} />
    <Lapis blur={10}>{[0, 1].map((k) => <RumpunBambu key={k} x={200 + k * 760} y={1600} s={1.2} c={pal.lapis[2]} t={t} seed={70 + k} n={9} />)}</Lapis>
    <Bayangan arah={1} kuat={0.6} tepi={1.6}><Perempuan x={520} y={3400} s={2.9} t={t} layangan={false} noleh={0.5} />
      {/* helai rambut lepas di tepi kepala dan bahu, bergoyang pelan */}
      {Array.from({ length: 46 }, (_, i) => { const a = Math.PI * (0.05 + 0.9 * R(i, 1)), hx = 690 - Math.cos(a) * 205, hy = 665 - Math.sin(a) * 205, sd = hx < 690 ? -1 : 1, sw = 18 * sn(t * 0.7 + i * 0.6) + 8 * sn(t * 1.7 + i);
        const L = 700 + R(i, 2) * 900, ox = sd * (20 + R(i, 3) * 110);
        return <path key={i} d={`M ${hx} ${hy} C ${hx + ox * 0.6} ${hy + L * 0.3} ${hx + ox + sw} ${hy + L * 0.6} ${hx + ox * 1.3 + sw * 1.6} ${hy + L}`} stroke={HITAM} strokeWidth={2 + R(i, 4) * 5} fill="none" strokeLinecap="round" />; })}</Bayangan>
    <Akhir />
  </g>); };

/** 23. siluet wajah Dadan dekat, kepala miring, cahaya senja dari kanan */
const WajahDadan: React.FC<SP> = ({ t, o }) => { const pal = PS.gelap;
  return (<g>
    <Langit pal={pal} mh={[920, 980]} rMh={36} t={t} awan={0.3} />
    <Pendar x={920} y={980} r={600} c="#ff9a48" op={0.7} />
    <Lapis blur={12}>{[0, 1].map((k) => <RumpunBambu key={k} x={150 + k * 800} y={1600} s={1.1} c={pal.lapis[2]} t={t} seed={80 + k} n={9} />)}</Lapis>
    <Bayangan arah={1} kuat={0.9} tepi={1.6}><Orang jenis="anak" x={340} y={2700} s={2.3} t={t} dir={1} angguk={o.angguk ?? 0} seed={12} /></Bayangan>
    <Akhir />
  </g>); };

/** 24. sudut rendah: kaki Dadan melangkah di daun bambu kering lalu berhenti */
const KakiDaun: React.FC<SP> = ({ t, o }) => { const pal = PS.gelap, p = o._p ?? 0, gy = 1300, q = Math.min(1, p / 0.62), jr = 1300 * (1 - (1 - q) * (1 - q)), x = -500 + jr, lk = 1 - sm((p - 0.4) / 0.25);
  return (<g>
    <Langit pal={pal} mh={[860, 1180]} rMh={36} t={t} awan={0.2} />
    <Pendar x={860} y={1180} r={560} c="#ff9a48" op={0.75} />
    <Lapis blur={6}><RumpunBambu x={900} y={1260} s={0.6} c={pal.lapis[2]} t={t} seed={90} n={12} /></Lapis>
    <Lapis blur={4}><Perempuan x={860} y={1250} s={0.2} t={t} /></Lapis>
    <rect y={gy} width={W} height={700} fill={pal.lapis[3]} />
    {Array.from({ length: 80 }, (_, i) => { const x0 = R(i, 1) * W, y0 = gy - 4 + R(i, 2) ** 1.6 * 520, r = R(i, 3) * 160 - 80;
      return <path key={i} transform={`translate(${x0} ${y0}) rotate(${r}) scale(${0.6 + y0 / 2000})`} d="M -50 0 Q -10 -12 60 0 Q -10 10 -50 0 Z" fill={i % 3 ? '#2a1208' : '#4a2410'} stroke="#ff9a48" strokeOpacity={0.15} strokeWidth={1} />; })}
    <Bayangan arah={1} kuat={0.8}><Orang jenis="anak" x={x} y={gy + 30} s={1.5} t={t} dir={1} gerak="jalan" jarak={jr} langkah={lk} seed={13} /></Bayangan>
    <Lapis blur={12}>{Array.from({ length: 10 }, (_, i) => <path key={i} transform={`translate(${R(i, 5) * W} ${1650 + R(i, 6) * 200}) rotate(${R(i, 7) * 80 - 40}) scale(3)`} d="M -50 0 Q -10 -12 60 0 Q -10 10 -50 0 Z" fill={GELAP} />)}</Lapis>
    <Akhir />
  </g>); };

/** 25. dari bawah bambu: rumah jauh di seberang sawah, pintunya bercahaya, Ibu kecil memanggil */
const RumahJauh: React.FC<SP> = ({ t }) => { const pal = PS.gelap;
  return (<g>
    <Jauh pal={pal} t={t} mh={null} y={1100} />
    <Pendar x={700} y={1110} r={500} c="#c8602a" op={0.4} />
    <Lapis blur={0.5}><RumahSunda x={600} y={1140} s={0.3} c={pal.lapis[3]} t={t} pintu={1} orangPintu={<Orang jenis="ibu" x={0} y={-160} s={0.22} t={t} dir={-1} lenganA={[36, 122]} seed={7} />} /></Lapis>
    <Sawah pal={pal} y0={1150} y1={1330} t={t} />
    <rect y={1330} width={W} height={600} fill={GELAP} />
    <Lapis blur={9}><RumpunBambu x={-120} y={2000} s={2.0} c={GELAP} t={t} seed={95} n={10} /><RumpunBambu x={W + 120} y={2000} s={2.0} c={GELAP} t={t} seed={96} n={10} /></Lapis>
    <Akhir />
  </g>); };

/** 26. si perempuan perlahan menoleh */
const HantuMenoleh: React.FC<SP> = ({ t, o }) => { const gy = 1330;
  return (<g><Lorong t={t} gy={gy} celahX={820} terang={0.8}>
    <Bayangan arah={1} kuat={0.7}><Perempuan x={560} y={gy + 60} s={0.8} t={t} noleh={o.noleh ?? 0} /></Bayangan>
  </Lorong><rect y={1440} width={W} height={600} fill={GELAP} opacity={0.5} /><Akhir /></g>); };

/** 27. wajah si perempuan dekat */
const WajahHantu: React.FC<SP> = ({ t, o }) => { const pal = PS.gelap, p = o._p ?? 0;
  return (<g>
    <rect width={W} height={H} fill={pal.lapis[3]} />
    <Pendar x={980} y={700} r={760} c="#ff9040" op={0.55} />
    <Lapis blur={14}>{[0, 1].map((k) => <RumpunBambu key={k} x={80 + k * 900} y={1700} s={1.3} c="#000" t={t} seed={97 + k} n={8} />)}</Lapis>
    <WajahPerempuan x={540} y={820} s={mix(1.0, 1.08, p)} t={t} miring={-4 + 3 * sn(t * 0.6)} buka={0.25 + 0.15 * sn(t * 0.8)} />
    <rect y={1380} width={W} height={600} fill={GELAP} opacity={0.6} />
    <Akhir />
  </g>); };

/** 28. Dadan berlari pulang di sawah gelap menuju cahaya rumah; sosok itu tetap di bawah bambu */
const LariPulang: React.FC<SP> = ({ t, o }) => { const pal = PS.gelap, gy = 1240, jr = tl(o) * 287, dx = 1060 - jr;
  return (<g>
    <Jauh pal={pal} t={t} mh={null} y={1110} />
    <Lapis blur={0.6}><RumahSunda x={150} y={1150} s={0.32} c={pal.lapis[3]} t={t} pintu={1} /></Lapis>
    <Lapis blur={0.8}><RumpunBambu x={930} y={1170} s={0.6} c={pal.lapis[3]} t={t} seed={33} n={14} /><Perempuan x={930} y={1172} s={0.13} t={t} noleh={0.5} /></Lapis>
    <Sawah pal={pal} y0={1160} y1={gy} t={t} />
    <Pematang y={gy} c={pal.lapis[3]} t={t} rumput={1} />
    <Bayangan arah={-1} kuat={0.6}><Orang jenis="anak" x={dx} y={gy} s={0.2} t={t} dir={-1} gerak="lari" jarak={jr} seed={14} /></Bayangan>
    <rect y={gy + 40} width={W} height={700} fill={GELAP} />
    <Akhir />
  </g>); };

/** 29. malam di dalam rumah: Ibu memasang palang pintu, cempor di lantai, bayangan besar di gedek */
const Palang: React.FC<SP> = ({ t, o }) => { const lx = 180, ly = 1130, lantai = 1240, p = o._p ?? 0;
  const ibu = (c?: string) => <Orang jenis="ibu" x={620} y={lantai} s={0.55} t={t} dir={1} lenganA={[mix(40, 80, sm(p)), 30]} lenganB={[mix(30, 70, sm(p)), 40]} angguk={8} seed={7} warna={c} />;
  return (<Ruang2 lx={lx} ly={ly} t={t} lantaiY={lantai} tiang={[1000]} bayang={<BayangDinding lx={lx} kaki={lantai} k={1.55} geser={200}>{ibu()}</BayangDinding>}>
    <PintuPalang x={780} y={lantai} w={340} h={720} palang={sm(p * 1.3)} t={t} />
    <Bayangan arah={-1} sorot="#ffb468" kuat={0.6}>{ibu()}</Bayangan>
    <Cempor x={lx} y={lantai + 20} s={0.62} t={t} />
    <Akhir />
  </Ruang2>); };

/** 30. close-up: korek api menyalakan sumbu cempor */
const NyalaCempor: React.FC<SP> = ({ t, o }) => { const p = o._p ?? 0, nyalakan = sm((p - 0.4) / 0.35);
  return (<Ruang2 lx={540} ly={1000} t={t} lantaiY={1500} terang={0.55 + 0.45 * nyalakan}>
    <Cempor x={540} y={1520} s={2.6} t={t} nyalakan={nyalakan} pendar={1} />
    {p < 0.85 && <g transform={`translate(${mix(900, 610, sm(p * 1.8))} ${mix(1100, 1080, p)})`}><Korek x={0} y={0} s={1.8} t={t} rot={-60} /><Tangan x={70} y={70} s={1.4} rot={-70} tekuk={[0.25, 0.35, 0.55, 0.7, 0.1]} t={t} /></g>}
    <Akhir />
  </Ruang2>); };

/** 31. Ibu dan Dadan tidur di tikar; cempor di lantai, bayangan mereka besar di gedek */
const TidurMalam: React.FC<SP> = ({ t }) => { const lx = 900, ly = 1150, lantai = 1260;
  const org = (c?: string) => <g><Tidur x={440} y={lantai - 10} s={0.62} t={t} dir={1} seed={1} c={c} /><Tidur x={500} y={lantai + 10} s={0.48} t={t} dir={1} seed={3} c={c} /></g>;
  return (<Ruang2 lx={lx} ly={ly} t={t} lantaiY={lantai} tiang={[120]} terang={0.9} bayang={<BayangDinding lx={lx} kaki={lantai} k={2.2} geser={-160} op={0.65}>{org()}</BayangDinding>}>
    <Tikar x={460} y={lantai + 40} w={760} h={80} />
    <Bayangan arah={1} sorot="#ffb468" kuat={0.5}>{org()}</Bayangan>
    <Cempor x={lx} y={lantai + 16} s={0.55} t={t} miring={-0.2} />
    <rect y={lantai + 60} width={W} height={700} fill={GELAP} opacity={0.4} />
    <Akhir />
  </Ruang2>); };

/** 32. api cempor condong ke arah gedek */
const ApiCondong: React.FC<SP> = ({ t, o }) => (<Ruang2 lx={600} ly={1040} t={t} lantaiY={1460} terang={o.terang ?? 0.85} celah={0.6}>
  <Cempor x={600} y={1500} s={2.4} t={t} miring={o.miring ?? 0} />
  <Akhir />
</Ruang2>);

/** 33. dinding gedek dekat: jari panjang menyelipkan layangan robek lewat celah anyaman */
const GedekCelah: React.FC<SP> = ({ t, o }) => { const p = o._p ?? 0, masuk = sm(p / 0.75);
  return (<Ruang2 lx={220} ly={1500} t={t} lantaiY={1800} terang={0.75}>
    <path d="M 430 640 L 560 600 L 640 700 L 600 860 L 470 880 L 410 760 Z" fill="#050201" />
    <g transform={`translate(${mix(560, 470, masuk)} ${mix(620, 780, masuk)})`}>
      <Layangan x={0} y={0} s={1.15} t={t * 0.3} rot={20} robek={1} tembus={0.75} buntut={0} />
    </g>
    <Bayangan arah={-1} sorot="#ffb468" kuat={0.5}><Tangan x={mix(700, 640, masuk)} y={mix(560, 700, masuk)} s={1.5} rot={-120} tekuk={[0.4, 0.5, 0.6, 0.7, 0.3]} panjang={1.8} kurus={0.7} kuku c="#0a0504" lengan={200} t={t} /></Bayangan>
    <path d="M 400 600 L 660 600 L 660 900 L 400 900 Z" fill="none" />
    <Cempor x={160} y={1820} s={0.9} t={t} miring={0.5} />
    <Akhir />
  </Ruang2>); };

// ───────────────────────── NARASI & STORYBOARD ─────────────────────────
const teks = [
  'Di kampung Cibeureum, ada satu pamali yang tidak pernah dilanggar.',
  'Saat sareupna, ketika langit berubah merah, anak-anak harus sudah di dalam rumah.',
  'Kata orang tua, pada jam itu, yang memanggil dari luar belum tentu manusia.',
  'Sore itu, Dadan masih bermain layangan di pematang sawah.',
  'Dari kejauhan, azan magrib mulai terdengar.',
  'Dadan, pulang! Sudah sareupna!',
  'Dadan menggulung benangnya dengan malas.',
  'Tiba-tiba, benang itu putus.',
  'Layangannya melayang pelan, lalu tersangkut di rumpun bambu di ujung sawah.',
  'Dadan berlari mengejarnya.',
  'Di bawah bambu, udara terasa dingin.',
  'Layangan itu sudah tidak tersangkut lagi. Seseorang memegangnya.',
  'Seorang perempuan berkebaya berdiri membelakangi Dadan.',
  'Dadan, ayo pulang sama Ibu.',
  'Suaranya persis suara ibunya.',
  'Dadan melangkah mendekat, lalu berhenti.',
  'Dadan! Di mana kamu?',
  'Perempuan di bawah bambu itu perlahan menoleh.',
  'Wajahnya pucat dan cekung, matanya hitam tanpa putih.',
  'Dadan berlari pulang tanpa menoleh lagi.',
  'Malam itu, ibunya mengunci pintu dan menyalakan lampu cempor.',
  'Tapi tengah malam, dari balik gedek, terdengar suara pelan.',
  'Dadan... layanganmu ketinggalan.',
];
const kal = perkiraanWaktu(teks);
kal[5].speaker = 'Ibu'; kal[16].speaker = 'Ibu'; kal[13].speaker = 'Suara'; kal[22].speaker = 'Suara';

export const SAREUPNA: Cerita = {
  id: 'layangan-sareupna', judul: 'Layangan Sareupna', fps: 60, audio: null, ekor: 2.4,
  kalimat: kal, gaib: ['Suara'], label: { Ibu: 'IBU' },
  sets: { Kampung, JendelaTutup, LangitMerah, AnakPulang, Aki, BambuJauh, SawahLebar, DadanBelakang, SurauBukit, MasjidDesaSet, IbuPintu, GulungBenang, BenangPutus, DadanKaget, LayanganLepas, BambuLayangan, LariSamping, LariMenjauh, LorongMasuk, DahanKosong, TanganHantu, HantuBelakang, RambutDekat, WajahDadan, KakiDaun, RumahJauh, HantuMenoleh, WajahHantu, LariPulang, Palang, NyalaCempor, TidurMalam, ApiCondong, GedekCelah },
  shots: [
    { k: 0, b: 1.3, set: 'Kampung', cam: 'WIDE', isi: 'kampung Cibeureum saat matahari turun, warga kecil pulang bercangkul' },
    { k: 0, b: 1, set: 'JendelaTutup', cam: 'DI', isi: 'daun jendela rumah panggung ditutup dari dalam', o: { tutupR: [0, 1] } },
    { k: 1, b: 1, set: 'LangitMerah', cam: 'TILT TURUN', isi: 'langit merah, kelelawar keluar' },
    { k: 1, b: 1.2, set: 'AnakPulang', cam: 'STATIK', isi: 'ibu menarik anaknya masuk rumah, bayangan panjang' },
    { k: 2, b: 1.1, set: 'Aki', cam: 'CU', isi: 'aki di bale-bale menoleh, bara rokok', o: { nolehR: [0, 0.3] } },
    { k: 2, b: 1, set: 'BambuJauh', cam: 'DI', isi: 'rumpun bambu gelap di ujung sawah' },
    { k: 3, b: 1, set: 'SawahLebar', cam: 'WIDE', isi: 'Dadan kecil di pematang, layangan tinggi' },
    { k: 3, b: 1, set: 'DadanBelakang', cam: 'DO', isi: 'dari belakang Dadan, benang naik ke layangan' },
    { k: 4, set: 'MasjidDesaSet', cam: 'PAN KANAN', isi: 'masjid desa beratap tumpang di tengah permukiman, jamaah kecil berjalan di jalan tanah menuju masjid' },
    { k: 5, set: 'IbuPintu', cam: 'DI', isi: 'Ibu di ambang pintu memanggil, cempor di dalam' },
    { k: 6, set: 'GulungBenang', cam: 'CU', isi: 'tangan Dadan menggulung benang ke kaleng' },
    { k: 7, b: 1, set: 'BenangPutus', cam: 'STATIK', isi: 'benang tegang lalu putus' },
    { k: 7, b: 1, set: 'DadanKaget', cam: 'DI', isi: 'Dadan menengadah, tangan terulur' },
    { k: 8, b: 1, set: 'LayanganLepas', cam: 'PAN KANAN', isi: 'layangan melayang ke arah bambu' },
    { k: 8, b: 1, set: 'BambuLayangan', cam: 'WIDE', isi: 'layangan tersangkut di pucuk rumpun bambu' },
    { k: 9, b: 1, set: 'LariSamping', cam: 'STATIK', isi: 'Dadan berlari menyamping di pematang' },
    { k: 9, b: 1, set: 'LariMenjauh', cam: 'DI', isi: 'dari belakang, Dadan berlari menuju bambu' },
    { k: 10, set: 'LorongMasuk', cam: 'DI', isi: 'lorong bambu, Dadan kecil masuk, kabut tipis' },
    { k: 11, b: 1, set: 'DahanKosong', cam: 'TILT NAIK', isi: 'dahan kosong, sobekan kertas bergoyang' },
    { k: 11, b: 1, set: 'TanganHantu', cam: 'CU', isi: 'tangan berjari panjang memegang layangan' },
    { k: 12, set: 'HantuBelakang', cam: 'DI', isi: 'perempuan berkebaya membelakangi, Dadan kabur di depan' },
    { k: 13, set: 'RambutDekat', cam: 'CU', isi: 'belakang kepala, rambut panjang bergerak' },
    { k: 14, set: 'WajahDadan', cam: 'CU', isi: 'siluet wajah Dadan, kepala miring', o: { anggukR: [0, 12] } },
    { k: 15, set: 'KakiDaun', cam: 'STATIK', isi: 'kaki Dadan melangkah di daun kering lalu berhenti' },
    { k: 16, set: 'RumahJauh', cam: 'DI', isi: 'rumah jauh, pintu bercahaya, Ibu kecil memanggil' },
    { k: 17, set: 'HantuMenoleh', cam: 'DI', isi: 'perempuan perlahan menoleh', o: { nolehR: [0, 0.5] } },
    { k: 18, set: 'WajahHantu', cam: 'CU', isi: 'wajah pucat cekung, mata hitam penuh' },
    { k: 19, set: 'LariPulang', cam: 'WIDE', isi: 'Dadan berlari ke cahaya rumah, sosok tetap di bambu' },
    { k: 20, b: 1, set: 'Palang', cam: 'STATIK', isi: 'Ibu memasang palang pintu' },
    { k: 20, b: 1, set: 'NyalaCempor', cam: 'CU', isi: 'korek menyalakan cempor, api berkedip' },
    { k: 21, b: 1.2, set: 'TidurMalam', cam: 'WIDE FADE', isi: 'Ibu dan Dadan tidur, bayangan besar di gedek' },
    { k: 21, b: 1, set: 'ApiCondong', cam: 'CU', isi: 'api cempor condong ke gedek', o: { miringR: [0, -0.9], terangR: [0.9, 0.6] } },
    { k: 22, set: 'GedekCelah', cam: 'DI', isi: 'jari panjang menyelipkan layangan robek lewat celah gedek' },
  ],
};
void Kabut; void Pendar; void sn; void nyala; void Tidur; void Kampung;
