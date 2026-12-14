import React from 'react';
import { Cerita, SP } from '../tipe';
import { PL, PalL, R, sn, cl, sm, mix, Lapis, Bayangan, BayangTanah, BayangDinding, Kabut, KainLayar, HITAM, W, H, Api, Obor, Teplok, Cahaya, denyut, uid } from './alat';
import { Sosok, SosokP, Pentung, Tongkat } from './sosok';
import { LangitL, Gunung, Rimbun, Nyiur, Pisang, RumahLimasan, PagarBambu, SawahL, PematangL, JalanKampung, PosRonda, Keranda, Lincak, Kunang, Pipit } from './desa';
import { KepalaDekat, WajahLampor, PintuDalam, MejaMakan, BayiAmben, BayiDekat, TanganKetuk, SandalKafan, JamDinding, KentonganDekat } from './dekat';
import { KALIMAT } from './waktu';

// "Lampor": cerita horor Jawa. Semua tokoh, latar dan benda dibuat baru untuk video ini.
// Daftar periksa tiap shot: satu cahaya hangat terlihat (matahari, obor, teplok), satu objek utama detail,
// tokoh kecil di dunia berlapis (depan, tengah, belakang), framing beda dari shot sebelumnya,
// bayangan menjauhi cahaya, kepala tokoh, rambut, kain, pohon dan air selalu bergerak.
const GELAP = '#050201';
const tl = (o: Record<string, any>) => (o._p ?? 0) * (o._dur ?? 1);
const Akhir: React.FC = () => <KainLayar />;

/** tokoh siluet dengan sorot tepi dari arah lampu dan bayangan jatuh di tanah menjauhi lampu */
/** api = benda di tangan (obor) digambar ulang di atas siluet agar nyalanya tetap berwarna */
const T: React.FC<SosokP & { lx?: number; sorot?: string; kuat?: number; bayang?: number; api?: boolean }> = ({ lx, sorot = '#ffb468', kuat = 0.6, bayang = 0.12, api = false, ...p }) => {
  const arah = lx === undefined ? 0 : lx < p.x ? -1 : 1;
  return (<g>
    {bayang > 0 && lx !== undefined && <BayangTanah x={p.x} y={p.y} arah={-arah} panjang={bayang} op={0.5}><Sosok {...p} /></BayangTanah>}
    <Bayangan arah={arah} sorot={sorot} kuat={kuat}><Sosok {...p} /></Bayangan>
    {api && <Sosok {...p} warna="none" />}
  </g>);
};
/** latar luar: langit, gunung berkabut, rimbun pohon */
const Jauh: React.FC<{ pal: PalL; t: number; sumber?: [number, number] | null; r?: number; bulan?: boolean; y?: number; bintang?: number; awan?: number }> = ({ pal, t, sumber = [760, 1000], r = 60, bulan = false, y = 1080, bintang = 0, awan = 1 }) => (<g>
  <LangitL pal={pal} t={t} sumber={sumber} r={r} bulan={bulan} bintang={bintang} awan={awan} />
  <Lapis blur={3}><Gunung y={y - 30} c={pal.lapis[0]} seed={3} puncak={330} tinggi={430} /></Lapis>
  <Kabut y={y - 40} c={pal.kabut} op={0.32} t={t} />
  <Lapis blur={1.6}><Rimbun y={y + 10} c={pal.lapis[1]} t={t} seed={5} tinggi={150} /></Lapis>
  <Kabut y={y + 20} c={pal.kabut} op={0.2} t={t + 30} tebal={60} />
</g>);
/** daun dan rumput kabur besar di tepi bingkai (lapis depan) */
const DaunDepan: React.FC<{ t: number; sisi?: -1 | 1; y?: number; blur?: number; c?: string; n?: number }> = ({ t, sisi = -1, y = 1560, blur = 12, c = GELAP, n = 9 }) => (<Lapis blur={blur}>
  {Array.from({ length: n }, (_, i) => { const x0 = sisi < 0 ? -40 + i * 26 : W + 40 - i * 26, a = sisi * (0.3 + i * 0.1) + 0.06 * sn(t * 0.8 + i), L = 380 + R(i, 3) * 380, ex = x0 + Math.sin(a) * L, ey = y - Math.cos(a) * L;
    return <path key={i} d={`M ${x0 - 14} ${y + 300} Q ${x0 + Math.sin(a) * L * 0.4} ${y - L * 0.6} ${ex} ${ey} Q ${x0 + Math.sin(a) * L * 0.4 + 20} ${y - L * 0.5} ${x0 + 18} ${y + 300} Z`} fill={c} />; })}
</Lapis>);
/** latar kabur untuk close-up: langit, rumah dan pohon jauh tak fokus, sumber cahaya terlihat */
const LatarDekat: React.FC<{ pal: PalL; t: number; lampu: [number, number]; jenis: 'matahari' | 'teplok' | 'obor' | 'bulan'; rumah?: boolean }> = ({ pal, t, lampu, jenis, rumah = true }) => (<g>
  <LangitL pal={pal} t={t} sumber={jenis === 'matahari' || jenis === 'bulan' ? lampu : null} r={jenis === 'bulan' ? 46 : 90} bulan={jenis === 'bulan'} bintang={jenis === 'bulan' ? 0.6 : 0} />
  <Lapis blur={9}>
    <Rimbun y={1200} c={pal.lapis[1]} t={t} seed={11} tinggi={260} />
    {rumah && <RumahLimasan x={260} y={1320} s={0.9} c={pal.lapis[2]} t={t} lampu={jenis === 'teplok' ? 1 : 0} pintu={0} />}
    <Nyiur x={900} y={1300} s={1.1} c={pal.lapis[2]} t={t} condong={-6} />
    <rect y={1300} width={W} height={700} fill={pal.lapis[3]} />
  </Lapis>
  {jenis === 'teplok' && <g><Cahaya x={lampu[0]} y={lampu[1] - 50} r={420} t={t} seed={3} /><Lapis blur={4}><Teplok x={lampu[0]} y={lampu[1]} s={1.3} t={t} seed={3} /></Lapis></g>}
  {jenis === 'obor' && <g><Cahaya x={lampu[0]} y={lampu[1] - 330} r={460} t={t} seed={5} c="#ff8a38" /><Lapis blur={5}><Obor x={lampu[0]} y={lampu[1]} s={1.2} t={t} seed={5} angin={0.25} /></Lapis></g>}
</g>);
/** ruang dalam rumah kayu: dinding papan, lantai tanah, jendela berterali dengan sinar pagi, atau teplok di dinding saat malam */
const Ruang: React.FC<{ t: number; malam?: boolean; lx?: number; ly?: number; lantai?: number; terang?: number; bayang?: React.ReactNode; children?: React.ReactNode }> = ({ t, malam = false, lx = 820, ly = 760, lantai = 1460, terang = 1, bayang, children }) => {
  const id = uid(), war = malam ? '#ff9a48' : '#ffd08a';
  return (<g>
    <defs><radialGradient id={id + 'd'} cx={lx / W} cy={ly / H} r="0.75"><stop offset="0" stopColor={malam ? '#7a3c1c' : '#8a5a34'} stopOpacity={terang} /><stop offset="0.45" stopColor={malam ? '#2a120a' : '#3a2214'} /><stop offset="1" stopColor="#0a0403" /></radialGradient>
      <linearGradient id={id + 's'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={war} stopOpacity={0.4} /><stop offset="1" stopColor={war} stopOpacity={0} /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#${id}d)`} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 96 + 4} 0 L ${i * 96 + 4} ${lantai}`} stroke="#000" strokeOpacity={0.35} strokeWidth={4} />)}
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${R(i, 2) * W} ${R(i, 3) * lantai} l ${8 + R(i, 4) * 30} ${2 - R(i, 5) * 4}`} stroke="#000" strokeOpacity={0.2} strokeWidth={2} />)}
    {!malam && <g><rect x={lx - 130} y={ly - 190} width={260} height={300} fill="#ffe8b8" /><rect x={lx - 130} y={ly - 190} width={260} height={300} fill="none" stroke="#0a0403" strokeWidth={26} />
      {[-65, 0, 65].map((k) => <rect key={k} x={lx + k - 7} y={ly - 190} width={14} height={300} fill="#0a0403" />)}
      <path d={`M ${lx - 130} ${ly + 110} L ${lx + 130} ${ly + 110} L ${lx - 260} ${lantai + 380} L ${lx - 880} ${lantai + 380} Z`} fill={`url(#${id}s)`} style={{ mixBlendMode: 'screen' }} />
      {Array.from({ length: 16 }, (_, i) => { const ph = ((t * 0.05 + R(i, 7)) % 1); return <circle key={i} cx={lx - 200 - ph * 400 + R(i, 8) * 200} cy={ly + 200 + R(i, 9) * 600} r={2} fill="#ffe0a0" opacity={0.4 * sn(ph * Math.PI)} />; })}</g>}
    {malam && <g><Cahaya x={lx} y={ly - 60} r={560} t={t} seed={7} /><Teplok x={lx} y={ly} s={1.1} t={t} seed={7} /></g>}
    {bayang}
    <rect y={lantai} width={W} height={H - lantai} fill="#0c0503" />
    <path d={`M 0 ${lantai} L ${W} ${lantai}`} stroke={war} strokeOpacity={0.25} strokeWidth={3} />
    {children}
  </g>);
};

// ───────────────────────── PAGI: TIGA RUMAH KOSONG ─────────────────────────
/** 1. Desa Karangrejo saat fajar: tiga rumah limasan di tepi jalan kampung, warga kecil berdatangan */
const DesaPagi: React.FC<SP> = ({ t }) => { const pal = PL.subuh, lx = 300, gy = 1150;
  const w = (x: number, sd: number, j: SosokP['jenis'], dir: 1 | -1, v = 0) => <T key={sd} jenis={j} x={x + v * t} y={gy + (sd % 3) * 14} s={0.12} t={t} dir={dir} gerak={v ? 'jalan' : 'diam'} jarak={Math.abs(v * t)} seed={sd} lx={lx} noleh={v ? 0 : 0.3 * sn(t * 0.6 + sd)} />;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[lx, 990]} r={64} />
    <Lapis blur={0.8}>{[200, 540, 880].map((x, i) => <RumahLimasan key={i} x={x} y={gy} s={0.3} c={pal.lapis[2]} t={t} seed={i} balik={i === 2} />)}
      <Nyiur x={380} y={gy} s={0.5} c={pal.lapis[2]} t={t} condong={5} /><Nyiur x={710} y={gy} s={0.42} c={pal.lapis[2]} t={t} condong={-4} seed={2} /></Lapis>
    <JalanKampung y0={gy} y1={1920} vx={540} c={pal.tanah} terang={pal.sinar} t={t} lebar={1500} />
    <PagarBambu x0={-20} x1={420} y={gy + 40} c={pal.lapis[3]} s={0.6} /><PagarBambu x0={660} x1={1100} y={gy + 40} c={pal.lapis[3]} s={0.6} seed={3} />
    {w(170, 1, 'warga', 1)}{w(240, 2, 'wargaP', -1)}{w(520, 3, 'wargaTua', 1)}{w(600, 4, 'warga', -1)}{w(860, 5, 'wargaP', -1)}{w(980, 6, 'warga', -1, -40)}{w(330, 7, 'anak', 1, 28)}
    <Kabut y={gy + 60} c={pal.kabut} op={0.25} t={t + 10} tebal={70} />
    <Nyiur x={40} y={1500} s={1.3} c={GELAP} t={t} condong={8} seed={4} /><Pisang x={1030} y={1520} s={1.2} c={GELAP} t={t} seed={2} />
    <DaunDepan t={t} sisi={-1} y={1600} /><Akhir />
  </g>); };

