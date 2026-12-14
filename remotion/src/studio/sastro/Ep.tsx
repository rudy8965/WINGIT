import React from 'react';
import { Cerita, SP } from '../tipe';
import { PK, PalS, R, sn, cl, sm, mix, Lapis, Bayangan, BayangTanah, Kabut, KainLayar, HITAM, W, H, Nyala, Sinar, Senthir, Senter, SorotSenter, Tungku, kedip, uid } from './alat';
import { Sosok, SosokP, Cangkul, Linggis } from './tokoh';
import { Langit, Bukit, Rimbun, Nangka, Kubur, Lubang, RumahKayu, PagarBambu, Pisang, Rumput, Kunang, Gedek, Akar, Bedong } from './tempat';
import { ProfilDekat, WajahIbu, WajahBocah, CangkulTanah, PapanUngkit, TanganCelah, NisanDekat, JabatTangan, KafanKecil } from './dekat';
import { KALIMAT } from './waktu';

// "Kuburan di Belakang Rumah": cerita horor tentang Pak Sastro yang selalu menggali kuburan tiap istrinya melahirkan.
// Semua tokoh, latar dan benda dibuat baru untuk video ini.
// Daftar periksa tiap shot: satu cahaya hangat terlihat (lampu minyak, jendela, tungku, senter, matahari), satu objek utama detail,
// tokoh kecil di dunia berlapis (depan, tengah, belakang), framing beda dari shot sebelumnya,
// bayangan menjauhi cahaya, kepala tokoh, rambut, kain, daun dan api selalu bergerak.
const GELAP = '#040201';
const tl = (o: Record<string, any>) => (o._p ?? 0) * (o._dur ?? 1);
const Akhir: React.FC = () => <KainLayar />;

