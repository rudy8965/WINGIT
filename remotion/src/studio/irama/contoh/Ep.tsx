import React from 'react';
import type { SP } from '../../tipe';
import { perkiraanWaktu } from '../../waktu';
import { W, H, mix, sm, cl, sn, R, uid } from '../../visual/alat';
import { Pendar, Kabur } from '../../visual/cahaya';
import { WajahSeram } from '../../visual/wajah';
import type { CeritaIrama } from '../irama';
import { HITAM, DINGIN, LangitKali, AirKali, Tebing, Randu, KabutAir, JembatanSamping, JembatanLorong, Petromaks, Kunang, dekY } from './kali';
import { Ujang, UjangBahu, UjangDekat, Perempuan, TanganLepas, SIKLUS_UJANG } from './tokoh';

// CONTOH RITME DAN GERAK KAMERA: "Jembatan Kali" (klip pendek, bukan bagian video mana pun).
// Semua tokoh, latar dan benda baru (contoh/kali.tsx, contoh/tokoh.tsx). Satu cahaya hangat: petromaks Kang Ujang.
// Yang ditunjukkan:
//   - kamera ikut tokoh berjalan (shot 1, 3), dorong pelan ke wajah (4, 5), genggam dan miring saat tegang (7),
//   - ritme: kalimat pendek ditahan (4, 5), shot diam tanpa narasi (6), hening sebelum kejutan (5, 6, 7),
//   - kejutan dengan potongan keras + guncang + hentak zoom (8), lalu potongan cepat 0,45 dan 0,55 detik (9, 10).

const KECEPATAN = 520; // satuan tokoh per detik (jalan pelan, capek pulang dari sawah)
const BERHENTI4 = 0.34; // shot 4: Ujang mulai berhenti pada pecahan shot ini
/** angka gerak yang dibaca suara latar (scripts/suara_latar/jembatan.py) supaya langkah kaki jatuh tepat di tapak */
export const SUARA_CONTOH = { kecepatan: KECEPATAN, siklus: SIKLUS_UJANG, berhenti4: BERHENTI4 };

// ---------- set ----------

/** tepi seberang kali: rumpun bambu dan semak, gundukan bulat bertumpuk (bukan gunung runcing); geser = paralaks */
const TepiSeberang: React.FC<{ y: number; tinggi?: number; c?: string; seed?: number; geser?: number; t: number }> = ({ y, tinggi = 90, c = '#1a1414', seed = 0, geser = 0, t }) => (
  <g transform={`translate(${-geser} 0)`} fill={c}>
    <rect x={-400} y={y - 10} width={W + 4000} height={60} />
    {Array.from({ length: 60 }, (_, i) => { const x = -400 + i * 70 + 30 * R(i, seed), r = tinggi * (0.45 + 0.6 * R(i, seed + 1)); return <ellipse key={i} cx={x} cy={y - r * 0.35} rx={r * 0.9} ry={r * 0.8} />; })}
    {/* bambu: batang tipis melengkung dengan ujung daun bergoyang */}
    {Array.from({ length: 16 }, (_, i) => { const x = -300 + i * 260 + 80 * R(i, seed + 2), h = tinggi * (2.4 + 1.4 * R(i, seed + 3)), b = 30 + 14 * Math.sin(t * 0.7 + i); return <path key={`b${i}`} d={`M ${x} ${y} Q ${x + b * 0.3} ${y - h * 0.6} ${x + b} ${y - h}`} stroke={c} strokeWidth={5} fill="none" />; })}
  </g>);