/** 2. menyusuri tiga rumah: warga mengetuk pintu, mengintip jendela, ibu menutup mulut */
const TigaRumah: React.FC<SP> = ({ t }) => { const pal = PL.pagi, lx = 990, gy = 1240, ket = Math.max(0, sn(t * 7)) ** 2;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[lx, 930]} r={58} y={1060} />
    <Lapis blur={1.2}><RumahLimasan x={900} y={1120} s={0.32} c={pal.lapis[1]} t={t} seed={4} /></Lapis>
    <RumahLimasan x={260} y={gy} s={0.62} c={pal.lapis[2]} t={t} seed={1} garis={pal.sinar} />
    <RumahLimasan x={760} y={gy - 30} s={0.48} c={pal.lapis[2]} t={t} seed={2} balik />
    <rect y={gy} width={W} height={700} fill={pal.lapis[3]} />
    <T jenis="warga" x={250} y={gy - 4} s={0.2} t={t} dir={1} lenganA={[95 + 25 * ket, 60 - 30 * ket]} seed={2} lx={lx} />
    <T jenis="wargaTua" x={160} y={gy - 4} s={0.19} t={t} dir={1} seed={3} lx={lx} noleh={0.15 + 0.1 * sn(t)} />
    <T jenis="wargaP" x={400} y={gy + 6} s={0.19} t={t} dir={-1} lenganA={[150, 120]} seed={4} lx={lx} />
    <T jenis="warga" x={680} y={gy - 30} s={0.16} t={t} dir={1} lenganA={[120, 40]} angguk={6} seed={5} lx={lx} />
    <T jenis="anak" x={560} y={gy + 10} s={0.15} t={t} dir={1} seed={6} lx={lx} noleh={0.4} />
    <PagarBambu x0={-20} x1={1100} y={gy + 110} c={GELAP} s={0.9} rusak={0.2} />
    <DaunDepan t={t} sisi={1} y={1620} /><Akhir />
  </g>); };

/** 3. pintu dari dalam: palang kayu masih terpasang, cahaya pagi menembus celah, kaki warga di luar, daun pintu didorong */
const PintuKunci: React.FC<SP> = ({ t, o }) => (<Ruang t={t} lx={160} ly={520} lantai={1480} terang={0.8}>
  <PintuDalam x={560} y={1480} s={1.05} t={t} dorong={o.dorong ?? 0.6} palang={1} cahaya="#ffcf8a" />
  <Lapis blur={10}><path d="M 0 1480 L 120 1100 L 160 1480 Z" fill={GELAP} /></Lapis>
  <Akhir />
</Ruang>);

/** 4. meja makan yang ditinggalkan: nasi dan lauk masih utuh, teh masih mengepul, sinar pagi dari jendela */
const MejaSaji: React.FC<SP> = ({ t }) => (<Ruang t={t} lx={830} ly={720} lantai={1420}>
  <Bayangan arah={1} sorot="#ffd08a" kuat={0.55}><MejaMakan x={470} y={1420} s={1.05} t={t} /></Bayangan>
  <BayangTanah x={470} y={1420} arah={-1} panjang={0.18} op={0.4}><MejaMakan x={470} y={1420} s={1.05} t={t} c="#000" uap={0} /></BayangTanah>
  <Lapis blur={8}><rect x={-40} y={300} width={120} height={1200} fill={GELAP} /></Lapis>
  <Akhir />
</Ruang>);

/** 5. kamar: bayi tidur sendirian di amben berkelambu, kain tirai bergoyang */
const BayiKamar: React.FC<SP> = ({ t }) => (<Ruang t={t} lx={240} ly={680} lantai={1430}>
  <Bayangan arah={-1} sorot="#ffd08a" kuat={0.5}><BayiAmben x={600} y={1430} s={0.95} t={t} /></Bayangan>
  {[0, 1, 2].map((i) => <path key={i} d={`M ${120 + i * 40} 480 C ${130 + i * 40 + 20 * sn(t * 0.7 + i)} 640 ${110 + i * 40 + 26 * sn(t * 0.6 + i)} 780 ${130 + i * 40} 900`} stroke="#0a0403" strokeWidth={30} fill="none" opacity={0.85} />)}
  <Akhir />
</Ruang>);