/** tokoh siluet dengan sorot tepi dari arah lampu (lx) dan bayangan di tanah menjauhi lampu */
const T: React.FC<SosokP & { lx?: number; sorot?: string; kuat?: number; bayang?: number }> = ({ lx, sorot = '#ffb060', kuat = 0.6, bayang = 0.14, ...p }) => {
  const arah = lx === undefined ? 0 : lx < p.x ? -1 : 1;
  return (<g>
    {bayang > 0 && lx !== undefined && <BayangTanah x={p.x} y={p.y} arah={-arah} panjang={bayang} op={0.5}><Sosok {...p} /></BayangTanah>}
    <Bayangan arah={arah} sorot={sorot} kuat={kuat}><Sosok {...p} /></Bayangan>
  </g>);
};
/** pose menggali: angkat cangkul pelan ke atas kepala, hantam cepat ke tanah, tarik tanah ke belakang. kec = ayunan per detik */
const gali = (t: number, kec = 0.7, seed = 0) => {
  const u = (t * kec + seed) % 1;
  const bahu = u < 0.55 ? mix(40, 165, sm(u / 0.55)) : u < 0.68 ? mix(165, 30, (u - 0.55) / 0.13) : mix(30, 40, (u - 0.68) / 0.32);
  const siku = u < 0.55 ? mix(30, 60, u / 0.55) : 18;
  const cond = u < 0.55 ? mix(18, 4, u / 0.55) : u < 0.68 ? mix(4, 26, (u - 0.55) / 0.13) : mix(26, 18, (u - 0.68) / 0.32);
  return { lenganA: [bahu, siku] as [number, number], lenganB: [bahu - 8, siku + 6] as [number, number], condong: cond, u };
};
/** tanah lapang dengan pendar lampu */
const Tanah: React.FC<{ pal: PalS; gy: number; lx?: number; ly?: number; r?: number }> = ({ pal, gy, lx, ly, r = 700 }) => {
  const id = uid();
  return (<g><defs><radialGradient id={id} cx={lx ?? 0} cy={ly ?? gy} r={r} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={pal.sinar} stopOpacity={0.45} /><stop offset="0.4" stopColor={pal.sinar} stopOpacity={0.12} /><stop offset="1" stopColor={pal.sinar} stopOpacity={0} /></radialGradient>
    <linearGradient id={id + 'g'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.tanah} /><stop offset="1" stopColor={GELAP} /></linearGradient></defs>
    <rect y={gy} width={W} height={H - gy} fill={`url(#${id}g)`} />
    {lx !== undefined && <rect y={gy} width={W} height={H - gy} fill={`url(#${id})`} style={{ mixBlendMode: 'screen' }} />}
    {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={R(i, 61) * W} cy={gy + 10 + R(i, 62) ** 2 * (H - gy)} rx={8 + R(i, 63) * 26} ry={3 + R(i, 64) * 6} fill="#000" opacity={0.35} />)}
  </g>);
};
/** latar luar malam: langit, bukit, rimbun, kabut */
const Jauh: React.FC<{ pal: PalS; t: number; gy: number; bulan?: [number, number] | null; matahari?: [number, number] | null; bintang?: number }> = ({ pal, t, gy, bulan = [820, 360], matahari = null, bintang = 0.6 }) => (<g>
  <Langit pal={pal} t={t} bulan={bulan} matahari={matahari} bintang={bintang} r={matahari ? 70 : 40} />
  <Lapis blur={3}><Bukit y={gy - 120} c={pal.lapis[0]} seed={2} tinggi={220} /></Lapis>
  <Kabut y={gy - 130} c={pal.kabut} op={0.28} t={t} />
  <Lapis blur={1.6}><Rimbun y={gy - 20} c={pal.lapis[1]} t={t} seed={4} tinggi={170} /></Lapis>
  <Kabut y={gy} c={pal.kabut} op={0.18} t={t + 20} tebal={60} />
</g>);
/** daun pisang dan rumput kabur besar di tepi bingkai (lapis depan) */
const Depan: React.FC<{ t: number; sisi?: -1 | 1; y?: number; blur?: number }> = ({ t, sisi = -1, y = 1900, blur = 10 }) => (<Lapis blur={blur}>
  <Pisang x={sisi < 0 ? -60 : W + 60} y={y + 200} s={1.5} t={t} c={GELAP} seed={sisi + 5} />
  <Rumput x0={sisi < 0 ? -40 : W - 360} x1={sisi < 0 ? 360 : W + 40} y={y} c={GELAP} t={t} h={220} n={30} seed={sisi + 8} />
</Lapis>);
/** pewarna kilas balik: sepia pudar, tepi kabur dan gelap */
const Kilas: React.FC<{ children: React.ReactNode }> = ({ children }) => { const id = uid();
  return (<g><defs><filter id={id}><feColorMatrix type="matrix" values="0.5 0.45 0.15 0 0.02  0.38 0.4 0.12 0 0.01  0.22 0.26 0.1 0 0  0 0 0 1 0" /></filter>
    <radialGradient id={id + 'v'} cx="50%" cy="48%" r="70%"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#1a0e06" stopOpacity={0.85} /></radialGradient></defs>
    <g filter={`url(#${id})`}>{children}</g><rect width={W} height={H} fill={`url(#${id}v)`} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${R(i, 71) * W} 0 L ${R(i, 71) * W + 4} ${H}`} stroke="#e8d0a0" strokeOpacity={0.05} strokeWidth={2} />)}</g>);
};

// ───────────────────────── KEBUN BELAKANG RUMAH ─────────────────────────
/** halaman belakang malam: rumah kayu, pohon nangka, kubur kecil berderet, lampu minyak di tanah */
const Kebun: React.FC<{ t: number; pal?: PalS; gy?: number; rumah?: [number, number, number]; buka?: number; nangka?: [number, number, number]; kubur?: [number, number, number][]; lampu?: [number, number, number] | null; bulan?: [number, number] | null; pagar?: boolean; children?: React.ReactNode; depan?: React.ReactNode }> = ({ t, pal = PK.malam, gy = 1240, rumah = [800, 1240, 0.42], buka = 0, nangka = [300, 1290, 0.75], kubur = [], lampu = null, bulan, pagar = true, children, depan }) => {
  const lx = lampu ? lampu[0] : rumah[0], ly = lampu ? lampu[1] : rumah[1] - 200;
  return (<g>
    <Jauh pal={pal} t={t} gy={gy} bulan={bulan === undefined ? [860, 330] : bulan} />
    <Lapis blur={0.8}>
      {pagar && <PagarBambu x0={-20} x1={W + 20} y={gy - 30} s={0.55} c={pal.lapis[2]} />}
      <RumahKayu x={rumah[0]} y={rumah[1]} s={rumah[2]} t={t} c={pal.lapis[2]} buka={buka} />
      <Pisang x={rumah[0] + 360 * rumah[2] * 2} y={rumah[1]} s={rumah[2] * 1.2} t={t} c={pal.lapis[2]} seed={3} />
    </Lapis>
    <Tanah pal={pal} gy={gy} lx={lx} ly={ly} r={lampu ? 600 * lampu[2] + 300 : 500} />
    <Nangka x={nangka[0]} y={nangka[1]} s={nangka[2]} t={t} c={pal.lapis[3]} sorot={pal.sinar} arahSorot={lx > nangka[0] ? 1 : -1} />
    {kubur.map(([x, y, s], i) => <Kubur key={i} x={x} y={y} s={s} t={t} c={pal.lapis[3]} seed={i + 2} sorot={pal.sinar} />)}
    <Kunang t={t} x0={0} x1={W} y0={gy - 300} y1={gy + 100} n={8} />
    {lampu && <g><Sinar x={lampu[0]} y={lampu[1] - 100 * lampu[2]} r={520 * lampu[2] + 120} t={t} seed={3} /><Senthir x={lampu[0]} y={lampu[1]} s={lampu[2]} t={t} seed={3} angin={0.15 * sn(t * 0.7)} /></g>}
    {children}
    <Rumput x0={-20} x1={W + 20} y={gy + 40} c={pal.lapis[3]} t={t} h={50} n={70} seed={1} />
    {depan}
    <Akhir />
  </g>);
};

/** 0a. rumah kayu dari kebun belakang, malam; tiga gundukan kecil di bawah nangka, jendela bercahaya */
const RumahMalam: React.FC<SP> = ({ t }) => (<Kebun t={t} gy={1300} rumah={[720, 1300, 0.55]} nangka={[240, 1360, 0.9]} kubur={[[200, 1420, 0.4], [360, 1440, 0.42], [520, 1460, 0.44]]} depan={<Depan t={t} sisi={1} />} />);

/** 0b. kamar bersalin: teplok di dinding gedek, istri di amben menimang bayi, Pak Sastro menunduk lalu menoleh keluar */
const KamarLahir: React.FC<SP> = ({ t, o }) => { const lx = 300, ly = 700, kil = !!o.kilas;
  const isi = (<g>
    <rect width={W} height={H} fill="#140804" />
    <Gedek y1={1460} c="#3a1c0c" />
    <rect width={W} height={1460} fill="#000" opacity={0.45} />
    <Sinar x={lx} y={ly - 60} r={820} t={t} seed={7} op={1.2} />
    <g><rect x={lx - 10} y={ly} width={20} height={70} fill={HITAM} /><path d={`M ${lx - 40} ${ly + 70} L ${lx + 40} ${ly + 70}`} stroke={HITAM} strokeWidth={12} /><Senthir x={lx} y={ly} s={1} t={t} seed={7} /></g>
    <rect y={1460} width={W} height={460} fill="#0c0503" />
    {/* amben bambu */}
    <path d="M 380 1320 L 1080 1320 L 1080 1360 L 380 1360 Z" fill={HITAM} /><path d="M 400 1360 L 410 1560 L 430 1560 L 430 1360 Z M 1000 1360 L 1010 1560 L 1030 1560 L 1030 1360 Z" fill={HITAM} />
    <path d="M 380 1320 L 1080 1320" stroke="#ffb060" strokeOpacity={0.4} strokeWidth={4} />
    <T jenis="ibu" x={760} y={1320} s={0.62} t={t} dir={-1} duduk={1} lx={lx} lenganA={[70, 100]} lenganB={[60, 110]} angguk={14 + 4 * sn(t * 0.8)} condong={8} seed={2} bayang={0} />
    <Bedong x={640} y={1050} s={0.8} t={t} rot={-12} />
    <T jenis="sastro" x={250} y={1500} s={0.78} t={t} dir={1} lx={lx} noleh={o.noleh ?? mix(0, 0.85, sm((tl(o) - 1.2) / 1.2))} angguk={12} seed={4} bayang={0.25} />
    <Lapis blur={9}><path d="M 980 0 L 1080 0 L 1080 1920 L 1010 1920 Z" fill={GELAP} /><path d="M 1000 200 Q 1060 700 1040 1200" stroke="#5a2a14" strokeWidth={40} opacity={0.6} fill="none" /></Lapis>
    <Akhir />
  </g>);
  return kil ? <Kilas>{isi}</Kilas> : isi;
};

/** 0c, 3c. Pak Sastro menggali di bawah nangka, senthir di tanah, tanah galian menumpuk; Wawan dan Ibu bisa ikut tampak */
const Gali: React.FC<SP> = ({ t, o }) => {
  const gy = o.gy ?? 1300, sx = o.sx ?? 520, sy = o.sy ?? 1430, ss = o.ss ?? 0.42, lp: [number, number, number] = o.lampu ?? [760, 1460, 0.9];
  const g = gali(t, 0.65), dalam = o.dalam ?? 0, menggali = o.menggali ?? 1;
  const pose: Partial<SosokP> = menggali ? { lenganA: g.lenganA, lenganB: g.lenganB, condong: g.condong } : { lenganA: o.lenganA ?? [10, 20], lenganB: [6, 16], condong: o.condong ?? 0, noleh: o.noleh ?? 0, angguk: o.angguk ?? 0, mulut: o.mulut ?? 0 };
  const wajah = (x: number, y: number) => <T jenis="wawan" x={x} y={y} s={ss * 0.95} t={t} dir={-1} lx={lp[0]} noleh={o.wnoleh ?? 0} angguk={o.wangguk ?? 0} lenganA={o.wlengan ?? [8, 12]} lenganB={[4, 10]} mulut={o.wmulut ?? 0} seed={7} gerak={o.wjalan ? 'jalan' : 'diam'} jarak={o.wjalan ? tl(o) * 60 : 0} />;
  return (<Kebun t={t} gy={gy} rumah={o.rumah ?? [860, gy, 0.38]} buka={o.buka ?? 0} nangka={o.nangka ?? [330, gy + 40, 0.95]} kubur={o.kubur ?? [[130, gy + 120, 0.34], [240, gy + 150, 0.36]]} lampu={lp}>
    <Lubang x={sx + 40} y={sy + 16} s={0.9} tutup={o.tutup ?? 0} />
    <g clipPath={dalam ? undefined : undefined}>
      <T jenis="sastro" x={sx} y={sy + dalam * 240} s={ss} t={t} dir={1} lx={lp[0]} seed={3} {...pose} bawaA={<Cangkul pj={o.sekop ? 380 : 420} />} />
      {dalam > 0 && <path d={`M ${sx - 200} ${sy + 18} L ${sx + 260} ${sy + 18} L ${sx + 260} ${sy + 400} L ${sx - 200} ${sy + 400} Z`} fill={PK.malam.tanah} />}
    </g>
    {o.tutup !== undefined && Array.from({ length: 8 }, (_, i) => { const ph = (t * 1.6 + R(i, 3)) % 1; return <circle key={i} cx={sx + 60 + ph * 140 + R(i, 4) * 40} cy={sy - 80 * sn(ph * Math.PI) - 10} r={6 + R(i, 5) * 8} fill="#1a0a05" />; })}
    {o.wawan && wajah(o.wawan[0] + (o.wjalan ? -tl(o) * 60 : 0), o.wawan[1])}
    {o.ibu && <T jenis="ibu" x={o.ibu[0] + (o.ibuJalan ? tl(o) * o.ibuJalan : 0)} y={o.ibu[1]} s={ss * 0.92} t={t} dir={o.ibuDir ?? 1} lx={lp[0]} gerak={o.ibuJalan ? 'jalan' : 'diam'} jarak={o.ibuJalan ? Math.abs(tl(o) * o.ibuJalan) : 0} lenganA={o.ibuLengan ?? [30, 90]} lenganB={o.ibuLengan ?? [20, 100]} angguk={10 + 4 * sn(t * 3.1)} condong={o.ibuCond ?? 6} seed={9} />}
    {o.tunjuk && <g />}
  </Kebun>);
};

/** 0d. mata cangkul menghantam tanah berakar, senthir kabur di belakang */
const CangkulSet: React.FC<SP> = ({ t }) => (<g>
  <rect width={W} height={H} fill="#100604" />
  <Lapis blur={14}><Langit pal={PK.malam} t={t} bulan={null} bintang={0} /><Rimbun y={900} c={PK.malam.lapis[2]} t={t} seed={8} tinggi={300} /></Lapis>
  <Sinar x={860} y={1000} r={700} t={t} seed={2} op={1.3} /><Lapis blur={5}><Senthir x={860} y={1100} s={1.6} t={t} seed={2} /></Lapis>
  <Lapis blur={6}><T jenis="sastro" x={360} y={2100} s={1.6} t={t} dir={1} lx={860} {...gali(t, 0.65)} lenganA={[10, 10]} lenganB={[10, 10]} bayang={0} /></Lapis>
  <CangkulTanah x={560} y={1320} s={1.1} t={t} ayun={(t * 0.65) % 1} />
  <Akhir />
</g>);

/** 1. halaman pagi: anak-anak sehat berlarian, Ibu menjemur kain, matahari terbit di balik rumah */
const HalamanPagi: React.FC<SP> = ({ t }) => { const pal = PK.pagi, gy = 1320, lx = 760;
  return (<g>
    <Jauh pal={pal} t={t} gy={gy} bulan={null} matahari={[lx, 1020]} bintang={0} />
    <Lapis blur={0.8}><RumahKayu x={360} y={gy} s={0.4} t={t} c={pal.lapis[2]} lampu={0} jendela={false} balik /><Pisang x={900} y={gy} s={0.5} t={t} c={pal.lapis[2]} /></Lapis>
    <Tanah pal={pal} gy={gy} lx={lx} ly={gy} r={900} />
    <path d={`M 560 ${gy - 200} L 1060 ${gy - 220}`} stroke={pal.lapis[3]} strokeWidth={4} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${640 + i * 130} ${gy - 204 - i * 6} l 0 ${90 + 10 * sn(t * 1.6 + i)} l ${90 + 6 * sn(t * 1.3 + i)} 6 l 0 -90 Z`} fill={pal.lapis[3]} opacity={0.9} />)}
    <T jenis="ibu" x={620} y={gy + 120} s={0.3} t={t} dir={1} lx={lx} lenganA={[150, 20 + 10 * sn(t)]} lenganB={[140, 30]} angguk={-10} seed={2} />
    {[0, 1, 2, 3].map((i) => { const v = (i % 2 ? -1 : 1) * (70 + i * 10), x = ((200 + i * 230 + v * t) % 1300 + 1300) % 1300 - 110; return <T key={i} jenis="anakDesa" x={x} y={gy + 160 + i * 40} s={0.2 + i * 0.012} t={t} dir={v > 0 ? 1 : -1} gerak="lari" jarak={Math.abs(v * t)} lx={lx} seed={i + 11} />; })}
    <Rumput x0={-20} x1={W + 20} y={gy + 30} c={pal.lapis[3]} t={t} h={40} n={60} seed={4} />
    <Depan t={t} sisi={-1} />
    <Akhir />
  </g>); };

/** 2. tiga gundukan kubur bayi di bawah nangka, kabut tipis; jendela rumah jauh menyala */
const TigaKubur: React.FC<SP> = ({ t }) => (<Kebun t={t} gy={1180} rumah={[880, 1180, 0.3]} nangka={[420, 1220, 1.05]} bulan={[300, 300]} kubur={[[230, 1280, 0.62], [540, 1300, 0.68], [850, 1320, 0.74]]} pagar={false}
  depan={<Kabut y={1300} c={PK.malam.kabut} op={0.35} t={t} tebal={120} />} />);