/** 1. ESW jembatan dari samping, Kang Ujang kecil berjalan dengan petromaks, kamera ikut pelan */
export const uj1 = (ts: number) => { const s = 0.27, x = 250 + KECEPATAN * s * ts; return { x, y: dekY(x, -150, 1230, 1150, 0.9), s }; };
const S1: React.FC<SP> = ({ t, o }) => {
  const u = uj1(o._ts ?? 0), lx = u.x + 66 * u.s * 4.1, ly = u.y - 300 * u.s;
  return (<g>
    <LangitKali t={t} lx={lx} ly={ly} r={900} bulan={[860, 330]} />
    <TepiSeberang t={t} y={1110} />
    <Randu t={t} x={880} y={1100} s={0.62} c="#120d0d" seed={2} />
    <Randu t={t} x={140} y={1110} s={0.45} c="#140f0f" seed={5} />
    <AirKali t={t} y0={1100} lx={lx} terang={0.9} />
    <KabutAir t={t} y={1140} op={0.4} />
    <JembatanSamping t={t} x0={-150} x1={1230} y={1150} yAir={1210} s={0.9} lentur={[u.x, 0.6]} />
    <Ujang x={u.x} y={u.y} s={u.s} t={t} jarak={KECEPATAN * u.s * (o._ts ?? 0)} seed={1} />
    <Kunang t={t} x0={0} x1={W} y0={1250} y1={1700} n={9} />
    <Tebing t={t} x={330} y={1920} s={1.05} sisi={-1} seed={3} />
    <Tebing t={t} x={800} y={1960} s={0.9} sisi={1} seed={8} />
  </g>);
};

/** 2. sisipan rendah: kaki telanjang di papan yang melentur, petromaks berayun setinggi lutut; latar bergeser (kamera ikut) */
const S2: React.FC<SP> = ({ t, o }) => {
  const s = 1.7, ts = o._ts ?? 0, jalan = KECEPATAN * s * ts, yd = 1250, x = 430;
  return (<g>
    <LangitKali t={t} lx={x + 300} ly={950} r={1200} bulan={null} />
    <TepiSeberang t={t} y={1000} tinggi={110} c="#181212" seed={7} geser={jalan * 0.15} />
    <AirKali t={t} y0={1000} lx={x + 300} terang={1} />
    <g transform={`translate(${-jalan} 0)`}><JembatanSamping t={t} x0={-5000} x1={8000} y={yd} yAir={1980} s={s} lentur={[x + jalan, 1]} seed={2} /></g>
    <Ujang x={x} y={yd + 14} s={s} t={t} jarak={jalan} seed={1} />
  </g>);
};

/** 3. MS profil berjalan, kamera sejajar: pegangan jembatan dan tepi seberang bergeser beda kecepatan (paralaks) */
const S3: React.FC<SP> = ({ t, o }) => {
  const s = 0.92, ts = o._ts ?? 0, jalan = KECEPATAN * s * ts, yd = 1330, x = 430;
  return (<g>
    <LangitKali t={t} lx={x + 220} ly={1000} r={1100} bulan={[900 - jalan * 0.02, 380]} />
    <g transform={`translate(${-jalan * 0.08} 0)`}><Randu t={t} x={1040} y={1110} s={0.9} c="#161010" seed={9} /><Randu t={t} x={1900} y={1110} s={1} c="#161010" seed={4} /></g>
    <TepiSeberang t={t} y={1110} tinggi={100} c="#1a1313" seed={11} geser={jalan * 0.2} />
    <AirKali t={t} y0={1120} lx={x + 260} />
    <KabutAir t={t} y={1150} op={0.35} seed={4} />
    <g transform={`translate(${-jalan} 0)`}><JembatanSamping t={t} x0={-5000} x1={8000} y={yd} yAir={2100} s={s} lentur={[x + jalan, 1]} seed={6} /></g>
    <Ujang x={x} y={yd + 7} s={s} t={t} jarak={jalan} seed={1} />
    {/* tiang pegangan terdekat lewat di depan kamera, kabur */}
    <Kabur b={16} op={0.95}><g transform={`translate(${1500 - ((jalan * 1.6) % 2200)} 0)`}><rect x={-50} y={-200} width={100} height={2400} fill={HITAM} /></g></Kabur>
  </g>);
};