/** 6. wajah bayi tertidur dekat, napas pelan */
const BayiDekatSet: React.FC<SP> = ({ t }) => (<Ruang t={t} lx={250} ly={600} lantai={1500} terang={0.7}>
  <Lapis blur={6}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-40 + i * 300} 0 C ${-20 + i * 300 + 30 * sn(t * 0.5 + i)} 600 ${-60 + i * 300} 1100 ${-30 + i * 300} 1500`} stroke="#e8d2b0" strokeOpacity={0.06} strokeWidth={90} fill="none" />)}</Lapis>
  <BayiDekat x={420} y={1180} s={1.35} t={t} />
  <Akhir />
</Ruang>);

/** 7. warga berkerumun di halaman, saling memandang dan menggeleng; kamera mundur */
const WargaBingung: React.FC<SP> = ({ t }) => { const pal = PL.pagi, lx = 180, gy = 1300;
  const ppl: [number, number, SosokP['jenis'], 1 | -1, number][] = [[260, 0.3, 'warga', 1, 1], [370, 0.28, 'wargaP', -1, 2], [470, 0.31, 'wargaTua', -1, 3], [600, 0.29, 'warga', -1, 4], [700, 0.27, 'wargaP', 1, 5], [820, 0.3, 'warga', -1, 6], [540, 0.2, 'anak', 1, 7]];
  return (<g>
    <Jauh pal={pal} t={t} sumber={[lx, 960]} r={60} />
    <Lapis blur={1}><RumahLimasan x={600} y={1170} s={0.55} c={pal.lapis[2]} t={t} seed={3} /><Nyiur x={980} y={1170} s={0.7} c={pal.lapis[2]} t={t} condong={-6} /><Pisang x={130} y={1180} s={0.55} c={pal.lapis[2]} t={t} /></Lapis>
    <rect y={1170} width={W} height={760} fill={pal.lapis[3]} />
    {ppl.map(([x, s, j, d, sd]) => <T key={sd} jenis={j} x={x} y={gy + sd * 4} s={s} t={t} dir={d} seed={sd} lx={lx} noleh={0.25 + 0.25 * sn(t * 0.9 + sd * 1.7)} angguk={4 * sn(t * 0.7 + sd)} lenganA={sd === 2 ? [30, 100] : undefined} />)}
    <Pipit x={300 + t * 40} y={800 - 30 * sn(t)} s={0.8} t={t} c={pal.lapis[2]} /><Pipit x={360 + t * 44} y={830 - 30 * sn(t + 1)} s={0.7} t={t} c={pal.lapis[2]} seed={2} />
    <DaunDepan t={t} sisi={-1} y={1640} /><DaunDepan t={t} sisi={1} y={1680} n={6} /><Akhir />
  </g>); };

/** 8. Jamin si tukang ronda (sarung diselempangkan, peci miring, pentung di tangan) berjalan menembus kerumunan */
const JaminMaju: React.FC<SP> = ({ t, o }) => { const pal = PL.pagi, lx = 940, gy = 1290, v = 150, jr = tl(o) * v, x = 160 + jr;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[lx, 960]} r={60} />
    <Lapis blur={1}><RumahLimasan x={300} y={1160} s={0.48} c={pal.lapis[2]} t={t} seed={5} /><Nyiur x={760} y={1160} s={0.6} c={pal.lapis[2]} t={t} condong={4} /></Lapis>
    <rect y={1160} width={W} height={760} fill={pal.lapis[3]} />
    <Lapis blur={0.6}>{[[520, 'warga', 4], [640, 'wargaP', 5], [820, 'wargaTua', 6]].map(([xx, j, sd]) => <T key={sd as number} jenis={j as SosokP['jenis']} x={xx as number} y={gy - 50} s={0.24} t={t} dir={-1} seed={sd as number} lx={lx} noleh={0.2 * sn(t + (sd as number))} />)}</Lapis>
    <T jenis="jamin" x={x} y={gy} s={0.36} t={t} dir={1} gerak="jalan" jarak={jr} seed={1} lx={lx} bawaB={<Pentung />} lenganB={[-10, 20]} angguk={4} noleh={0.1} />
    <DaunDepan t={t} sisi={1} y={1640} /><Akhir />
  </g>); };

/** kepala besar tokoh dengan latar kabur dan lampu terlihat (dipakai untuk semua close-up wajah) */
const Kepala: React.FC<SP> = ({ t, o }) => { const pal = PL[(o.pal ?? 'pagi') as keyof typeof PL], jenis = o.jenis ?? 'jamin', lampu = (o.lampu ?? [880, 900]) as [number, number];
  const bicara = o.bicara ? Math.max(0, sn(t * 9)) * (0.5 + 0.5 * sn(t * 3.1)) : 0;
  return (<g>
    <LatarDekat pal={pal} t={t} lampu={lampu} jenis={o.sumber ?? 'matahari'} rumah={o.rumah ?? true} />
    <KepalaDekat jenis={jenis} x={o.x ?? 420} y={o.y ?? 1060} s={o.s ?? 1.05} t={t} dir={o.dir ?? 1} mulut={bicara} sipit={o.sipit ?? 0} kernyit={o.kernyit ?? 0} tunduk={o.tunduk ?? 0}
      geleng={o.gel ? sn(t * 6) * o.gel : 0} sorot={o.sorot ?? (o.sumber === 'bulan' ? '#c8b8a0' : '#ffb468')} arah={1} kuat={o.kuat ?? 0.85} />
    <Akhir />
  </g>); };

/** 10. Jamin melapor pada Pak Kades di depan balai desa, pohon beringin, matahari pagi di belakang */
const JaminKades: React.FC<SP> = ({ t }) => { const pal = PL.pagi, lx = 560, gy = 1300, bc = Math.max(0, sn(t * 2.2));
  return (<g>
    <Jauh pal={pal} t={t} sumber={[lx, 900]} r={70} y={1040} />
    <Lapis blur={1.4}><RumahLimasan x={540} y={1100} s={0.42} c={pal.lapis[1]} t={t} seed={7} /></Lapis>
    <Lapis blur={0.6}><Rimbun y={1180} c={pal.lapis[2]} t={t} seed={9} x0={-200} x1={300} tinggi={420} n={4} /><Nyiur x={980} y={1180} s={0.8} c={pal.lapis[2]} t={t} condong={-7} /></Lapis>
    <rect y={1180} width={W} height={760} fill={pal.lapis[3]} />
    <Lincak x={850} y={gy + 10} s={0.5} c={GELAP} />
    <T jenis="jamin" x={330} y={gy} s={0.5} t={t} dir={1} seed={1} lx={lx} lenganA={[40 + 30 * bc, 60]} bawaB={<Pentung />} angguk={-4 + 3 * sn(t * 3)} />
    <T jenis="kades" x={720} y={gy} s={0.52} t={t} dir={-1} seed={2} lx={lx} lenganA={[10, 100]} lenganB={[-10, 100]} angguk={6} noleh={0.1} />
    <DaunDepan t={t} sisi={-1} y={1660} /><Akhir />
  </g>); };

// ───────────────────────── KILAS BALIK: ROMBONGAN LAMPOR ─────────────────────────
/** rombongan pengiring berkafan: ada yang membawa obor, ada yang memikul keranda, melayang tanpa kaki */
const Rombongan: React.FC<{ x: number; y: number; s: number; t: number; dir?: 1 | -1; n?: number; jarak?: number; keranda?: boolean; terbang?: number; lx?: number; seed?: number }> = ({ x, y, s, t, dir = -1, n = 7, jarak = 0, keranda = true, terbang = 0, lx, seed = 0 }) => {
  const gap = 210 * s / 0.3;
  const org = Array.from({ length: n }, (_, i) => { const xx = x - dir * i * gap * (1 + 0.15 * R(i, seed)), obor = i % 3 === 0, bob = 6 * sn(t * 1.1 + i);
    return <g key={i}><T jenis="pengiring" x={xx} y={y - bob * s} s={s * (0.95 + 0.1 * R(i, seed + 2))} t={t} dir={dir} layang={40} seed={i + seed} angguk={8} lx={lx ?? xx + dir * 30} kuat={0.5} bayang={0}
      api={obor} lenganA={obor ? [150, 20] : [20, 40]} bawaA={obor ? <g transform="rotate(180)"><Obor x={0} y={0} s={1} t={t} seed={i} panjang={260} rot={0} angin={-dir * 0.3} /></g> : undefined} />
      {obor && <Cahaya x={xx + dir * 70 * s / 0.3} y={y - 1260 * s} r={360 * s / 0.3} t={t} seed={i} />}</g>; });
  const kx = x - dir * gap * 2.4, ky = y - 880 * s - terbang;
  return (<g>{org}{keranda && <Keranda x={kx} y={ky - 6 * sn(t * 0.8)} s={s * 1.5} c={HITAM} t={t} rot={2 * sn(t * 0.6)} pikul={terbang < 1} />}</g>);
};

/** 11. kilas balik malam: sawah luas di bawah bulan, deretan api obor kecil bergerak di pematang jauh */
const SawahMalamJauh: React.FC<SP> = ({ t }) => { const pal = PL.larut, gy = 1110;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[820, 520]} r={44} bulan bintang={1} y={1060} />
    <Lapis blur={1.2}><Rombongan x={760 - t * 18} y={gy} s={0.07} t={t} n={9} lx={900} /></Lapis>
    <SawahL pal={pal} y0={gy + 10} y1={1500} t={t} />
    <PematangL y={1260} c={pal.lapis[3]} t={t} />
    <Kunang n={8} t={t} x0={0} x1={W} y0={1150} y1={1450} />
    <rect y={1500} width={W} height={500} fill={GELAP} />
    <Lapis blur={3}><PosRonda x={130} y={1560} s={0.6} c={GELAP} t={t} lampu={1} /></Lapis>
    <Akhir />
  </g>); };

/** 14. rombongan Lampor menyusuri pematang dari kanan ke kiri; obor, keranda, kabut sawah */
const RombonganPematang: React.FC<SP> = ({ t, o }) => { const pal = PL.larut, gy = 1210;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[200, 560]} r={40} bulan bintang={0.8} y={1050} />
    <SawahL pal={pal} y0={1080} y1={1560} t={t} />
    <PematangL y={gy + 12} c={pal.lapis[3]} t={t} tebal={34} />
    <Rombongan x={420 - tl(o) * 45} y={gy} s={0.2} t={t} n={6} lx={undefined} />
    <Kabut y={gy + 40} c={pal.kabut} op={0.35} t={t} tebal={110} />
    <rect y={1560} width={W} height={400} fill={GELAP} />
    <DaunDepan t={t} sisi={1} y={1600} /><Akhir />
  </g>); };

/** 15. dekat permukaan pematang: ujung kafan menyapu rumput, tidak ada kaki, rumput tidak rebah; api obor di atas */
const KakiRombongan: React.FC<SP> = ({ t, o }) => { const pal = PL.larut, gy = 1300, v = 120;
  return (<g>
    <LangitL pal={pal} t={t} sumber={null} bintang={0.5} />
    <Lapis blur={6}><Rimbun y={1050} c={pal.lapis[1]} t={t} tinggi={200} /></Lapis>
    <Lapis blur={3}><SawahL pal={pal} y0={1050} y1={gy} t={t} /></Lapis>
    {[0, 1, 2].map((i) => { const x = 1180 - tl(o) * v - i * 520, sw = 10 * sn(t * 1.5 + i);
      return <g key={i}><path d={`M ${x - 150} 300 C ${x - 170} 700 ${x - 190 + sw} 1050 ${x - 210 + sw * 2} ${gy - 70} C ${x - 120} ${gy - 40 + sw} ${x + 40} ${gy - 60} ${x + 150 + sw} ${gy - 80} C ${x + 120} 1000 ${x + 110} 700 ${x + 120} 300 Z`} fill={HITAM} />
        {[0, 1, 2, 3].map((q) => <path key={q} d={`M ${x - 200 + q * 90 + sw} ${gy - 70} L ${x - 190 + q * 90 + sw * 1.5} ${gy - 40 + 8 * sn(t * 3 + q)}`} stroke={HITAM} strokeWidth={10} strokeLinecap="round" />)}
        <path d={`M ${x - 210 + sw * 2} ${gy - 70} C ${x - 120} ${gy - 40 + sw} ${x + 40} ${gy - 60} ${x + 150 + sw} ${gy - 80}`} stroke="#ffb468" strokeOpacity={0.4} strokeWidth={3} fill="none" />
        {i === 1 && <g><Obor x={x + 60} y={720} s={1.3} t={t} seed={4} rot={-8} angin={0.4} /><Cahaya x={x + 40} y={330} r={600} t={t} seed={4} /></g>}</g>; })}
    <rect y={gy} width={W} height={700} fill={pal.lapis[3]} />
    {Array.from({ length: 70 }, (_, i) => { const x = i * 16 + R(i, 2) * 10, h = 30 + R(i, 3) * 60; return <path key={i} d={`M ${x - 4} ${gy + 2} L ${x + 3 * sn(t + i)} ${gy - h} L ${x + 4} ${gy + 2} Z`} fill={pal.lapis[3]} />; })}
    <Akhir />
  </g>); };

/** 16. pengiring pembawa obor, setengah badan, tudung kafan, wajah gelap tak terlihat; api berkibar */
const PembawaObor: React.FC<SP> = ({ t }) => { const pal = PL.larut;
  return (<g>
    <LangitL pal={pal} t={t} sumber={[880, 520]} r={38} bulan bintang={0.6} />
    <Lapis blur={5}><Rombongan x={1300 - t * 30} y={1260} s={0.12} t={t} n={5} keranda={false} /><Rimbun y={1220} c={pal.lapis[1]} t={t} tinggi={180} /></Lapis>
    <rect y={1240} width={W} height={700} fill={pal.lapis[3]} />
    <Cahaya x={440} y={300} r={700} t={t} seed={2} />
    <T jenis="pengiring" x={520} y={2150} s={1.3} t={t} dir={-1} layang={0} seed={3} lx={420} kuat={0.7} angguk={10} lenganA={[155, 15]} bayang={0} api
      bawaA={<g transform="rotate(180)"><Obor x={0} y={0} s={1} t={t} seed={2} panjang={150} angin={0.35} /></g>} />
    <Akhir />
  </g>); };

/** 17. empat pengiring memikul keranda di pundak, berjalan menyamping */
const PemikulKeranda: React.FC<SP> = ({ t, o }) => { const pal = PL.larut, gy = 1330, x = 820 - tl(o) * 50, s = 0.42;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[x + 60, 820]} r={70} bulan bintang={0.6} y={1100} />
    <SawahL pal={pal} y0={1120} y1={1420} t={t} />
    <Lapis blur={1.5}><Rombongan x={x + 900} y={1200} s={0.16} t={t} n={4} keranda={false} /></Lapis>
    {[-1, 1].map((k) => <T key={k} jenis="pengiring" x={x + k * 230} y={gy} s={s} t={t} dir={-1} layang={30} seed={k + 5} lx={x - 600} kuat={0.5} bayang={0} lenganA={[150, 110]} angguk={6} />)}
    <Keranda x={x} y={gy - 835 * s - 6 * sn(t * 0.9)} s={0.6} c={HITAM} t={t} rot={1.5 * sn(t * 0.7)} />
    <Obor x={x - 520} y={gy - 120} s={0.95} t={t} seed={7} rot={-6} angin={0.3} /><Cahaya x={x - 520} y={gy - 440} r={460} t={t} seed={7} />
    <rect y={1420} width={W} height={600} fill={GELAP} />
    <DaunDepan t={t} sisi={-1} y={1640} /><Akhir />
  </g>); };

/** 18. keranda melayang sendiri di atas pengiring, kain penutup berkibar, kamera mendongak */
const KerandaMelayang: React.FC<SP> = ({ t, o }) => { const pal = PL.larut, p = o._p ?? 0, naik = 140 * sm(p);
  return (<g>
    <LangitL pal={pal} t={t} sumber={[600, 760]} r={110} bulan bintang={1} awan={1.5} />
    <Lapis blur={2}><Rimbun y={1300} c={pal.lapis[1]} t={t} tinggi={260} /></Lapis>
    <Keranda x={560} y={900 - naik - 14 * sn(t * 0.8)} s={1.0} c={HITAM} t={t} rot={3 * sn(t * 0.5)} pikul={false} kilau="#ff9a50" />
    <Lapis blur={1}>{[-1, 0, 1].map((k) => <T key={k} jenis="pengiring" x={560 + k * 300} y={1560} s={0.5} t={t} dir={-1} layang={40} seed={k + 9} lx={560 + k * 300 - 300} kuat={0.5} bayang={0} angguk={-18} api={k === 0} lenganA={k === 0 ? [150, 20] : [20, 30]} bawaA={k === 0 ? <g transform="rotate(180)"><Obor x={0} y={0} s={1} t={t} seed={3} /></g> : undefined} />)}</Lapis>
    <Cahaya x={600} y={1000} r={520} t={t} seed={3} />
    <Akhir />
  </g>); };

// ───────────────────────── MBAH WIRYO ─────────────────────────
/** 19. teras rumah Mbah Wiryo: Mbah duduk di lincak lalu bangkit bertumpu tongkat; Kades dan Jamin di halaman */
const MbahTeras: React.FC<SP> = ({ t, o }) => { const pal = PL.pagi, lx = 140, p = o._p ?? 0, bangkit = sm((p - 0.35) / 0.4);
  return (<g>
    <Jauh pal={pal} t={t} sumber={[lx, 880]} r={60} y={1000} />
    <Lapis blur={0.8}><RumahLimasan x={720} y={1250} s={0.95} c={pal.lapis[2]} t={t} seed={8} garis={pal.sinar} /></Lapis>
    <rect y={1250} width={W} height={700} fill={pal.lapis[3]} />
    <Lincak x={760} y={1340} s={0.8} c={GELAP} />
    <T jenis="mbah" x={760} y={1340} s={0.5} t={t} dir={-1} duduk={1 - bangkit} seed={4} lx={lx} kuat={0.7} noleh={0.15 * (1 - bangkit)} angguk={-6 * bangkit} bawaA={<Tongkat />} lenganA={[30 + 10 * bangkit, 20]} />
    <T jenis="kades" x={260} y={1360} s={0.38} t={t} dir={1} seed={2} lx={lx} lenganB={[-10, 100]} noleh={0.1} />
    <T jenis="jamin" x={130} y={1366} s={0.36} t={t} dir={1} seed={1} lx={lx} bawaB={<Pentung />} angguk={-4} />
    <rect y={1340} width={W} height={600} fill={GELAP} />
    <Pisang x={1020} y={1500} s={1.1} c={GELAP} t={t} seed={5} /><DaunDepan t={t} sisi={-1} y={1640} n={6} /><Akhir />
  </g>); };

/** 22. Pak Kades dari belakang bahu (siluet besar kabur di kiri), Mbah Wiryo di teras bertumpu tongkat */
const KadesMbah: React.FC<SP> = ({ t }) => { const pal = PL.pagi, lx = 960;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[lx, 860]} r={56} y={1000} />
    <RumahLimasan x={620} y={1300} s={0.85} c={pal.lapis[2]} t={t} seed={8} balik />
    <Lincak x={560} y={1300} s={0.5} c={pal.lapis[3]} />
    <T jenis="mbah" x={700} y={1300} s={0.36} t={t} dir={-1} seed={4} lx={lx} bawaA={<Tongkat />} lenganA={[30, 20]} angguk={4 + 2 * sn(t)} noleh={0.1} />
    <rect y={1300} width={W} height={700} fill={pal.lapis[3]} />
    <Lapis blur={7}><Sosok jenis="kades" x={60} y={2500} s={1.9} t={t} dir={1} noleh={0.9} seed={2} warna={GELAP} /></Lapis>
    <Akhir />
  </g>); };

/** 23. Mbah Wiryo setengah badan menjawab pelan, tangan di atas tongkat, jenggot bergerak */
const MbahJawab: React.FC<SP> = ({ t }) => { const pal = PL.pagi, lx = 140;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[lx, 900]} r={60} y={1080} />
    <Lapis blur={2.5}><RumahLimasan x={760} y={1250} s={0.8} c={pal.lapis[2]} t={t} seed={8} /></Lapis>
    <rect y={1240} width={W} height={700} fill={pal.lapis[3]} />
    <T jenis="mbah" x={560} y={1800} s={1.1} t={t} dir={-1} seed={4} lx={lx} kuat={0.75} bawaA={<Tongkat pj={600} />} lenganA={[25, 40]} angguk={8 + 3 * sn(t * 1.3)} />
    <Akhir />
  </g>); };

// ───────────────────────── MALAM BERIKUTNYA ─────────────────────────
/** jalan kampung malam: rumah-rumah tertutup di kedua sisi, jendela menyala redup, kabut tipis */
const KampungMalam: React.FC<{ t: number; pal?: PalL; vx?: number; gy?: number; lampu?: number; children?: React.ReactNode; bulan?: [number, number] }> = ({ t, pal = PL.malam, vx = 540, gy = 1120, lampu = 0.8, children, bulan = [820, 470] }) => (<g>
  <Jauh pal={pal} t={t} sumber={bulan} r={40} bulan bintang={0.9} y={gy - 20} />
  <Lapis blur={1.2}><RumahLimasan x={vx - 300} y={gy + 20} s={0.24} c={pal.lapis[2]} t={t} lampu={lampu} seed={1} /><RumahLimasan x={vx + 300} y={gy + 20} s={0.24} c={pal.lapis[2]} t={t} lampu={lampu * 0.6} seed={2} balik /></Lapis>
  <RumahLimasan x={vx - 460} y={gy + 140} s={0.46} c={pal.lapis[3]} t={t} lampu={lampu} seed={3} />
  <RumahLimasan x={vx + 470} y={gy + 160} s={0.5} c={pal.lapis[3]} t={t} lampu={lampu * 0.8} seed={4} balik />
  <JalanKampung y0={gy} y1={1920} vx={vx} c={pal.tanah} terang={pal.sinar} t={t} lebar={1300} />
  {children}
  <Kabut y={gy + 80} c={pal.kabut} op={0.3} t={t} tebal={120} />
</g>);

/** 24. pintu rumah malam dari luar: teplok emper menyala, daun pintu tertutup rapat; bayang rombongan lewat di tanah */
const PintuJangan: React.FC<SP> = ({ t }) => { const pal = PL.malam;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[150, 420]} r={36} bulan bintang={0.8} y={900} />
    <RumahLimasan x={540} y={1380} s={1.35} c={pal.lapis[3]} t={t} lampu={0.7} teplok seed={6} garis={pal.sinar} />
    <rect y={1380} width={W} height={600} fill={GELAP} />
    {[0, 1, 2, 3].map((i) => { const x = 1400 - ((t * 70 + i * 260) % 1700); return <path key={i} d={`M ${x} 1400 C ${x - 40} 1520 ${x - 120} 1620 ${x - 220} 1720 L ${x - 120} 1720 C ${x - 40} 1620 ${x + 20} 1520 ${x + 50} 1400 Z`} fill="#000" opacity={0.5} />; })}
    <Akhir />
  </g>); };

/** 25. rombongan berhenti di depan sebuah rumah warga, obor menerangi dinding */
const RombonganBerhenti: React.FC<SP> = ({ t, o }) => { const pal = PL.larut, p = o._p ?? 0;
  return (<KampungMalam t={t} pal={pal} vx={700} gy={1100} lampu={0.5}>
    <Rombongan x={mix(760, 600, sm(p * 1.6))} y={1290} s={0.22} t={t} n={5} dir={-1} lx={undefined} />
    <DaunDepan t={t} sisi={-1} y={1640} /><Akhir />
  </KampungMalam>); };

/** 26. pengiring bertudung kafan perlahan menoleh ke kamera; tudung dan kain bergerak, obor di belakangnya */
const KerudungNoleh: React.FC<SP> = ({ t, o }) => { const pal = PL.larut;
  return (<g>
    <LatarDekat pal={pal} t={t} lampu={[820, 1300]} jenis="obor" />
    <T jenis="pengiring" x={480} y={2650} s={2.0} t={t} dir={-1} layang={0} seed={12} lx={900} kuat={0.75} noleh={o.noleh ?? 0} angguk={10} bayang={0} />
    <Akhir />
  </g>); };

/** 27. desa malam: warga menutup pintu dan jendela satu per satu, lampu padam */
const DesaMalam: React.FC<SP> = ({ t, o }) => { const p = o._p ?? 0;
  return (<KampungMalam t={t} lampu={1 - 0.5 * sm(p)}>
    <T jenis="wargaP" x={150} y={1330} s={0.2} t={t} dir={1} gerak="jalan" jarak={tl(o) * 60} seed={3} lx={80} />
    <T jenis="warga" x={940 - tl(o) * 50} y={1360} s={0.22} t={t} dir={-1} gerak="jalan" jarak={tl(o) * 50} seed={4} lx={1000} />
    <Kunang n={10} t={t} y0={1100} y1={1400} />
    <DaunDepan t={t} sisi={1} y={1650} /><Akhir />
  </KampungMalam>); };

/** 28. dari dalam: palang pintu dipasang malam hari, teplok di dinding */
const PalangPintu: React.FC<SP> = ({ t, o }) => (<Ruang t={t} malam lx={150} ly={700} lantai={1480}>
  <PintuDalam x={600} y={1480} s={1.0} t={t} palang={o.palang ?? 1} cahaya="#1a1418" bayang={false} />
  <Akhir />
</Ruang>);

/** 29. jam dinding tua menunjuk pukul dua belas, bandul berayun, teplok di sebelahnya */
const JamSet: React.FC<SP> = ({ t }) => (<Ruang t={t} malam lx={860} ly={900} lantai={1700}>
  <BayangDinding lx={860} kaki={1700} k={1.25} op={0.5} geser={-80}><JamDinding x={440} y={1260} s={1.1} t={t} jam={11.995} /></BayangDinding>
  <JamDinding x={440} y={1260} s={1.1} t={t} jam={11.995} />
  <Akhir />
</Ruang>);

/** 30. ujung kampung: gapura bambu, pohon besar, gardu kecil dengan kentongan berayun sendiri */
const KentonganUjung: React.FC<SP> = ({ t }) => { const pal = PL.larut;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[220, 540]} r={40} bulan bintang={1} y={1060} />
    <Lapis blur={0.6}><Rimbun y={1180} c={pal.lapis[2]} t={t} tinggi={380} x0={-200} x1={1300} n={6} seed={14} /></Lapis>
    <JalanKampung y0={1180} y1={1920} vx={600} c={pal.tanah} terang={pal.sinar} t={t} />
    <PosRonda x={720} y={1300} s={0.45} c={GELAP} t={t} lampu={0.9} kentongan={1} />
    {[300, 900].map((x) => <rect key={x} x={x - 12} y={820} width={24} height={480} fill={GELAP} />)}
    <path d={`M 280 840 C 500 780 700 780 920 840`} stroke={GELAP} strokeWidth={22} fill="none" />
    <Kabut y={1260} c={pal.kabut} op={0.35} t={t} tebal={100} />
    <DaunDepan t={t} sisi={-1} y={1640} /><Akhir />
  </g>); };

/** 31. kentongan dekat: dipukul tiga kali "tong... tong... tong..." tanpa ada yang memegang */
const KentonganSet: React.FC<SP> = ({ t, o }) => { const pal = PL.larut;
  return (<g>
    <LatarDekat pal={pal} t={t} lampu={[230, 1100]} jenis="teplok" />
    <KentonganDekat x={560} y={1430} s={1.15} t={t} pukul={tl(o) * 1.32 + 0.15} />
    <Akhir />
  </g>); };

/** 32. pos ronda malam dilihat lebar: Jamin duduk sendiri berselimut sarung, teplok berayun */
const PosRondaSet: React.FC<SP> = ({ t }) => { const pal = PL.malam;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[900, 500]} r={40} bulan bintang={1} y={1100} />
    <Lapis blur={0.8}><Rimbun y={1160} c={pal.lapis[2]} t={t} tinggi={300} seed={17} /><RumahLimasan x={900} y={1160} s={0.3} c={pal.lapis[2]} t={t} lampu={0.4} /></Lapis>
    <rect y={1160} width={W} height={800} fill={pal.lapis[3]} />
    <JalanKampung y0={1160} y1={1920} vx={760} c={pal.tanah} terang={pal.sinar} t={t} lebar={900} />
    <PosRonda x={380} y={1360} s={0.85} c={GELAP} t={t} lampu={1} kentongan={0.3}
      isi={<Sosok jenis="jamin" x={-40} y={-300} s={0.32} t={t} dir={1} duduk={1} seed={1} angguk={14 + 5 * sn(t * 0.4)} lenganA={[40, 80]} />} />
    <Kunang n={6} t={t} y0={1150} y1={1350} />
    <DaunDepan t={t} sisi={1} y={1650} /><Akhir />
  </g>); };

/** 33. Jamin bangkit di tepi pos, menggenggam pentung, menatap ke jalan */
const JaminBerdiri: React.FC<SP> = ({ t, o }) => { const pal = PL.malam, p = o._p ?? 0, b = sm(p / 0.6), lx = 600;
  return (<g>
    <LangitL pal={pal} t={t} sumber={null} bintang={1} />
    <Lapis blur={5}><Rimbun y={1100} c={pal.lapis[1]} t={t} tinggi={300} /></Lapis>
    <Cahaya x={lx} y={560} r={700} t={t} seed={3} />
    <g transform="translate(0 0)"><path d="M -40 1300 L 1120 1300 L 1120 1340 L -40 1340 Z" fill={GELAP} />{[60, 980].map((x) => <rect key={x} x={x - 22} y={300} width={44} height={1100} fill={GELAP} />)}<path d="M -40 300 L 1120 300 L 1120 340 L -40 340 Z" fill={GELAP} /></g>
    <Teplok x={lx} y={560 + 8 * sn(t * 0.9)} s={1.6} t={t} seed={3} />
    <T jenis="jamin" x={380} y={1300} s={0.78} t={t} dir={1} duduk={1 - b} seed={1} lx={lx} kuat={0.8} bawaA={<Pentung />} lenganA={[40 + 30 * b, 70]} angguk={-4 * b} noleh={0.05} bayang={0} />
    <rect y={1340} width={W} height={600} fill={GELAP} />
    <Akhir />
  </g>); };

/** 34. dari pos: perempuan berdiri diam membelakangi di tengah jalan kampung yang berkabut, rambut dan kain berkibar */
const PerempuanJalan: React.FC<SP> = ({ t }) => (<KampungMalam t={t} pal={PL.larut} vx={560} gy={1080} lampu={0.2}>
  <T jenis="perempuan" x={560} y={1330} s={0.3} t={t} dir={1} noleh={1} seed={8} lx={500} kuat={0.35} angin={1.6} />
  <Lapis blur={9}><rect x={-30} y={200} width={90} height={1500} fill={GELAP} /><path d="M -40 560 L 1120 560 L 1120 600 L -40 600 Z" fill={GELAP} /><Teplok x={140} y={700} s={1.5} t={t} seed={3} /></Lapis>
  <Cahaya x={140} y={640} r={520} t={t} seed={3} />
  <Akhir />
</KampungMalam>);

/** 36. perempuan dari dekat (setengah badan, dari belakang) menoleh perlahan, rambut panjang tergerai */
const PerempuanNoleh: React.FC<SP> = ({ t, o }) => { const pal = PL.larut;
  return (<g>
    <LatarDekat pal={pal} t={t} lampu={[880, 420]} jenis="bulan" />
    <Lapis blur={6}><Teplok x={150} y={900} s={1.4} t={t} seed={3} /></Lapis><Cahaya x={150} y={840} r={480} t={t} seed={3} />
    <T jenis="perempuan" x={560} y={2800} s={2.1} t={t} dir={-1} noleh={o.noleh ?? 1} seed={8} lx={150} kuat={0.55} angin={1.4} angguk={4} bayang={0} />
    <Akhir />
  </g>); };

/** 37. wajah perempuan: pucat kelabu, mata cekung, keriput, luka sobek di pelipis; bibir bergerak berbicara */
const WajahSet: React.FC<SP> = ({ t, o }) => { const pal = PL.larut, bic = o.bicara ? Math.max(0, sn(t * 8)) * 0.8 : 0;
  return (<g>
    <LatarDekat pal={pal} t={t} lampu={[170, 900]} jenis="teplok" rumah={false} />
    <WajahLampor x={560} y={1000} s={0.95 + 0.02 * (o._p ?? 0)} t={t} buka={bic} lirik={o.lirik ?? -0.4} miring={-3 + 2 * sn(t * 0.4)} />
    <Akhir />
  </g>); };

/** 39. dari belakang bahu Jamin (besar, kabur di kiri bawah): perempuan kecil di tengah jalan */
const JaminBelakang: React.FC<SP> = ({ t }) => (<KampungMalam t={t} pal={PL.larut} vx={640} gy={1060} lampu={0.2}>
  <T jenis="perempuan" x={680} y={1300} s={0.26} t={t} dir={-1} noleh={0.5} seed={8} lx={300} kuat={0.4} angin={1.5} />
  <Cahaya x={200} y={600} r={600} t={t} seed={3} />
  <Lapis blur={6}><Sosok jenis="jamin" x={150} y={2560} s={1.9} t={t} dir={1} noleh={0.95} seed={1} angguk={4 * sn(t * 2)} warna={GELAP} /></Lapis>
  <Akhir />
</KampungMalam>);

/** 40. perempuan menunjuk ke belakang: keranda hitam melayang di atas jalan, pengiring samar */
const PerempuanTunjuk: React.FC<SP> = ({ t, o }) => { const pal = PL.larut, p = o._p ?? 0, ang = mix(-10, -120, sm(p / 0.5));
  return (<KampungMalam t={t} pal={pal} vx={520} gy={1060} lampu={0.1}>
    <Lapis blur={1.5}><Rombongan x={980} y={1180} s={0.13} t={t} n={4} keranda={false} /></Lapis>
    <Cahaya x={760} y={840} r={520} t={t} seed={5} c="#ff8a40" />
    <Keranda x={760} y={880 - 10 * sn(t * 0.8)} s={0.55} c={HITAM} t={t} rot={2 * sn(t * 0.6)} pikul={false} />
    <T jenis="perempuan" x={380} y={1360} s={0.38} t={t} dir={-1} noleh={0.35} seed={8} lx={860} kuat={0.5} angin={1.5} lenganB={[ang, 10]} />
    <DaunDepan t={t} sisi={-1} y={1660} /><Akhir />
  </KampungMalam>); };

/** 41. keranda hitam melayang dilihat mendongak, kain penutup berjumbai bergerak, bulan di belakang */
const KerandaHitam: React.FC<SP> = ({ t }) => { const pal = PL.larut;
  return (<g>
    <LangitL pal={pal} t={t} sumber={[700, 520]} r={70} bulan bintang={1} awan={1.4} />
    <Lapis blur={3}><RumahLimasan x={150} y={1500} s={0.9} c={pal.lapis[2]} t={t} lampu={0.3} /><Nyiur x={980} y={1520} s={1.2} c={pal.lapis[2]} t={t} condong={-5} /></Lapis>
    <Keranda x={540} y={1020 - 16 * sn(t * 0.7)} s={1.25} c={HITAM} t={t} rot={2 * sn(t * 0.5)} pikul={false} />
    <Obor x={250} y={1500} s={1.2} t={t} seed={6} rot={-10} angin={0.3} /><Cahaya x={250} y={1140} r={500} t={t} seed={6} />
    <rect y={1500} width={W} height={500} fill={GELAP} />
    <Akhir />
  </g>); };

/** 42. keranda dekat, kain penutup tersingkap sedikit memperlihatkan gelap di dalam */
const KerandaDekat: React.FC<SP> = ({ t, o }) => { const pal = PL.larut, p = o._p ?? 0;
  return (<g>
    <LatarDekat pal={pal} t={t} lampu={[880, 1350]} jenis="obor" rumah={false} />
    <Cahaya x={500} y={900} r={760} t={t} seed={9} c="#ff8a40" />
    <Keranda x={500} y={1180 - 10 * sn(t * 0.8)} s={1.85} c={HITAM} t={t} rot={1.5 * sn(t * 0.6)} singkap={sm(p / 0.8)} pikul={false} />
    <Akhir />
  </g>); };

/** 43. Jamin lari terbirit-birit di jalan kampung, sarung terlepas berkibar, pos ronda di belakang */
const JaminLari: React.FC<SP> = ({ t, o }) => { const pal = PL.larut, v = 560, jr = tl(o) * v, x = -120 + jr;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[880, 540]} r={40} bulan bintang={1} y={1080} />
    <Lapis blur={1}><PosRonda x={940 - jr * 0.25} y={1170} s={0.36} c={pal.lapis[2]} t={t} lampu={0.8} /><RumahLimasan x={280 - jr * 0.25} y={1170} s={0.3} c={pal.lapis[2]} t={t} lampu={0.2} /></Lapis>
    <rect y={1170} width={W} height={800} fill={pal.tanah} />
    <T jenis="jamin" x={x} y={1330} s={0.42} t={t} dir={1} gerak="lari" jarak={jr} seed={1} lx={900} kuat={0.6} angguk={-6} noleh={0.15} />
    <Lapis blur={10}>{[0, 1, 2].map((i) => <Pisang key={i} x={((1400 - jr * 1.6 + i * 600) % 1800) - 300} y={1620} s={1.3} c={GELAP} t={t} seed={i} />)}</Lapis>
    <rect y={1600} width={W} height={400} fill={GELAP} />
    <Akhir />
  </g>); };

// ───────────────────────── PAGI SESUDAHNYA DAN MALAM-MALAM BERIKUTNYA ─────────────────────────
/** 44. pagi: pos ronda kosong, teplok padam, warga kecil berkumpul */
const PosKosong: React.FC<SP> = ({ t }) => { const pal = PL.subuh, lx = 860;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[lx, 1000]} r={64} y={1080} />
    <Lapis blur={0.6}><Nyiur x={160} y={1150} s={0.7} c={pal.lapis[2]} t={t} condong={7} /></Lapis>
    <rect y={1150} width={W} height={800} fill={pal.lapis[3]} />
    <PosRonda x={520} y={1330} s={0.75} c={GELAP} t={t} lampu={0} kentongan={0.1} />
    {[[180, 'warga', 1, 2], [270, 'wargaP', 1, 3], [820, 'wargaTua', -1, 4], [910, 'warga', -1, 5]].map(([x, j, d, sd]) => <T key={sd as number} jenis={j as SosokP['jenis']} x={x as number} y={1340} s={0.26} t={t} dir={d as 1 | -1} seed={sd as number} lx={lx} noleh={0.2 + 0.2 * sn(t + (sd as number))} />)}
    <DaunDepan t={t} sisi={-1} y={1640} /><Akhir />
  </g>); };

/** 45. lantai pos ronda: sandal jepit Jamin dan kain kafan terlipat rapi, sinar pagi */
const SandalSet: React.FC<SP> = ({ t }) => { const pal = PL.subuh;
  return (<g>
    <LatarDekat pal={pal} t={t} lampu={[880, 820]} jenis="matahari" />
    <rect y={1050} width={W} height={900} fill="#5a341c" />
    <SandalKafan x={560} y={1300} s={1.1} t={t} />
    <Akhir />
  </g>); };

/** 46. jalan kampung malam kosong berkabut; dari ujung jalan, sosok samar mendekat */
const JalanMalam: React.FC<SP> = ({ t, o }) => (<KampungMalam t={t} pal={PL.larut} lampu={0.35}>
  <Lapis blur={2.5}><T jenis="jamin" x={540} y={1180} s={0.12} t={t} dir={1} gerak="jalan" laju={0.5} noleh={0.5} seed={1} lx={540} kuat={0.2} langkah={0.5} warna="#120806" /></Lapis>
  <Lapis blur={8}><Teplok x={960} y={760} s={1.4} t={t} seed={4} /></Lapis><Cahaya x={960} y={700} r={500} t={t} seed={4} />
  <Akhir />{void o}
</KampungMalam>);

/** 47. deret rumah warga malam, semua pintu tertutup, jendela berkedip */
const RumahWargaMalam: React.FC<SP> = ({ t }) => { const pal = PL.malam;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[160, 460]} r={38} bulan bintang={1} y={1000} />
    {[180, 560, 940].map((x, i) => <RumahLimasan key={i} x={x} y={1260 - i * 40} s={0.42 - i * 0.04} c={pal.lapis[3 - (i ? 1 : 0)]} t={t} lampu={0.7} teplok={i === 0} seed={i + 3} />)}
    <rect y={1260} width={W} height={700} fill={GELAP} />
    <PagarBambu x0={-20} x1={1100} y={1300} c={GELAP} s={0.8} rusak={0.3} />
    <DaunDepan t={t} sisi={1} y={1650} /><Akhir />
  </g>); };

/** 48. Pak Kades di dalam rumah duduk tegak di lincak, menatap pintu; teplok di dinding */
const KadesDalam: React.FC<SP> = ({ t }) => (<Ruang t={t} malam lx={880} ly={700} lantai={1420}
  bayang={<BayangDinding lx={880} kaki={1420} k={1.7} geser={-160} op={0.6}><Sosok jenis="kades" x={640} y={1420} s={0.55} t={t} dir={-1} duduk={1} seed={2} noleh={0.1} /></BayangDinding>}>
  <PintuDalam x={180} y={1420} s={0.55} t={t} palang={1} cahaya="#1a1418" bayang={false} />
  <Lincak x={640} y={1420} s={0.8} c={GELAP} />
  <T jenis="kades" x={640} y={1420} s={0.55} t={t} dir={-1} duduk={1} seed={2} lx={880} kuat={0.7} noleh={0.1 + 0.05 * sn(t)} angguk={-4} lenganA={[30, 80]} bayang={0} />
  <Akhir />
</Ruang>);

/** 49. pintu dari dalam malam: bayang kaki orang di celah bawah, daun pintu diketuk bergetar */
const BayangPintu: React.FC<SP> = ({ t }) => (<Ruang t={t} malam lx={940} ly={760} lantai={1500}>
  <PintuDalam x={480} y={1500} s={1.05} t={t} dorong={0.35} palang={1} cahaya="#2a2030" bayang />
  <Akhir />
</Ruang>);

/** 50. Mbah Wiryo malam di beranda, berbicara pada tiga warga; teplok emper menyala */
const MbahMalam: React.FC<SP> = ({ t }) => { const pal = PL.malam, lx = 340;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[900, 440]} r={36} bulan bintang={0.8} y={950} />
    <RumahLimasan x={480} y={1330} s={1.15} c={pal.lapis[3]} t={t} lampu={0.6} seed={8} garis={pal.sinar} />
    <Teplok x={lx} y={1000} s={1.0} t={t} seed={2} /><Cahaya x={lx} y={940} r={520} t={t} seed={2} />
    <T jenis="mbah" x={520} y={1340} s={0.36} t={t} dir={1} seed={4} lx={lx} kuat={0.75} bawaA={<Tongkat />} lenganA={[30, 20]} angguk={3 * sn(t * 1.2)} />
    {[[760, 'warga', 2], [850, 'wargaP', 3], [940, 'wargaTua', 4]].map(([x, j, sd]) => <T key={sd as number} jenis={j as SosokP['jenis']} x={x as number} y={1350} s={0.33} t={t} dir={-1} seed={sd as number} lx={lx} kuat={0.6} angguk={6} />)}
    <rect y={1350} width={W} height={600} fill={GELAP} />
    <DaunDepan t={t} sisi={1} y={1660} n={6} /><Akhir />
  </g>); };

/** 52. dari luar: tangan kurus berkuku panjang mengetuk daun pintu, cahaya teplok merembes di celah */
const KetukSet: React.FC<SP> = ({ t, o }) => { const pal = PL.larut;
  return (<g>
    <rect width={W} height={H} fill="#0a0605" />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={i * 160 + 4} y={0} width={150} height={H} fill="#140b08" />)}
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 160 + 154} y={0} width={10} height={H} fill="#ff9a48" opacity={0.35 * denyut(t, i)} />)}
    <Cahaya x={600} y={2000} r={700} t={t} seed={3} op={0.6} />
    <rect x={0} y={680} width={W} height={46} fill="#060302" /><rect x={0} y={1360} width={W} height={46} fill="#060302" />
    <TanganKetuk x={520} y={980} s={1.25} t={t} ketuk={tl(o) * 1.6} sorot={pal.sumber} />
    <Akhir />
  </g>); };

/** 53. penutup: kampung dari jauh, semua rumah gelap, rombongan obor kecil menyusuri ujung jalan */
const Penutup: React.FC<SP> = ({ t }) => { const pal = PL.larut;
  return (<g>
    <Jauh pal={pal} t={t} sumber={[540, 600]} r={44} bulan bintang={1} y={1100} />
    <Lapis blur={0.8}>{[160, 420, 700, 960].map((x, i) => <RumahLimasan key={i} x={x} y={1170 + (i % 2) * 20} s={0.24} c={pal.lapis[2]} t={t} lampu={i === 2 ? 0.5 : 0} seed={i} balik={i > 1} />)}</Lapis>
    <Rombongan x={1100 - t * 8 % 900} y={1180} s={0.07} t={t} n={8} lx={undefined} />
    <rect y={1190} width={W} height={800} fill={pal.lapis[3]} />
    <SawahL pal={pal} y0={1200} y1={1560} t={t} />
    <Kabut y={1220} c={pal.kabut} op={0.4} t={t} tebal={110} />
    <rect y={1560} width={W} height={400} fill={GELAP} />
    <Nyiur x={980} y={1640} s={1.4} c={GELAP} t={t} condong={-8} />
    <Akhir />
  </g>); };

// ───────────────────────── STORYBOARD ─────────────────────────
const malamT = { pal: 'malam', sumber: 'teplok', lampu: [860, 980] };
export const LAMPOR: Cerita = {
  id: 'lampor', judul: 'Lampor', fps: 60, audio: 'vo/lampor-campur.mp3', ekor: 1.4,
  kalimat: KALIMAT, gaib: ['SuaraJamin'], label: { Jamin: 'JAMIN', Kades: 'PAK KADES', Mbah: 'MBAH WIRYO', Perempuan: 'PEREMPUAN' },
  sets: { DesaPagi, TigaRumah, PintuKunci, MejaSaji, BayiKamar, BayiDekatSet, WargaBingung, JaminMaju, Kepala, JaminKades, SawahMalamJauh, RombonganPematang, KakiRombongan, PembawaObor, PemikulKeranda, KerandaMelayang,
    MbahTeras, KadesMbah, MbahJawab, PintuJangan, RombonganBerhenti, KerudungNoleh, DesaMalam, PalangPintu, JamSet, KentonganUjung, KentonganSet, PosRondaSet, JaminBerdiri, PerempuanJalan, PerempuanNoleh, WajahSet,
    JaminBelakang, PerempuanTunjuk, KerandaHitam, KerandaDekat, JaminLari, PosKosong, SandalSet, JalanMalam, RumahWargaMalam, KadesDalam, BayangPintu, MbahMalam, KetukSet, Penutup },
  shots: [
    { k: 0, b: 1.2, set: 'DesaPagi', cam: 'WIDE', isi: 'fajar di Desa Karangrejo, tiga rumah limasan di tepi jalan, warga kecil berdatangan' },
    { k: 0, b: 1, set: 'TigaRumah', cam: 'PAN KANAN', isi: 'warga mengetuk pintu dan mengintip jendela rumah yang sepi' },
    { k: 1, b: 1.1, set: 'PintuKunci', cam: 'DI', isi: 'pintu dari dalam, palang masih terpasang, didorong dari luar', o: { dorongR: [0.9, 0.3] } },
    { k: 1, b: 1, set: 'MejaSaji', cam: 'DO', isi: 'meja makan, nasi dan lauk utuh, teh mengepul' },
    { k: 1, b: 1.1, set: 'BayiKamar', cam: 'WIDE', isi: 'bayi tidur sendirian di amben berkelambu' },
    { k: 1, b: 0.8, set: 'BayiDekatSet', cam: 'CU', isi: 'wajah bayi tertidur, napas pelan' },
    { k: 2, set: 'WargaBingung', cam: 'DO', isi: 'warga berkerumun, saling menoleh dan menggeleng' },
    { k: 3, b: 1.3, set: 'JaminMaju', cam: 'PAN KANAN', isi: 'Jamin si tukang ronda berjalan menembus kerumunan' },
    { k: 3, b: 1, set: 'Kepala', cam: 'CU', isi: 'wajah Jamin dari samping, gelisah', o: { jenis: 'jamin', kuat: 0.9, tunduk: 4 } },
    { k: 4, b: 1.2, set: 'JaminKades', cam: 'STATIK', isi: 'Jamin melapor pada Pak Kades di depan balai desa' },
    { k: 4, b: 1, set: 'SawahMalamJauh', cam: 'WIDE FADE', isi: 'kilas balik: sawah malam, deretan api obor di pematang jauh' },
    { k: 5, set: 'Kepala', cam: 'CU', isi: 'Pak Kades bertanya', o: { jenis: 'kades', dir: -1, x: 660, bicara: 1, lampu: [180, 900] } },
    { k: 6, set: 'Kepala', cam: 'CU', isi: 'Jamin menggeleng ketakutan', o: { jenis: 'jamin', gel: 1, sipit: 0.2 } },
    { k: 7, b: 1.2, set: 'RombonganPematang', cam: 'PAN KIRI', isi: 'rombongan berkafan menyusuri pematang tanpa suara' },
    { k: 7, b: 1, set: 'KakiRombongan', cam: 'STATIK', isi: 'ujung kafan menyapu rumput, tidak ada kaki' },
    { k: 8, b: 1, set: 'PembawaObor', cam: 'CU', isi: 'pengiring bertudung membawa obor' },
    { k: 8, b: 1, set: 'PemikulKeranda', cam: 'PAN KIRI', isi: 'pengiring memikul keranda' },
    { k: 9, set: 'KerandaMelayang', cam: 'TILT NAIK', isi: 'keranda terangkat dan melayang sendiri' },
    { k: 10, set: 'MbahTeras', cam: 'WIDE', isi: 'Mbah Wiryo duduk di teras lalu bangkit bertumpu tongkat' },
    { k: 11, set: 'Kepala', cam: 'CU', isi: 'Mbah Wiryo bergumam "Lampor"', o: { jenis: 'mbah', dir: -1, x: 650, bicara: 1, lampu: [160, 860], tunduk: 6 } },
    { k: 12, set: 'Kepala', cam: 'DI', isi: 'Pak Kades mengernyit', o: { jenis: 'kades', kernyit: 1, x: 430 } },
    { k: 13, set: 'KadesMbah', cam: 'STATIK', isi: 'dari belakang bahu Pak Kades ke arah Mbah Wiryo' },
    { k: 14, set: 'MbahJawab', cam: 'DI', isi: 'Mbah Wiryo menjawab pelan' },
    { k: 15, set: 'PintuJangan', cam: 'DI', isi: 'pintu rumah tertutup rapat malam hari, bayang rombongan lewat' },
    { k: 16, set: 'RombonganBerhenti', cam: 'STATIK', isi: 'rombongan berhenti di depan sebuah rumah' },
    { k: 17, set: 'KerudungNoleh', cam: 'CU', isi: 'pengiring bertudung menoleh ke kamera', o: { nolehR: [0, 0.5] } },
    { k: 18, b: 1.2, set: 'DesaMalam', cam: 'WIDE FADE', isi: 'malam berikutnya, warga bergegas masuk, lampu padam' },
    { k: 18, b: 1, set: 'PalangPintu', cam: 'CU', isi: 'palang pintu dipasang dari dalam', o: { palangR: [0, 1] } },
    { k: 19, b: 1, set: 'JamSet', cam: 'CU', isi: 'jam dinding menunjuk pukul dua belas' },
    { k: 19, b: 1.1, set: 'KentonganUjung', cam: 'DI', isi: 'gardu di ujung kampung, kentongan berayun sendiri' },
    { k: 20, set: 'KentonganSet', cam: 'CU', isi: 'kentongan dipukul tiga kali tanpa ada yang memegang' },
    { k: 21, b: 1, set: 'PosRondaSet', cam: 'WIDE', isi: 'Jamin berjaga sendirian di pos ronda' },
    { k: 21, b: 0.8, set: 'JaminBerdiri', cam: 'STATIK', isi: 'Jamin bangkit menggenggam pentung' },
    { k: 21, b: 1.1, set: 'PerempuanJalan', cam: 'DI', isi: 'perempuan berdiri membelakangi di tengah jalan' },
    { k: 22, set: 'Kepala', cam: 'CU', isi: 'Jamin memanggil', o: { ...malamT, jenis: 'jamin', bicara: 1 } },
    { k: 23, set: 'PerempuanNoleh', cam: 'DI', isi: 'perempuan itu menoleh perlahan', o: { nolehR: [1, 0.55] } },
    { k: 24, set: 'WajahSet', cam: 'CU', isi: 'wajah perempuan pucat, mata cekung, luka di pelipis, bibir bergerak', o: { bicara: 1, lirikR: [-0.6, 0.1] } },
    { k: 25, set: 'Kepala', cam: 'CU', isi: 'Jamin menyipitkan mata', o: { ...malamT, jenis: 'jamin', sipit: 0.8, kernyit: 0.6 } },
    { k: 26, set: 'JaminBelakang', cam: 'STATIK', isi: 'dari belakang bahu Jamin, perempuan di jalan' },
    { k: 27, b: 1.2, set: 'PerempuanTunjuk', cam: 'DO', isi: 'perempuan menunjuk ke belakang, keranda hitam melayang' },
    { k: 27, b: 1, set: 'KerandaHitam', cam: 'TILT NAIK', isi: 'keranda hitam melayang dilihat dari bawah' },
    { k: 28, set: 'KerandaDekat', cam: 'DI', isi: 'kain keranda tersingkap sedikit' },
    { k: 29, set: 'JaminLari', cam: 'STATIK', isi: 'Jamin lari terbirit-birit' },
    { k: 30, set: 'PosKosong', cam: 'WIDE FADE', isi: 'pagi, pos ronda kosong, warga berkumpul' },
    { k: 31, set: 'SandalSet', cam: 'CU', isi: 'sandal Jamin dan kain kafan terlipat rapi' },
    { k: 32, b: 1, set: 'JalanMalam', cam: 'DI', isi: 'jalan kampung malam berkabut, sosok samar di ujung jalan' },
    { k: 32, b: 1, set: 'RumahWargaMalam', cam: 'PAN KANAN', isi: 'deret rumah warga tertutup' },
    { k: 33, b: 1.1, set: 'KadesDalam', cam: 'DI', isi: 'Pak Kades di dalam rumah menatap pintu' },
    { k: 33, b: 1, set: 'BayangPintu', cam: 'CU', isi: 'bayang kaki di celah bawah pintu' },
    { k: 34, set: 'MbahMalam', cam: 'STATIK', isi: 'Mbah Wiryo mengingatkan warga di beranda' },
    { k: 35, set: 'Kepala', cam: 'CU', isi: 'Mbah Wiryo: jangan dibuka', o: { jenis: 'mbah', dir: -1, x: 650, bicara: 1, pal: 'malam', sumber: 'teplok', lampu: [200, 980], tunduk: 4 } },
    { k: 36, b: 1.1, set: 'KetukSet', cam: 'CU', isi: 'tangan kurus mengetuk pintu dari luar' },
    { k: 36, b: 1, set: 'Penutup', cam: 'WIDE FADE', isi: 'kampung gelap dari jauh, api obor rombongan di ujung jalan' },
  ],
};
void Api; void cl; void Lapis; void uid;