/** 3a, 16a. pintu belakang terbuka, cahaya teplok tumpah ke halaman; Wawan atau Ibu melangkah keluar */
const PintuBelakang: React.FC<SP> = ({ t, o }) => { const pal = PK.malam, gy = 1500, buka = o.buka ?? 1, siapa = o.siapa ?? 'wawan', jalan = o.jalan ?? 60;
  const x = 380 + (o.dir ?? 1) * tl(o) * jalan;
  return (<g>
    <Jauh pal={pal} t={t} gy={gy} bulan={[860, 260]} />
    <Tanah pal={pal} gy={gy} lx={330} ly={gy} r={700} />
    <RumahKayu x={560} y={gy} s={1.05} t={t} c={pal.lapis[3]} buka={buka} jendela />
    <T jenis={siapa} x={x} y={gy + 70} s={0.62} t={t} dir={o.dir ?? 1} gerak="jalan" jarak={tl(o) * jalan} lx={300} sorot="#ffb060" kuat={0.8} seed={5} noleh={o.noleh ?? 0}
      lenganA={siapa === 'ibu' ? [80, 110] : undefined} lenganB={siapa === 'ibu' ? [70, 120] : undefined} angguk={siapa === 'ibu' ? 14 + 5 * sn(t * 3.3) : 0} />
    <Depan t={t} sisi={1} />
    <Akhir />
  </g>); };

/** 3b. dari belakang Wawan menembus rumpun pisang menuju cahaya senthir di bawah nangka */
const KebunJalan: React.FC<SP> = ({ t, o }) => { const pal = PK.malam, gy = 1150, p = o._p ?? 0, g = gali(t, 0.65);
  return (<g>
    <Jauh pal={pal} t={t} gy={gy} bulan={[200, 300]} />
    <Tanah pal={pal} gy={gy} lx={560} ly={gy + 20} r={500} />
    <Lapis blur={0.6}><Nangka x={600} y={gy + 10} s={0.55} t={t} c={pal.lapis[2]} sorot={pal.sinar} /></Lapis>
    <Sinar x={640} y={gy - 30} r={300} t={t} seed={3} /><Senthir x={640} y={gy + 14} s={0.35} t={t} seed={3} />
    <T jenis="sastro" x={560} y={gy + 20} s={0.16} t={t} dir={1} lx={640} {...g} bawaA={<Cangkul />} />
    <Lubang x={590} y={gy + 26} s={0.3} />
    {[[120, gy + 300, 1], [940, gy + 360, 1.1], [300, gy + 160, 0.6], [820, gy + 140, 0.55]].map(([x, y, s], i) => <Pisang key={i} x={x} y={y} s={s} t={t} c={pal.lapis[3]} seed={i} />)}
    <T jenis="wawan" x={500 - 40 * p} y={1700 - 240 * p} s={0.95 - 0.35 * p} t={t} dir={1} noleh={1} gerak="jalan" fase={tl(o) * 0.9} lx={640} kuat={0.5} bayang={0} />
    <Rumput x0={-20} x1={W + 20} y={1900} c={GELAP} t={t} h={200} n={40} seed={6} />
    <Akhir />
  </g>); };