/** 4. FS di tengah jembatan: berjalan lalu berhenti saat namanya dipanggil; kabut dari belakang */
const S4: React.FC<SP> = ({ t, o }) => {
  const s = 0.56, ts = o._ts ?? 0, d = o._dur ?? 3, berhenti = d * BERHENTI4, henti = sm(cl((ts - berhenti) / 0.5));
  const jarakJalan = ts < berhenti + 0.5 ? KECEPATAN * s * (ts - 0.25 * Math.max(0, ts - berhenti) ** 2) : KECEPATAN * s * (berhenti + 0.25 * 0.25 + 0.5 * 0.5);
  const x = 60 + jarakJalan, y = dekY(x, -400, 1500, 1330, s * 1.4);
  return (<g>
    <LangitKali t={t} lx={x + 130} ly={y - 190} r={1000} bulan={[200, 420]} />
    <TepiSeberang t={t} y={1290} tinggi={80} c="#1a1313" seed={13} />
    <Randu t={t} x={160} y={1300} s={0.8} c="#141010" seed={7} />
    <AirKali t={t} y0={1290} lx={x + 130} />
    <JembatanSamping t={t} x0={-400} x1={1500} y={1330} yAir={1420} s={s * 1.4} lentur={[x, 0.8]} seed={3} />
    <KabutAir t={t} y={1260} op={0.5} seed={9} tebal={300} />
    <Ujang x={x} y={y} s={s} t={t} jarak={jarakJalan} henti={henti} seed={1} />
    <Tebing t={t} x={980} y={1930} s={1} sisi={1} seed={12} />
  </g>);
};

/** 5. CU profil Kang Ujang, disinari petromaks dari bawah; mata pelan melirik ke belakang */
const S5: React.FC<SP> = ({ t, o }) => {
  const p = o._p ?? 0;
  return (<g>
    <LangitKali t={t} lx={760} ly={1500} r={1250} bulan={null} />
    <Kabur b={14}><JembatanSamping t={t} x0={-600} x1={1700} y={1450} yAir={2100} s={1.6} seed={5} /></Kabur>
    <KabutAir t={t} y={1100} op={0.3} seed={2} tebal={500} />
    <UjangDekat x={430} y={980} s={1.05} t={t} lirik={sm(cl((p - 0.45) / 0.35))} />
    <Pendar x={760} y={1560} r={500} t={t} op={0.8} />
  </g>);
};

/** 6. DIAM: jembatan di belakangnya, kosong, ujungnya hilang di kabut (tidak ada siapa-siapa) */
const S6: React.FC<SP> = ({ t }) => (<g>
  <LangitKali t={t} lx={540} ly={2100} r={1500} bulan={[760, 360]} />
  <AirKali t={t} y0={980} lx={540} terang={0.5} />
  <JembatanLorong t={t} vx={540} vy={1000} yDepan={1960} lebar={1500} terang={0.9} lx={540} />
  <KabutAir t={t} y={980} op={0.75} tebal={260} seed={5} />
  <KabutAir t={t} y={1150} op={0.35} tebal={400} seed={6} />
</g>);

/** 7. MCU dari belakang bahu: kepala menoleh pelan ke kamera; jembatan di depannya disinari petromaks */
const S7: React.FC<SP> = ({ t, o }) => {
  const p = o._p ?? 0;
  return (<g>
    <LangitKali t={t} lx={300} ly={1350} r={1300} bulan={null} />
    <AirKali t={t} y0={1000} lx={300} terang={0.7} />
    <JembatanLorong t={t} vx={600} vy={1010} yDepan={1960} lebar={1400} terang={1} lx={300} />
    <KabutAir t={t} y={1000} op={0.6} seed={8} />
    <Pendar x={240} y={1400} r={700} t={t} op={0.7} />
    <UjangBahu x={560} y={1250} s={1.05} t={t} noleh={sm(cl((p - 0.12) / 0.8))} />
  </g>);
};

/** 8. KEJUT: wajah perempuan tepat di depan, rambut basah menjuntai; cahaya petromaks dari bawah kanan */
const S8: React.FC<SP> = ({ t, o }) => {
  const p = o._p ?? 0;
  return (<g>
    <LangitKali t={t} lx={820} ly={1700} r={1500} bulan={null} />
    <Pendar x={820} y={1650} r={900} t={t} op={0.9} />
    <WajahSeram x={520} y={860} s={1.12} t={t} seed={11} lampu={1} rambut="hitam" kusut={0.85} keriput={0.25} seram={0.75 + 0.2 * p} mulut={0.15 + 0.3 * p} lirik={-0.2} baju="#1a0d0a" />
  </g>);
};