// ───────────────────────── CLOSE-UP ─────────────────────────
/** latar kabur untuk close-up dengan sumber cahaya terlihat */
const LatarDekat: React.FC<{ t: number; jenis: 'kebun' | 'dapur' | 'gubuk' | 'gua' | 'kilas'; lampu: [number, number] }> = ({ t, jenis, lampu }) => {
  const pal = jenis === 'gubuk' ? PK.senja : PK.malam;
  return (<g>
    {jenis === 'kebun' && <Lapis blur={10}><Langit pal={pal} t={t} bulan={[900, 300]} r={50} /><Rimbun y={1150} c={pal.lapis[1]} t={t} seed={13} tinggi={260} /><RumahKayu x={200} y={1300} s={0.5} t={t} c={pal.lapis[2]} /><rect y={1290} width={W} height={700} fill={pal.lapis[3]} /></Lapis>}
    {jenis === 'dapur' && <Lapis blur={9}><rect width={W} height={H} fill="#1a0a05" /><Gedek c="#2a1208" /><rect width={W} height={H} fill="#000" opacity={0.5} /></Lapis>}
    {jenis === 'gubuk' && <Lapis blur={9}><rect width={W} height={H} fill="#1a0c06" />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 L ${i * 80 + 30} ${H}`} stroke="#000" strokeOpacity={0.5} strokeWidth={20} />)}</Lapis>}
    {jenis === 'gua' && <Lapis blur={10}><rect width={W} height={H} fill="#0c0604" />{Array.from({ length: 10 }, (_, i) => <Akar key={i} x={R(i, 3) * W} y={0} L={300 + R(i, 4) * 500} t={t} seed={i} c="#1a0c06" />)}<rect y={1400} width={W} height={520} fill="#070302" /></Lapis>}
    {jenis !== 'gua' && <g><Sinar x={lampu[0]} y={lampu[1] - 60} r={560} t={t} seed={5} op={1.2} /><Lapis blur={4}>{jenis === 'dapur' ? <Tungku x={lampu[0]} y={lampu[1] + 150} s={1.2} t={t} /> : <Senthir x={lampu[0]} y={lampu[1]} s={1.4} t={t} seed={5} />}</Lapis></g>}
    {jenis === 'gua' && <g><SorotSenter x={lampu[0]} y={lampu[1]} sudut={-30} L={1800} lebar={30} t={t} op={0.8} /></g>}
  </g>);
};
/** close-up kepala profil */
const Kepala: React.FC<SP> = ({ t, o }) => { const dir = o.dir ?? 1, lp: [number, number] = o.lampu ?? (dir > 0 ? [900, 900] : [180, 900]);
  const bic = o.bicara ? 0.5 + 0.5 * Math.abs(sn(t * 6.4)) * (sn(t * 1.7) > -0.6 ? 1 : 0) : 0;
  return (<g>
    <LatarDekat t={t} jenis={o.latar ?? 'kebun'} lampu={lp} />
    <ProfilDekat jenis={o.jenis} x={o.x ?? (dir > 0 ? 420 : 660)} y={o.y ?? 1180} s={o.s ?? 1.5} t={t} dir={dir} mulut={o.mulut ?? bic} kernyit={o.kernyit ?? 0} melotot={o.melotot ?? 0}
      tunduk={(o.tunduk ?? 0) + (o.angguk ? 10 * Math.max(0, sn(t * 4)) : 0)} geleng={o.geleng ? sn(t * 5) : 0} keringat={o.keringat ?? 0} gemetar={o.gemetar ?? 0} kuat={o.kuat ?? 0.9} sorot={o.latar === 'gua' ? '#ffe2a8' : '#ffb060'} />
    <Akhir />
  </g>); };
/** close-up wajah Ibu */
const IbuDekat: React.FC<SP> = ({ t, o }) => (<g>
  <LatarDekat t={t} jenis={o.latar ?? 'kebun'} lampu={o.lampu ?? [900, 1300]} />
  <WajahIbu x={o.x ?? 540} y={o.y ?? 900} s={o.s ?? 1.5} t={t} nangis={o.nangis ?? 0} senyum={o.senyum ?? 0} ubah={o.ubah ?? 0} bicara={o.bicara ?? 0} lirik={o.lirik ?? 0} terang={o.latar === 'gua' ? 0.5 : 1} />
  {o.latar === 'gua' && <g><defs><linearGradient id="ibuGua" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="0.45" stopColor="#000" stopOpacity={0.2} /><stop offset="1" stopColor="#000" stopOpacity={0.8} /></linearGradient>
    <radialGradient id="ibuSorot" cx="0.2" cy="0.75" r="0.6"><stop offset="0" stopColor="#bcc8d0" stopOpacity={0.25} /><stop offset="1" stopColor="#bcc8d0" stopOpacity={0} /></radialGradient></defs>
    <rect width={W} height={H} fill="#1a2430" opacity={0.25} style={{ mixBlendMode: 'multiply' }} /><rect width={W} height={H} fill="url(#ibuGua)" /><rect width={W} height={H} fill="url(#ibuSorot)" style={{ mixBlendMode: 'screen' }} /></g>}
  <Akhir />
</g>);
/** close-up wajah anak di ruang bawah tanah */
const BocahDekat: React.FC<SP> = ({ t, o }) => (<g>
  <LatarDekat t={t} jenis="gua" lampu={[60, 1700]} />
  <WajahBocah x={o.x ?? 560} y={o.y ?? 900} s={o.s ?? 1.6} t={t} bicara={o.bicara ?? 0} lirik={o.lirik ?? -0.4} sorot={o.sorot ?? 1} seed={o.seed ?? 0} miring={o.miring ?? 0} senyum={o.senyum ?? 0} />
  <Akhir />
</g>);

/** dari belakang bahu satu tokoh ke tokoh lain di bawah nangka */
const Bahu: React.FC<SP> = ({ t, o }) => { const pal = PK.malam, gy = 1260, lx = 640;
  const dep = o.depan ?? 'wawan', jau = dep === 'wawan' ? 'sastro' : 'wawan', bic = o.bicara ? 0.5 + 0.5 * Math.abs(sn(t * 6.1)) : 0;
  return (<g>
    <Jauh pal={pal} t={t} gy={gy} bulan={[860, 300]} />
    <Tanah pal={pal} gy={gy} lx={lx} ly={gy + 60} r={560} />
    <Lapis blur={1}><Nangka x={330} y={gy + 30} s={0.75} t={t} c={pal.lapis[2]} sorot={pal.sinar} /></Lapis>
    <Kubur x={180} y={gy + 120} s={0.3} t={t} c={pal.lapis[3]} sorot={pal.sinar} />
    <Sinar x={lx} y={gy + 40} r={380} t={t} seed={3} /><Senthir x={lx} y={gy + 80} s={0.5} t={t} seed={3} />
    <T jenis={jau} x={o.jx ?? 560} y={gy + 120} s={0.42} t={t} dir={-1} noleh={0.45} lx={lx} kuat={0.8} mulut={bic} angguk={o.angguk ? 8 * Math.max(0, sn(t * 4)) : 0} lenganA={jau === 'sastro' ? [24, 30] : [10, 10]} bawaA={jau === 'sastro' ? <Cangkul pj={360} rot={-150} /> : undefined} seed={6} />
    <Lapis blur={4}><T jenis={dep} x={o.dx ?? 860} y={2300} s={1.55} t={t} dir={-1} noleh={0.95} lx={lx} kuat={0.5} bayang={0} seed={8} /></Lapis>
    <Akhir />
  </g>); };

/** 8a. dua sosok di antara deretan kubur; Wawan menunjuk */
const DuaKubur: React.FC<SP> = ({ t, o }) => (<Gali t={t} o={{ ...o, menggali: 0, sx: 360, sy: 1420, ss: 0.34, gy: 1250, nangka: [230, 1290, 0.8], lampu: [520, 1440, 0.7], rumah: [900, 1250, 0.3],
  kubur: [[540, 1560, 0.5], [760, 1600, 0.54], [980, 1640, 0.58]], wawan: [720, 1440], wlengan: [90 + 4 * sn(t * 2), 4], wmulut: o.bicara ? Math.abs(sn(t * 6)) : 0, tutup: 1, condong: 6, lenganA: [20, 20] }} />);

/** 8b. nisan papan kayu tanpa nama, tangan Wawan menunjuk masuk bingkai */
const NisanSet: React.FC<SP> = ({ t }) => (<g>
  <Lapis blur={9}><Langit pal={PK.malam} t={t} bulan={[300, 400]} r={60} /><Rimbun y={1100} c={PK.malam.lapis[1]} t={t} seed={17} tinggi={260} /></Lapis>
  <Sinar x={920} y={1200} r={600} t={t} seed={6} op={1.2} /><Lapis blur={5}><Senthir x={920} y={1300} s={1.3} t={t} seed={6} /></Lapis>
  <NisanDekat x={460} y={1600} s={1.15} t={t} />
  <path d={`M 1180 ${780 + 6 * sn(t * 2)} L 760 ${830 + 6 * sn(t * 2)} L 760 ${880 + 6 * sn(t * 2)} L 1180 ${900 + 6 * sn(t * 2)} Z`} fill={HITAM} />
  <path d={`M 770 ${836 + 6 * sn(t * 2)} L 640 ${840 + 6 * sn(t * 2)} L 640 ${858 + 6 * sn(t * 2)} L 770 ${872 + 6 * sn(t * 2)} Z`} fill={HITAM} />
  <path d={`M 1180 ${780 + 6 * sn(t * 2)} L 640 ${840 + 6 * sn(t * 2)}`} stroke="#ffb060" strokeOpacity={0.5} strokeWidth={4} />
  <Akhir />
</g>);

/** 12. kilas balik pemakaman bayi lima tahun lalu: siang mendung, Pak Sastro menggendong bungkusan kafan kecil ke liang */
const KilasMakam: React.FC<SP> = ({ t, o }) => { const pal = PK.kilas, gy = 1300, p = o._p ?? 0;
  return (<Kilas>
    <Jauh pal={pal} t={t} gy={gy} bulan={null} matahari={[760, 700]} bintang={0} />
    <Lapis blur={0.6}><RumahKayu x={820} y={gy} s={0.36} t={t} c={pal.lapis[2]} lampu={0} jendela={false} /></Lapis>
    <Tanah pal={pal} gy={gy} lx={760} ly={gy} r={800} />
    <Nangka x={300} y={gy + 40} s={0.85} t={t} c={pal.lapis[3]} sorot={pal.sinar} />
    <Lubang x={520} y={gy + 170} s={0.6} />
    <T jenis="sastro" x={380 + 60 * p} y={gy + 160} s={0.34} t={t} dir={1} gerak="jalan" jarak={60 * p * (o._dur ?? 1)} lenganA={[70, 90]} lenganB={[64, 96]} angguk={16} lx={760} seed={3} />
    <g transform={`translate(${380 + 60 * p + 70} ${gy - 30})`}><path d="M -46 0 C -46 -20 46 -24 50 0 C 46 18 -40 18 -46 0 Z" fill="#e8dcc0" /></g>
    {[0, 1, 2, 3].map((i) => <T key={i} jenis={i === 1 ? 'ibu' : 'anakDesa'} x={700 + i * 80} y={gy + 140 + (i % 2) * 20} s={i === 1 ? 0.3 : 0.22} t={t} dir={-1} angguk={18} lx={760} seed={i + 20} lenganA={i === 1 ? [60, 110] : undefined} />)}
    <Rumput x0={-20} x1={W + 20} y={gy + 40} c={pal.lapis[3]} t={t} h={40} n={50} />
  </Kilas>); };

/** 14. sudut rendah: Pak Sastro mencondongkan badan ke arah kamera, tajuk nangka dan bulan di atas */
const Condong: React.FC<SP> = ({ t, o }) => { const pal = PK.malam, p = o._p ?? 0, bic = 0.5 + 0.5 * Math.abs(sn(t * 6.3));
  return (<g>
    <Langit pal={pal} t={t} bulan={[820, 300]} r={54} />
    <Lapis blur={2}><Nangka x={180} y={2300} s={1.5} t={t} c={pal.lapis[2]} sorot={pal.sinar} arahSorot={1} /></Lapis>
    <Sinar x={860} y={1250} r={520} t={t} seed={3} op={1.2} /><Senthir x={860} y={1300} s={0.9} t={t} seed={3} />
    <rect y={1300} width={W} height={620} fill={pal.lapis[3]} />
    <T jenis="sastro" x={560} y={1900 + 30 * p} s={1.35} t={t} dir={-1} noleh={0.3} condong={10 + 16 * p} angguk={16 + 10 * p} mulut={bic} lx={860} kuat={0.9} bayang={0} lenganA={[24, 30]} lenganB={[14, 24]} />
    <Akhir />
  </g>); };

/** 20a. Ibu duduk di amben emper, bercerita; Wawan duduk menunduk, senthir di antara mereka */
const Emper: React.FC<SP> = ({ t }) => { const lx = 540, ly = 1300, bic = 0.4 + 0.6 * Math.abs(sn(t * 5.7));
  return (<g>
    <rect width={W} height={H} fill="#0c0503" />
    <Gedek y1={1420} c="#2e160a" /><rect width={W} height={1420} fill="#000" opacity={0.5} />
    <rect x={130} y={500} width={220} height={280} fill="#020100" /><rect x={130} y={500} width={220} height={280} fill="none" stroke={HITAM} strokeWidth={20} />
    <Lapis blur={2}><Langit pal={PK.larut} t={t} bulan={null} bintang={0.3} /></Lapis>
    <rect y={1420} width={W} height={500} fill="#0a0403" />
    <Sinar x={lx} y={ly - 80} r={720} t={t} seed={7} op={1.3} />
    <path d="M 60 1300 L 1020 1300 L 1020 1330 L 60 1330 Z" fill={HITAM} /><path d="M 60 1300 L 1020 1300" stroke="#ffb060" strokeOpacity={0.4} strokeWidth={3} />
    {[90, 980].map((x) => <path key={x} d={`M ${x} 1330 L ${x} 1520`} stroke={HITAM} strokeWidth={22} />)}
    <Senthir x={lx} y={ly} s={0.8} t={t} seed={7} />
    <T jenis="ibu" x={300} y={1300} s={0.6} t={t} dir={1} duduk={1} lx={lx} mulut={bic} lenganA={[60 + 10 * sn(t * 1.3), 70]} lenganB={[40, 90]} angguk={8} seed={2} bayang={0} />
    <T jenis="wawan" x={790} y={1300} s={0.6} t={t} dir={-1} duduk={1} lx={lx} lenganA={[40, 100]} lenganB={[44, 100]} angguk={18} condong={10} seed={4} bayang={0} />
    <Akhir />
  </g>); };

/** 20b. nyala lampu minyak sangat dekat, asap tipis naik; masa lalu dimulai */
const ApiDekat: React.FC<SP> = ({ t }) => (<g>
  <rect width={W} height={H} fill="#080302" />
  <Lapis blur={12}><Gedek c="#2a1208" /><rect width={W} height={H} fill="#000" opacity={0.55} /></Lapis>
  <Sinar x={540} y={820} r={900} t={t} seed={9} op={1.4} />
  <Senthir x={540} y={1500} s={5.2} t={t} seed={9} angin={0.12 * sn(t * 0.6)} />
  <Akhir />
</g>);

/** 21a. kilas balik: pasangan muda duduk murung di emper, ayunan bayi kosong berayun */
const PasanganMuda: React.FC<SP> = ({ t }) => { const lx = 820, ly = 1000;
  return (<Kilas>
    <rect width={W} height={H} fill="#2a1a10" />
    <Gedek y1={1460} c="#6a4628" /><rect width={W} height={1460} fill="#000" opacity={0.3} />
    <Sinar x={lx} y={ly - 60} r={700} t={t} seed={4} op={1.1} /><Senthir x={lx} y={ly} s={0.9} t={t} seed={4} />
    <rect y={1460} width={W} height={460} fill="#1a0e06" />
    <path d="M 120 1280 L 760 1280 L 760 1310 L 120 1310 Z" fill={HITAM} />
    <T jenis="sastro" x={300} y={1280} s={0.5} t={t} dir={1} duduk={1} lx={lx} angguk={20} lenganA={[40, 90]} seed={3} bayang={0} />
    <T jenis="ibu" x={520} y={1280} s={0.47} t={t} dir={-1} duduk={1} lx={lx} angguk={22} lenganA={[60, 110]} lenganB={[50, 120]} seed={5} bayang={0} />
    <g transform={`translate(860 400) rotate(${8 * sn(t * 1.2)})`}><path d="M 0 0 L -80 600 M 0 0 L 80 600" stroke={HITAM} strokeWidth={5} /><path d="M -120 600 Q 0 700 120 600 L 110 640 Q 0 740 -110 640 Z" fill={HITAM} /></g>
    <Akhir />
  </Kilas>); };

/** 21b. senja: pasangan berjalan di pematang menuju gubuk dukun di kaki bukit */
const JalanDukun: React.FC<SP> = ({ t, o }) => { const pal = PK.senja, gy = 1240, lx = 300, d = tl(o) * 30;
  return (<Kilas>
    <Jauh pal={pal} t={t} gy={gy} bulan={null} matahari={[lx, 1060]} bintang={0} />
    <Lapis blur={0.6}><g transform={`translate(860 ${gy})`}><path d="M -120 0 L -110 -110 L -150 -110 L 0 -220 L 150 -110 L 110 -110 L 120 0 Z" fill={pal.lapis[2]} /><rect x={-24} y={-80} width={36} height={80} fill="#ff9a48" opacity={0.6 + 0.2 * kedip(t)} /></g></Lapis>
    <Tanah pal={pal} gy={gy} lx={lx} ly={gy} r={900} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M -20 ${gy + 80 + i * 130} L ${W + 20} ${gy + 60 + i * 150}`} stroke={pal.sinar} strokeOpacity={0.18} strokeWidth={4} />)}
    <path d={`M 0 ${gy + 260} C 300 ${gy + 200} 600 ${gy + 120} 860 ${gy + 10}`} stroke={pal.lapis[3]} strokeWidth={30} fill="none" />
    <T jenis="sastro" x={300 + d} y={gy + 210 - d * 0.3} s={0.2} t={t} dir={1} gerak="jalan" jarak={d} lx={lx} seed={3} />
    <T jenis="ibu" x={250 + d} y={gy + 226 - d * 0.3} s={0.19} t={t} dir={1} gerak="jalan" jarak={d} lx={lx} seed={5} />
    <Rumput x0={-20} x1={W + 20} y={1800} c={GELAP} t={t} h={180} n={40} seed={9} />
  </Kilas>); };