/** 9. potongan cepat: tangan melepas pegangan petromaks */
const S9: React.FC<SP> = ({ t, o }) => {
  const p = o._p ?? 0;
  return (<g>
    <LangitKali t={t} lx={600} ly={1300} r={1300} bulan={null} />
    <Pendar x={600} y={1300 + 300 * p * p} r={600} t={t} />
    <TanganLepas x={560} y={820} s={1.1} t={t} buka={sm(cl(p * 1.8))} jatuh={sm(cl((p - 0.35) / 0.65))} />
  </g>);
};

/** 10. potongan cepat: petromaks berputar jatuh melewati papan jembatan ke air */
const S10: React.FC<SP> = ({ t, o }) => {
  const p = o._p ?? 0, y = mix(260, 1500, p * p), ay = 160 * p;
  return (<g>
    <LangitKali t={t} lx={540} ly={y + 150} r={1100} bulan={null} />
    <AirKali t={t} y0={1450} lx={540} terang={0.9 + 0.1 * p} />
    <JembatanSamping t={t} x0={-900} x1={2000} y={330} yAir={1600} s={2.6} seed={7} />
    <Petromaks x={540} y={y} s={1.5} t={t} ayun={ay} />
  </g>);
};

/** 11. WS: percikan, cahaya tenggelam di dalam air lalu padam; di jembatan yang gelap kini berdiri dua sosok */
const S11: React.FC<SP> = ({ t, o }) => {
  const ts = o._ts ?? 0, redup = sm(cl(ts / 2.2)), x = 520, y = dekY(x, -150, 1230, 1150, 0.9);
  const id = uid('tg');
  return (<g>
    <LangitKali t={t} lx={560} ly={1330} r={700} padam={0.6 + 0.4 * redup} bulan={[860, 330]} />
    <TepiSeberang t={t} y={1110} c="#141012" />
    <Randu t={t} x={880} y={1100} s={0.62} c="#0e0b0d" seed={2} />
    <AirKali t={t} y0={1100} lx={560} terang={0.6 * (1 - redup)} arus={1.4} />
    {/* cahaya petromaks di bawah air: pendar hijau-ambar yang turun dan memudar */}
    <defs><radialGradient id={id}><stop offset="0" stopColor="#ffcf7a" stopOpacity={0.8} /><stop offset="0.4" stopColor="#a8803a" stopOpacity={0.35} /><stop offset="1" stopColor="#203020" stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={560} cy={1360 + 120 * redup} rx={260 * (1 - 0.4 * redup)} ry={110 * (1 - 0.4 * redup)} fill={`url(#${id})`} opacity={1 - redup} style={{ mixBlendMode: 'screen' }} />
    {/* percikan dan lingkaran riak yang melebar */}
    {Array.from({ length: 14 }, (_, i) => { const a = -90 + (R(i, 4) - 0.5) * 140, v = 600 + 500 * R(i, 5), tt = ts - 0.02 * R(i, 6), gx = 560 + Math.cos((a * Math.PI) / 180) * v * tt * 0.6, gy = 1300 + Math.sin((a * Math.PI) / 180) * v * tt + 1400 * tt * tt; return tt > 0 && gy < 1320 ? <ellipse key={i} cx={gx} cy={gy} rx={5} ry={9} fill="#e8d8c0" opacity={0.7 * cl(1 - tt / 0.9)} /> : null; })}
    {[0, 0.35, 0.7].map((d, i) => { const r = Math.max(0, ts - d) * 260; return r > 0 ? <ellipse key={`r${i}`} cx={560} cy={1305} rx={r} ry={r * 0.16} fill="none" stroke="#d8c8b8" strokeWidth={3} opacity={0.5 * cl(1 - r / 700)} /> : null; })}
    <KabutAir t={t} y={1140} op={0.5} c="#8a96aa" />
    <JembatanSamping t={t} x0={-150} x1={1230} y={1150} yAir={1210} s={0.9} c="#070505" />
    <Ujang x={x} y={y} s={0.27} t={t} henti={1} dir={-1} lampu={false} c="#070505" seed={1} />
    <Perempuan x={x - 62} y={y} s={0.25} t={t} dir={1} c="#070505" seed={4} />
    <Tebing t={t} x={330} y={1920} s={1.05} sisi={-1} seed={3} c="#060404" />
    <Tebing t={t} x={800} y={1960} s={0.9} sisi={1} seed={8} c="#060404" />
  </g>);
};

// ---------- cerita ----------