/** 21c, 22b. dalam gubuk dukun: pedupaan berasap, dukun bersila menghadap pasangan, pelita di tiang */
const Gubuk: React.FC<SP> = ({ t, o }) => { const lx = 540, ly = 1180, salam = o.salam ?? 0;
  return (<Kilas>
    <rect width={W} height={H} fill="#1a0c06" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${i * 72} 0 L ${i * 72 + 20} 1400`} stroke="#000" strokeOpacity={0.4} strokeWidth={16} />)}
    <rect y={1400} width={W} height={520} fill="#120804" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${200 + i * 140} ${200 + i * 30} l -20 120 l 40 0 Z`} fill={HITAM} />)}
    <Sinar x={lx} y={ly - 120} r={760} t={t} seed={8} op={1.3} />
    {Array.from({ length: 6 }, (_, i) => { const ph = (t * 0.1 + i / 6) % 1; return <path key={i} d={`M ${lx - 10 + i * 4} ${ly - 20} C ${lx - 80 + 80 * sn(t * 0.6 + i)} ${ly - 200 - ph * 300} ${lx + 60 * sn(t * 0.4 + i)} ${ly - 400 - ph * 500} ${lx + 100 * sn(t * 0.3 + i)} ${ly - 600 - ph * 700}`} stroke="#c8a890" strokeOpacity={0.18 * (1 - ph)} strokeWidth={30 + ph * 60} fill="none" strokeLinecap="round" />; })}
    <path d={`M ${lx - 70} ${ly + 20} C ${lx - 60} ${ly - 30} ${lx + 60} ${ly - 30} ${lx + 70} ${ly + 20} L ${lx + 50} ${ly + 80} L ${lx - 50} ${ly + 80} Z`} fill={HITAM} />
    <Nyala x={lx} y={ly - 22} h={40} t={t} seed={8} asap={false} />
    <T jenis="dukun" x={800} y={1400} s={0.62} t={t} dir={-1} duduk={1} lx={lx} lenganA={[70 - salam * 30, 60 - salam * 40]} lenganB={[30, 80]} mulut={o.bicara ? Math.abs(sn(t * 5)) : 0} angguk={-4} seed={6} bayang={0} />
    <T jenis="sastro" x={250} y={1420} s={0.58} t={t} dir={1} duduk={1} lx={lx} lenganA={[50 + salam * 30, 40 - salam * 20]} angguk={12} seed={3} bayang={0} />
    <T jenis="ibu" x={110} y={1440} s={0.54} t={t} dir={1} duduk={1} lx={lx} lenganA={[60, 110]} lenganB={[50, 120]} angguk={18} seed={5} bayang={0} />
    <Akhir />
  </Kilas>); };

const Jabat: React.FC<SP> = ({ t }) => (<Kilas><rect width={W} height={H} fill="#140804" /><Lapis blur={10}><rect width={W} height={H} fill="#1a0c06" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 96} 0 L ${i * 96 + 30} ${H}`} stroke="#000" strokeOpacity={0.4} strokeWidth={24} />)}</Lapis><JabatTangan x={540} y={1000} s={1.25} t={t} /><Akhir /></Kilas>);

/** 24a. bungkusan kafan kecil di dasar liang, kain naik turun seperti bernapas; tanah runtuh sedikit */
const KafanSet: React.FC<SP> = ({ t, o }) => (<g>
  <rect width={W} height={H} fill="#070302" />
  <KafanKecil x={540} y={1100} s={1.3} t={t} gerak={o.gerak ?? 1} />
  <path d="M 0 0 L 1080 0 L 1080 560 C 900 620 200 620 0 560 Z" fill="#0a0503" />
  <path d="M 0 560 C 200 620 900 620 1080 560" stroke="#ffb060" strokeOpacity={0.35} strokeWidth={5} fill="none" />
  <Sinar x={860} y={420} r={520} t={t} seed={2} /><Senthir x={860} y={520} s={0.9} t={t} seed={2} />
  {Array.from({ length: 10 }, (_, i) => { const ph = (t * 0.5 + R(i, 7)) % 1; return <circle key={i} cx={200 + R(i, 8) * 700} cy={600 + ph * 600} r={3 + R(i, 9) * 4} fill="#2a140a" opacity={1 - ph} />; })}
  <Akhir />
</g>);

/** 24b, 26. penampang tanah: rumah dan nangka di atas, liang kubur bersambung lorong ke ruang di bawah rumah yang berpendar */
const Penampang: React.FC<SP> = ({ t, o }) => { const pal = PK.larut, gy = 520, sorot = o.sorot ?? 1;
  return (<g>
    <Langit pal={pal} t={t} bulan={[180, 230]} r={34} />
    <Lapis blur={1}><Bukit y={gy - 40} c={pal.lapis[1]} seed={5} tinggi={160} /></Lapis>
    <RumahKayu x={760} y={gy} s={0.42} t={t} c={pal.lapis[3]} />
    <Nangka x={250} y={gy} s={0.45} t={t} c={pal.lapis[3]} sorot={pal.sinar} />
    {[[140, 0.2], [260, 0.21], [380, 0.22]].map(([x, s], i) => <Kubur key={i} x={x} y={gy + 6} s={s} t={t} c={pal.lapis[3]} seed={i} />)}
    {/* lapisan tanah */}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M 0 ${gy + i * 300} C 300 ${gy + i * 300 + 30 * sn(i)} 700 ${gy + i * 300 - 30} 1080 ${gy + i * 300 + 10} L 1080 1920 L 0 1920 Z`} fill={['#1e0e06', '#160a05', '#100604', '#0a0403'][i]} />)}
    {Array.from({ length: 60 }, (_, i) => <ellipse key={i} cx={R(i, 31) * W} cy={gy + 20 + R(i, 32) * 1140} rx={6 + R(i, 33) * 22} ry={4 + R(i, 34) * 8} fill="#000" opacity={0.4} />)}
    {Array.from({ length: 6 }, (_, i) => <Akar key={i} x={180 + i * 30} y={gy} L={200 + R(i, 5) * 260} t={t} seed={i + 3} c="#0a0503" />)}
    {/* liang dan lorong */}
    {[[140, 0], [260, 1], [380, 2]].map(([x, i]) => <path key={i} d={`M ${x - 30} ${gy + 20} L ${x + 30} ${gy + 20} L ${x + 30} ${gy + 160} C ${x + 120} ${gy + 300 + i * 40} 500 ${gy + 520} 640 ${gy + 600} L 640 ${gy + 650} C 500 ${gy + 570} ${x + 90} ${gy + 360 + i * 40} ${x - 30} ${gy + 200} Z`} fill="#030101" />)}
    {/* ruang di bawah rumah */}
    <path d={`M 560 ${gy + 520} L 1000 ${gy + 520} L 1020 ${gy + 820} L 540 ${gy + 820} Z`} fill="#060201" />
    <path d={`M 800 ${gy} L 820 ${gy + 520}`} stroke="#2a1408" strokeWidth={14} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M 790 ${gy + 40 + i * 60} L 840 ${gy + 40 + i * 60}`} stroke="#2a1408" strokeWidth={8} />)}
    <Sinar x={780} y={gy + 700} r={360} t={t} seed={6} op={0.7 * sorot} c="#d0905a" />
    {[0, 1, 2].map((i) => <T key={i} jenis="bocah" x={660 + i * 110} y={gy + 815} s={0.12} t={t} dir={-1} duduk={1} lx={780} kuat={0.6 * sorot} seed={i + 30} bayang={0} />)}
    <Akhir />
  </g>); };

/** 26. lantai rumah dari samping: celah papan, pendar kuning tipis dari bawah */
const TanganSet: React.FC<SP> = ({ t, o }) => (<g>
  <rect width={W} height={H} fill="#080302" />
  <Lapis blur={10}><Gedek y1={660} c="#2a1208" /><rect width={W} height={660} fill="#000" opacity={0.55} /></Lapis>
  <Sinar x={860} y={420} r={520} t={t} seed={4} /><Lapis blur={4}><Senthir x={860} y={520} s={1.2} t={t} seed={4} /></Lapis>
  <TanganCelah x={600} y={960} s={1.6} t={t} keluar={o.keluar ?? 1} />
  <Akhir />
</g>);

// ───────────────────────── DAPUR DAN RUANG BAWAH ─────────────────────────
/** 27, 28a. dapur: tungku menyala, rak bambu, gentong; Wawan berlari masuk lalu berlutut mengungkit papan */
const Dapur: React.FC<SP> = ({ t, o }) => { const lx = 840, ly = 1300, lari = o.lari ?? 0, p = o._p ?? 0;
  const wx = lari ? mix(-80, 520, sm(p)) : 470;
  return (<g>
    <rect width={W} height={H} fill="#100604" />
    <Gedek y1={1400} c="#3a1a0a" /><rect width={W} height={1400} fill="#000" opacity={0.4} />
    <Sinar x={lx} y={ly - 120} r={860} t={t} seed={11} op={1.4} />
    {/* rak bambu, kendi, panci */}
    <path d="M 60 700 L 520 700 M 60 860 L 520 860" stroke={HITAM} strokeWidth={14} />
    {[100, 200, 330, 440].map((x, i) => <path key={i} d={`M ${x - 30} 700 C ${x - 40} 640 ${x - 20} 600 ${x} ${600 - i * 6} C ${x + 20} 600 ${x + 40} 640 ${x + 30} 700 Z`} fill={HITAM} />)}
    {[140, 300, 420].map((x, i) => <rect key={i} x={x - 40} y={780} width={80} height={80} rx={10} fill={HITAM} />)}
    <rect y={1400} width={W} height={520} fill="#1a0c06" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${i * 150} 1400 L ${i * 150 - 200} 1920`} stroke="#000" strokeOpacity={0.5} strokeWidth={4} />)}
    {lari === 0 && <path d={`M 380 1430 L 540 1430 L 520 1500 L 360 1500 Z`} fill="#010000" opacity={sm(p * 2)} />}
    <Tungku x={lx} y={ly + 120} s={0.9} t={t} />
    <path d={`M 960 1100 C 990 1000 1060 1000 1080 1100 L 1080 1400 L 960 1400 Z`} fill={HITAM} />
    <T jenis="wawan" x={wx} y={1470} s={0.58} t={t} dir={1} lx={lx} kuat={0.8} gerak={lari ? 'lari' : 'diam'} jarak={lari ? 600 * sm(p) : 0} seed={4}
      condong={lari ? 0 : 30} angguk={lari ? 0 : 30} lenganA={lari ? undefined : [70 + 16 * sn(t * 3), 30]} lenganB={lari ? undefined : [60 + 16 * sn(t * 3), 40]} bawaA={lari ? undefined : <Linggis pj={300} />} />
    <Akhir />
  </g>); };
const PapanSet: React.FC<SP> = ({ t, o }) => (<g>
  <rect width={W} height={H} fill="#0c0503" />
  <Sinar x={1000} y={500} r={900} t={t} seed={11} op={1.3} />
  <PapanUngkit x={620} y={1080} s={1.35} t={t} ungkit={o.ungkit ?? 1} />
  <Lapis blur={6}><Tungku x={1000} y={640} s={1.4} t={t} /></Lapis>
  <Akhir />
</g>);
/** 29. lubang lantai dari atas: tangga kayu menurun ke gelap, cahaya tungku jatuh di anak tangga pertama */
const LubangLantai: React.FC<SP> = ({ t }) => (<g>
  <rect width={W} height={H} fill="#1e0e06" />
  {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={i * 200 - 40} y={0} width={196} height={H} fill={i % 2 ? '#2a140a' : '#24120a'} /><path d={`M ${i * 200 - 40} 0 L ${i * 200 - 40} ${H}`} stroke="#000" strokeWidth={5} /></g>)}
  <path d="M 300 560 L 780 560 L 780 1500 L 300 1500 Z" fill="#000" />
  {Array.from({ length: 9 }, (_, i) => { const y = 640 + i * 110, k = 1 - i / 9; return <g key={i} opacity={k}><rect x={360} y={y} width={360} height={30} fill="#3a2010" /><path d={`M 360 ${y} L 720 ${y}`} stroke="#ffa050" strokeOpacity={0.6 * k} strokeWidth={4} /></g>; })}
  <path d="M 350 560 L 370 1500 M 730 560 L 710 1500" stroke="#2a1408" strokeWidth={18} opacity={0.8} />
  <path d="M 300 560 L 780 560" stroke="#ffb060" strokeOpacity={0.6} strokeWidth={6} />
  <Sinar x={1000} y={200} r={700} t={t} seed={11} op={1.2} />
  <g transform="translate(860 1000) rotate(-80)"><rect x={0} y={-140} width={170} height={700} fill="#3a1a0a" /></g>
  <Akhir />
</g>);
/** 30a. Wawan menuruni tangga dengan senter, sorot menembus debu ke ruang bawah */
const TurunTangga: React.FC<SP> = ({ t, o }) => { const p = o._p ?? 0, wy = mix(820, 1280, p), wx = mix(330, 470, p);
  return (<g>
    <rect width={W} height={H} fill="#060201" />
    <path d="M 0 0 L 1080 0 L 1080 560 L 0 560 Z" fill="#1a0c06" /><path d="M 0 560 L 1080 560" stroke="#ff9a48" strokeOpacity={0.5} strokeWidth={6} />
    <Sinar x={160} y={420} r={500} t={t} seed={11} op={0.9} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={160 + i * 70} y={580 + i * 100} width={120} height={22} fill="#2a1408" />)}
    <path d="M 150 560 L 860 1560" stroke="#2a1408" strokeWidth={20} />
    {Array.from({ length: 8 }, (_, i) => <Akar key={i} x={500 + i * 70} y={560} L={160 + R(i, 3) * 300} t={t} seed={i} c="#0e0604" />)}
    <SorotSenter x={wx + 60} y={wy - 330} sudut={35} L={1500} lebar={26} t={t} />
    <T jenis="wawan" x={wx} y={wy} s={0.5} t={t} dir={1} gerak="jalan" fase={tl(o) * 0.5} pjLangkah={0.6} lenganA={[70, 20]} lenganB={[30, 40]} angguk={14} lx={wx + 400} sorot="#ffe2a8" kuat={0.4} bayang={0} bawaA={<Senter x={0} y={0} rot={90} t={t} s={0.9} />} seed={4} />
    <Akhir />
  </g>); };
const SenterSet: React.FC<SP> = ({ t, o }) => { const on = sm(((o._p ?? 0) - 0.25) * 6);
  return (<g>
    <rect width={W} height={H} fill="#050201" />
    <SorotSenter x={620} y={980} sudut={-12} L={1400} lebar={30} t={t} op={on} />
    <path d={`M -100 ${1180 + 4 * sn(t * 2)} C 100 1140 300 1100 450 ${1060 + 4 * sn(t * 2)}`} stroke={HITAM} strokeWidth={150} strokeLinecap="round" fill="none" />
    <Senter x={350} y={1060} s={1.6} rot={-12} t={t} nyala={on} />
    <path d="M 380 1000 C 420 960 500 970 510 1010 C 520 1060 480 1100 420 1100 C 380 1100 360 1050 380 1000 Z" fill={HITAM} />
    {Array.from({ length: 8 }, (_, i) => <Akar key={i} x={300 + i * 100} y={0} L={300 + R(i, 7) * 400} t={t} seed={i + 9} c="#120804" />)}
    <Akhir />
  </g>); };
/** 31, 33, 34, 38, 40, 42. ruang bawah tanah: dinding tanah berakar, tikar, tiga anak duduk berjajar, sorot senter Wawan.
 *  o.berdiri = anak tengah berdiri, o.tunjuk = menunjuk ke belakang Wawan, o.ibu = Ibu berdiri di gelap belakang Wawan,
 *  o.sastro = Pak Sastro di mulut lubang atas membawa senthir */