const NARASI = [
  'Malam itu Kang Ujang pulang dari sawah lewat jembatan kayu di atas kali.',
  'Petromaks di tangannya mendesis, dan jembatan berderit di setiap langkah.',
  'Di tengah jembatan, ada suara perempuan memanggil namanya dari belakang.',
  'Kang Ujang berhenti.',
  'Pelan-pelan, ia menoleh.',
  'Perempuan itu sudah berdiri tepat di depan wajahnya.',
  'Petromaks jatuh ke kali, dan jembatan itu gelap.',
];

export const CONTOH_IRAMA: CeritaIrama = {
  id: 'ContohIrama', judul: 'Jembatan Kali', audio: 'vo/contoh-jembatan-latar.mp3', judulAtas: true, ekor: 1.8,
  kalimat: perkiraanWaktu(NARASI, { kps: 2.4, jeda: 0.45 }),
  shots: [
    { k: 0, set: 's1', cam: 'ESW IKUT', isi: 'ESW jembatan dari samping, Ujang kecil berjalan, kamera ikut pelan sambil mendorong',
      gerak: [{ jenis: 'ikut', jalur: (ts) => { const u = uj1(ts); return [u.x, u.y - 150]; }, kuat: 0.35 }, { jenis: 'dorong', ke: [540, 1150], z: 0.06 }] },
    { k: 1, b: 0.9, set: 's2', cam: 'SISIP RENDAH', isi: 'Sisipan kaki telanjang di papan, petromaks setinggi lutut', gerak: [{ jenis: 'geser', dx: -50 }, { jenis: 'genggam', kuat: 0.6 }] },
    { k: 1, b: 1.1, set: 's3', cam: 'MS SEJAJAR', isi: 'MS profil berjalan, pegangan dan tepi seberang bergeser (paralaks)', gerak: [{ jenis: 'genggam', kuat: 0.5 }, { jenis: 'dorong', ke: [600, 900], z: 0.04 }] },
    { k: 2, set: 's4', cam: 'FS DI', isi: 'FS tengah jembatan, Ujang berhenti saat dipanggil', tahan: 0.6, gerak: [{ jenis: 'dorong', ke: [560, 1160], z: 0.09, mulai: 0.3 }] },
    { k: 3, set: 's5', cam: 'CU DI', isi: 'CU profil, keringat, mata melirik ke belakang', tahan: 1.1, hening: 1.1, gerak: [{ jenis: 'dorong', ke: [560, 780], z: 0.12 }] },
    { k: 3, set: 's6', cam: 'POV DI', isi: 'DIAM: jembatan di belakangnya kosong, hilang ke kabut', diam: 1.7, hening: 1.7, potong: 'fade', gerak: [{ jenis: 'dorong', ke: [540, 1000], z: 0.07, ease: 'lin' }] },
    { k: 4, set: 's7', cam: 'MCU BAHU', isi: 'MCU dari belakang bahu, kepala menoleh pelan', tahan: 0.5, hening: 2.6, gerak: [{ jenis: 'genggam', kuat: 0.8 }, { jenis: 'miring', sudut: 2.2 }, { jenis: 'dorong', ke: [600, 1100], z: 0.05 }] },
    { k: 5, set: 's8', cam: 'CU KEJUT', isi: 'KEJUT: wajah perempuan tepat di depan', kejut: true, tahan: 0.5, gerak: [{ jenis: 'dorong', ke: [520, 860], z: 0.05 }] },
    { k: 6, set: 's9', cam: 'ECU', isi: 'Potongan cepat: tangan melepas pegangan', dur: 0.45, potong: 'keras', gerak: [{ jenis: 'getar', kuat: 8, lama: 0.4 }] },
    { k: 6, set: 's10', cam: 'ECU JATUH', isi: 'Potongan cepat: petromaks jatuh berputar', dur: 0.55, potong: 'keras', gerak: [{ jenis: 'geser', dy: 90, ease: 'in' }] },
    { k: 6, set: 's11', cam: 'WS DO', isi: 'WS percikan, cahaya tenggelam, dua sosok di jembatan gelap', potong: 'keras', gerak: [{ jenis: 'mundur', dari: [560, 1200], z: 0.1 }] },
  ],
  sets: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7, s8: S8, s9: S9, s10: S10, s11: S11 },
};