const RuangBawah: React.FC<SP> = ({ t, o }) => { const terang = o.terang ?? 1, bd = o.berdiri ?? 0, fy = 1270;
  const wx = o.wx ?? 190, sud = o.sudut ?? 14, tb: [number, number] = o.tembok ?? (sud > 90 ? [140, 820] : [800, 1000]);
  return (<g>
    <rect width={W} height={H} fill="#0a0403" />
    {/* dinding tanah dengan pendar tempat sinar senter jatuh: tokoh terbaca sebagai siluet di depannya */}
    <defs><radialGradient id="rbTembok" cx={tb[0]} cy={tb[1]} r={560} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#8a6440" stopOpacity={0.9 * terang} /><stop offset="0.45" stopColor="#4a2e1a" stopOpacity={0.6 * terang} /><stop offset="1" stopColor="#0a0403" stopOpacity={0} /></radialGradient></defs>
    <rect width={W} height={fy} fill="url(#rbTembok)" />
    {Array.from({ length: 50 }, (_, i) => <ellipse key={i} cx={R(i, 51) * W} cy={300 + R(i, 52) * 960} rx={10 + R(i, 53) * 26} ry={5 + R(i, 54) * 10} fill="#120804" opacity={0.55} />)}
    <path d="M 0 0 L 1080 0 L 1080 330 C 800 370 300 350 0 310 Z" fill="#0e0604" />
    {Array.from({ length: 14 }, (_, i) => <Akar key={i} x={R(i, 41) * W} y={300 + R(i, 42) * 50} L={120 + R(i, 43) * 340} t={t} seed={i + 2} c="#140804" />)}
    {[60, 1010].map((x, i) => <path key={i} d={`M ${x} 320 L ${x + 8} ${fy}`} stroke="#1e0e06" strokeWidth={26} />)}
    <rect y={fy} width={W} height={H - fy} fill="#0c0503" />
    {/* mulut lubang dan tangga di kiri atas */}
    <path d="M 120 0 L 460 0 L 460 240 L 120 260 Z" fill={o.sastro ? '#4a2410' : '#1a0a04'} />
    {o.sastro && <Sinar x={300} y={150} r={460} t={t} seed={3} op={1.3} />}
    <path d="M 150 250 L 520 1260 M 280 240 L 650 1260" stroke="#24100a" strokeWidth={14} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${150 + i * 41} ${250 + i * 112} L ${280 + i * 41} ${240 + i * 113}`} stroke="#2a140a" strokeWidth={12} />)}
    {o.sastro && <T jenis="sastro" x={290} y={250} s={0.5} t={t} dir={1} lx={300} kuat={0.8} bayang={0} mulut={o.teriak ? 0.6 + 0.4 * Math.abs(sn(t * 7)) : 0} lenganA={[110, 20]} lenganB={[40, 40]} condong={18} angguk={10} seed={3} bawaB={<Senthir x={0} y={40} s={0.5} t={t} seed={3} tangkai />} />}
    {/* tikar dan tiga anak */}
    <path d={`M 480 ${fy - 10} L 1040 ${fy - 10} L 1080 ${fy + 70} L 440 ${fy + 70} Z`} fill="#3a2410" opacity={0.8 * terang} />
    <SorotSenter x={sud > 90 ? wx - 140 : wx + 140} y={fy - 300} sudut={sud} L={1300} lebar={30} t={t} op={terang} />
    {[0, 1, 2].map((i) => { const tengah = i === 1, naik = tengah ? bd : 0, tj = tengah && o.tunjuk;
      return <T key={i} jenis="bocah" x={600 + i * 160} y={fy + 10} s={0.46} t={t} dir={-1} duduk={1 - naik} lx={wx} sorot="#ffe2a8" kuat={0.8 * terang} bayang={0}
        noleh={0.3 + 0.1 * sn(t * 0.4 + i)} angguk={6 * sn(t * 0.5 + i)} lenganA={tj ? [100, 4] : [40, 100]} lenganB={[40, 110]} mulut={tengah && o.bicara ? Math.abs(sn(t * 6)) * 0.6 : 0} seed={i + 30} />; })}
    {/* Wawan dengan senter */}
    <T jenis="wawan" x={wx} y={fy + 30} s={0.56} t={t} dir={sud > 90 ? -1 : 1} lx={sud > 90 ? 0 : 1080} sorot="#ffe2a8" kuat={0.45} bayang={0} lenganA={[80, 10]} lenganB={[20, 30]} noleh={o.wnoleh ?? 0} angguk={o.wangguk ?? 4} seed={4}
      bawaA={<Senter x={0} y={0} rot={90} t={t} s={0.9} />} />
    {o.ibu && <g opacity={o.ibu}><T jenis="ibu" x={o.ibuX ?? 30} y={fy + 40} s={0.58} t={t} dir={1} lx={wx + 300} sorot="#ffe2a8" kuat={0.35 + (sud > 90 ? 0.4 : 0)} bayang={0} noleh={0.45} angguk={-4} ubah={0.15} seed={9} />
      {[0, 1].map((i) => <circle key={i} cx={(o.ibuX ?? 30) + 22 + i * 18} cy={fy + 40 - 520} r={3} fill="#f0e0b0" opacity={0.75} />)}</g>}
    <Lapis blur={8}><path d={`M 0 1920 L 0 ${fy + 120} C 200 ${fy + 160} 400 ${fy + 260} 500 1920 Z`} fill={GELAP} /></Lapis>
    <rect width={W} height={H} fill="#000" opacity={0.1 + 0.2 * (1 - terang)} />
    <Akhir />
  </g>); };

// ───────────────────────── EPISODE ─────────────────────────
export const SASTRO: Cerita = {
  id: 'sastro', judul: 'Kuburan di Belakang Rumah', fps: 60, audio: 'vo/sastro-campur.mp3', ekor: 1.6,
  kalimat: KALIMAT, label: { Wawan: 'WAWAN', Sastro: 'PAK SASTRO', Ibu: 'IBU', Anak: 'ANAK' },
  sets: { RumahMalam, KamarLahir, Gali, CangkulSet, HalamanPagi, TigaKubur, PintuBelakang, KebunJalan, Kepala, IbuDekat, BocahDekat, Bahu, DuaKubur, NisanSet, KilasMakam, Condong, Emper, ApiDekat, PasanganMuda, JalanDukun, Gubuk, Jabat, KafanSet, Penampang, TanganSet, Dapur, PapanSet, LubangLantai, TurunTangga, SenterSet, RuangBawah },
  shots: [
    // 0 Selama dua puluh tahun menikah, | setiap kali istrinya melahirkan, | Pak Sastro selalu menggali | satu kuburan di belakang rumah.
    { k: 0, b: 1.1, set: 'RumahMalam', cam: 'WIDE', isi: 'rumah kayu dari kebun belakang, malam, tiga gundukan kecil di bawah nangka' },
    { k: 0, b: 1, set: 'KamarLahir', cam: 'DI', isi: 'istri baru melahirkan menimang bayi di amben, Pak Sastro menoleh ke pintu' },
    { k: 0, b: 1.2, set: 'Gali', cam: 'PAN KANAN', isi: 'Pak Sastro menggali di bawah nangka diterangi senthir', o: { dalam: 0 } },
    { k: 0, b: 0.8, set: 'CangkulSet', cam: 'CU', isi: 'mata cangkul menghantam tanah berakar' },
    // 1 Anehnya, tidak pernah ada bayi yang meninggal.
    { k: 1, set: 'HalamanPagi', cam: 'DO', isi: 'pagi hari, anak-anak sehat berlarian, Ibu menjemur kain' },
    // 2 Lalu... sebenarnya untuk siapa kuburan itu?
    { k: 2, set: 'TigaKubur', cam: 'DI', isi: 'tiga gundukan kubur kecil tanpa nama, kabut' },
    // 3 Suatu malam, anak sulungnya, Wawan, | menemukan ayahnya | sedang menggali tanah di bawah pohon nangka.
    { k: 3, b: 1, set: 'PintuBelakang', cam: 'STATIK', isi: 'Wawan keluar dari pintu belakang yang terang', o: { siapa: 'wawan', noleh: 0.2 } },
    { k: 3, b: 1, set: 'KebunJalan', cam: 'DI', isi: 'dari belakang Wawan menembus rumpun pisang menuju cahaya senthir' },
    { k: 3, b: 1.2, set: 'Gali', cam: 'WIDE', isi: 'Pak Sastro dalam lubang sepinggang, Wawan muncul di tepi kebun', o: { dalam: 0.5, wawan: [960, 1420], sx: 460 } },
    // 4 Ayah! Sedang apa malam-malam begini?
    { k: 4, set: 'Kepala', cam: 'CU', isi: 'Wawan memanggil ayahnya', o: { jenis: 'wawan', dir: -1, bicara: 1, kernyit: 0.4 } },
    // 5 Pak Sastro langsung menutup lubang itu.
    { k: 5, set: 'Gali', cam: 'STATIK', isi: 'Pak Sastro buru-buru menimbun lubang', o: { menggali: 1, tutupR: [0.1, 1], wawan: [900, 1440] } },
    // 6 Kamu masuk rumah! Jangan ikut campur!
    { k: 6, set: 'Kepala', cam: 'CU', isi: 'Pak Sastro membentak, alis mengernyit', o: { jenis: 'sastro', bicara: 1, kernyit: 1 } },
    // 7 Wawan tidak puas.
    { k: 7, set: 'Bahu', cam: 'STATIK', isi: 'dari belakang bahu Wawan ke ayahnya di bawah nangka', o: { depan: 'wawan' } },
    // 8 Ini sudah ketiga kalinya aku melihat Ayah menggali kuburan. | Sebenarnya siapa yang mau dikubur?
    { k: 8, b: 1.3, set: 'DuaKubur', cam: 'WIDE', isi: 'dua sosok di antara deretan kubur kecil, Wawan menunjuk', o: { bicara: 1 } },
    { k: 8, b: 0.9, set: 'NisanSet', cam: 'DI', isi: 'nisan papan tanpa nama, tangan Wawan menunjuk' },
    // 9 Pak Sastro menatap anaknya lama.
    { k: 9, set: 'Kepala', cam: 'DI', isi: 'Pak Sastro menatap lama, diam', o: { jenis: 'sastro', tunduk: 4, kuat: 0.8 } },
    // 10 Kamu masih ingat adikmu | yang lahir lima tahun lalu?
    { k: 10, b: 1, set: 'Bahu', cam: 'STATIK', isi: 'dari belakang bahu Pak Sastro ke Wawan', o: { depan: 'sastro', bicara: 0 } },
    { k: 10, b: 1.1, set: 'KamarLahir', cam: 'WIDE FADE', isi: 'kilas balik: bayi yang lahir lima tahun lalu', o: { kilas: 1, noleh: 0 } },
    // 11 Wawan mengangguk.
    { k: 11, set: 'Kepala', cam: 'CU', isi: 'Wawan mengangguk pelan', o: { jenis: 'wawan', dir: -1, angguk: 1 } },
    // 12 Tapi adik meninggal waktu bayi, Yah.
    { k: 12, set: 'KilasMakam', cam: 'WIDE FADE', isi: 'kilas balik: Pak Sastro menggendong kafan kecil ke liang' },
    // 13 Pak Sastro menggeleng.
    { k: 13, set: 'Kepala', cam: 'CU', isi: 'Pak Sastro menggeleng pelan', o: { jenis: 'sastro', geleng: 1, kernyit: 0.4 } },
    // 14 Siapa bilang adikmu meninggal?
    { k: 14, set: 'Condong', cam: 'DI', isi: 'sudut rendah: Pak Sastro mencondongkan badan' },
    // 15 Wawan terdiam.
    { k: 15, set: 'Kepala', cam: 'CU', isi: 'Wawan terdiam, mata melebar', o: { jenis: 'wawan', dir: -1, melotot: 1, keringat: 1 } },
    // 16 Belum sempat ia bertanya, | ibunya keluar dari rumah sambil menangis.
    { k: 16, b: 0.8, set: 'Gali', cam: 'STATIK', isi: 'pintu belakang tiba-tiba terbuka, cahaya tumpah', o: { menggali: 0, bukaR: [0, 1], wawan: [700, 1440], wnoleh: 0.6, rumah: [860, 1300, 0.46] } },
    { k: 16, b: 1.2, set: 'PintuBelakang', cam: 'PAN KIRI', isi: 'Ibu keluar sambil menangis menutup wajah', o: { siapa: 'ibu', dir: -1, jalan: 50 } },
    // 17 Sudah, Pak! Cukup! | Jangan libatkan anak kita lagi!
    { k: 17, b: 1.1, set: 'Gali', cam: 'STATIK', isi: 'Ibu menarik lengan Pak Sastro', o: { menggali: 0, ibu: [660, 1440], ibuDir: -1, ibuLengan: [90, 10], lenganA: [70, 0], noleh: 0.2, wawan: [960, 1460] } },
    { k: 17, b: 1, set: 'IbuDekat', cam: 'CU', isi: 'wajah Ibu menangis memohon', o: { nangis: 1, bicara: 1 } },
    // 18 Wawan semakin bingung.
    { k: 18, set: 'Gali', cam: 'DO', isi: 'Wawan berdiri di antara ayah dan ibunya', o: { menggali: 0, ibu: [380, 1460], ibuDir: 1, sx: 240, wawan: [620, 1480], wnoleh: 0.5, lampu: [820, 1470, 0.8] } },
    // 19 Ada apa ini, Bu?
    { k: 19, set: 'Kepala', cam: 'CU', isi: 'Wawan bertanya pada ibunya', o: { jenis: 'wawan', dir: 1, bicara: 1, kernyit: 0.6 } },
    // 20 Ibunya akhirnya membuka rahasia | yang disimpan selama bertahun-tahun.
    { k: 20, b: 1.2, set: 'Emper', cam: 'DO', isi: 'Ibu bercerita di amben emper, Wawan menunduk' },
    { k: 20, b: 0.9, set: 'ApiDekat', cam: 'DI FADE', isi: 'nyala senthir dekat, masa lalu dimulai' },
    // 21 Dulu, saat mereka belum memiliki keturunan, | Pak Sastro meminta bantuan | seorang dukun.
    { k: 21, b: 1.1, set: 'PasanganMuda', cam: 'WIDE FADE', isi: 'kilas balik: pasangan muda murung, ayunan bayi kosong' },
    { k: 21, b: 1, set: 'JalanDukun', cam: 'PAN KANAN', isi: 'senja, pasangan berjalan ke gubuk dukun' },
    { k: 21, b: 0.9, set: 'Gubuk', cam: 'DI', isi: 'dalam gubuk, dukun bersila di depan pedupaan' },
    // 22 Sebagai gantinya, | keluarga mereka harus menyerahkan satu anak setiap lima tahun.
    { k: 22, b: 1, set: 'Kepala', cam: 'CU', isi: 'dukun mengucap syarat', o: { jenis: 'dukun', dir: -1, bicara: 1, latar: 'gubuk', lampu: [200, 1100] } },
    { k: 22, b: 1.2, set: 'Jabat', cam: 'DI', isi: 'jabat tangan perjanjian di atas kemenyan' },
    // 23 Tetapi | ada sesuatu yang tidak pernah diberitahukan dukun itu.
    { k: 23, b: 0.6, set: 'Gubuk', cam: 'STATIK', isi: 'dukun melepas tangan, pasangan menunduk', o: { salamR: [1, 0] } },
    { k: 23, b: 1.4, set: 'Kepala', cam: 'DI', isi: 'dukun tersenyum tipis dalam asap', o: { jenis: 'dukun', dir: -1, latar: 'gubuk', lampu: [200, 1100], mulut: 0.15, kernyit: 0.3 } },
    // 24 Anak-anak yang diserahkan | ternyata tidak pernah mati.
    { k: 24, b: 1, set: 'KafanSet', cam: 'DI', isi: 'bungkusan kafan kecil di dasar liang' },
    { k: 24, b: 1, set: 'KafanSet', cam: 'CU', isi: 'kain kafan naik turun, ada yang bernapas', o: { gerak: 2.2 }, kam: { z: [1.25, 1.35], f: [540, 1050] } },
    // 25 Mereka masih hidup...
    { k: 25, set: 'TanganSet', cam: 'STATIK', isi: 'tangan kecil pucat menjulur dari celah papan', o: { keluarR: [0, 1] } },
    // 26 Di bawah rumah itu.
    { k: 26, set: 'Penampang', cam: 'TILT TURUN', isi: 'penampang tanah: lorong dari kubur ke ruang di bawah rumah' },
    // 27 Wawan langsung berlari menuju dapur.
    { k: 27, set: 'Dapur', cam: 'PAN KANAN', isi: 'Wawan berlari masuk dapur', o: { lari: 1 } },
    // 28 Ia mengangkat papan lantai | yang sudah lama dipaku.
    { k: 28, b: 1, set: 'Dapur', cam: 'STATIK', isi: 'Wawan berlutut mengungkit papan dengan linggis' },
    { k: 28, b: 1, set: 'PapanSet', cam: 'CU', isi: 'paku berkarat tercabut, papan terangkat', o: { ungkitR: [0, 1] } },
    // 29 Di bawahnya terdapat sebuah tangga menuju ruang gelap.
    { k: 29, set: 'LubangLantai', cam: 'DI', isi: 'lubang lantai, tangga kayu menurun ke gelap' },
    // 30 Dan dari dalam ruangan itu | terdengar suara anak-anak.
    { k: 30, b: 1.1, set: 'TurunTangga', cam: 'TILT TURUN', isi: 'Wawan menuruni tangga dengan senter' },
    { k: 30, b: 1, set: 'Kepala', cam: 'CU', isi: 'Wawan menoleh mendengar suara anak-anak', o: { jenis: 'wawan', dir: 1, latar: 'gua', lampu: [60, 1500], melotot: 0.6, keringat: 1 } },
    // 31 Kak... akhirnya Kakak datang juga.
    { k: 31, set: 'BocahDekat', cam: 'DI', isi: 'wajah anak separuh tersorot, berbicara', o: { bicara: 1, sorot: 0.6, senyum: 0.5 } },
    // 32 Wawan menyorotkan senter.
    { k: 32, set: 'SenterSet', cam: 'STATIK', isi: 'senter menyala, sinar menembus debu' },
    // 33 Ada tiga anak kecil duduk berjajar.
    { k: 33, set: 'RuangBawah', cam: 'WIDE', isi: 'tiga anak duduk berjajar di tikar, tersorot senter' },
    // 34 Salah satunya berdiri dan berkata:
    { k: 34, set: 'RuangBawah', cam: 'STATIK', isi: 'anak tengah berdiri', o: { berdiriR: [0, 1] }, kam: { z: [1.15, 1.2], f: [760, 1080] } },
    // 35 Kak, jangan percaya Ibu...
    { k: 35, set: 'BocahDekat', cam: 'CU', isi: 'anak berbisik memperingatkan', o: { bicara: 1, sorot: 1, seed: 3, miring: -3 } },
    // 36 Wawan gemetar.
    { k: 36, set: 'Kepala', cam: 'CU', isi: 'Wawan gemetar, keringat', o: { jenis: 'wawan', dir: 1, latar: 'gua', lampu: [60, 1500], gemetar: 1, keringat: 1, melotot: 0.4 } },
    // 37 Kenapa?
    { k: 37, set: 'RuangBawah', cam: 'STATIK', isi: 'dari dekat Wawan bertanya pelan', o: { berdiri: 1, wangguk: 10 }, kam: { z: [1.35, 1.4], f: [300, 1000] } },
    // 38 Anak itu menunjuk | ke arah ibunya yang berdiri di belakang.
    { k: 38, b: 1, set: 'RuangBawah', cam: 'STATIK', isi: 'anak menunjuk ke belakang Wawan', o: { berdiri: 1, tunjuk: 1 } },
    { k: 38, b: 1, set: 'RuangBawah', cam: 'DI', isi: 'Ibu berdiri diam di gelap di belakang Wawan', o: { berdiri: 1, tunjuk: 1, ibuR: [0.2, 1], wnoleh: 0.3 }, kam: { f: [260, 1000], z: [1.2, 1.3] } },
    // 39 Karena Ibu bukan manusia yang melahirkan kita.
    { k: 39, set: 'BocahDekat', cam: 'DI', isi: 'anak berkata pelan, mata lurus', o: { bicara: 1, sorot: 0.8, seed: 3, lirik: 0 } },
    // 40 Tiba-tiba Pak Sastro berteriak dari atas tangga.
    { k: 40, set: 'RuangBawah', cam: 'TILT NAIK', isi: 'Pak Sastro muncul di mulut lubang membawa senthir', o: { berdiri: 1, sastro: 1, teriak: 1, ibu: 1 } },
    // 41 WAWAN! JANGAN LIHAT WAJAHNYA!
    { k: 41, set: 'Kepala', cam: 'CU', isi: 'Pak Sastro berteriak', o: { jenis: 'sastro', dir: 1, mulut: 1, melotot: 1, kernyit: 1, latar: 'gua', lampu: [300, 600] } },
    // 42 Namun terlambat.
    { k: 42, set: 'RuangBawah', cam: 'STATIK', isi: 'Wawan sudah menoleh, sorot senter jatuh ke Ibu', o: { berdiri: 1, ibu: 1, wnoleh: 0, sudut: 205, wx: 460, ibuX: 140 } },
    // 43 Perempuan yang selama ini dipanggilnya Ibu | perlahan tersenyum.
    { k: 43, b: 1, set: 'IbuDekat', cam: 'DI', isi: 'wajah Ibu tenang dalam sorot senter', o: { latar: 'gua', lampu: [60, 1700], senyum: 0, lirik: 0.3 } },
    { k: 43, b: 1, set: 'IbuDekat', cam: 'CU', isi: 'Ibu perlahan tersenyum', o: { latar: 'gua', lampu: [60, 1700], senyumR: [0, 1], ubahR: [0, 0.15] } },
    // 44 Dan wajahnya mulai berubah.
    { k: 44, set: 'IbuDekat', cam: 'DI', isi: 'wajah Ibu berubah: kulit retak, mata hitam, mulut melebar', o: { latar: 'gua', lampu: [60, 1700], senyum: 1, ubahR: [0.15, 1] } },
  ],
};
