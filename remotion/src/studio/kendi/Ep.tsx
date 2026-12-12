import React from 'react';
import { Tokoh } from '../../kelir/tokoh';
import { PoseTidur } from '../../kelir/tokoh2';
import { Cerita, SP } from '../tipe';
import { perkiraanWaktu } from '../waktu';
import { PAL, Ruang, Bayang, Pelita, MejaRendah, Kendi, Tikar, Kasur, JamDinding, PintuPapan, PanciGantung, Rembes, Selendang, Langit, Bukit, Kelapa, Pisang, RumahPanggung, Tanah, Kabut, INK } from '../aset';

// Episode contoh studio WINGIT: "Kendi di Depan Tangga", bagian 1. Cerita dan semua adegan baru; tokoh dari mesin Tokoh.
const LANTAI = 1180;
const Laras: React.FC<{ x: number; y: number; s?: number; t: number; dir?: 1 | -1; sit?: boolean; arm?: [number, number]; fear?: number; aksi?: 'takut' | 'menoleh' | 'none'; look?: number; rim?: boolean }> = ({ s = 0.36, ...p }) => <Tokoh {...p} s={s} w rambut="kuncir" umur={19} />;
const Nenek: React.FC<{ x: number; y: number; s?: number; t: number; dir?: 1 | -1; lean?: number; arm?: [number, number]; rim?: boolean }> = ({ s = 0.32, t, ...p }) => <Tokoh {...p} t={t} s={s} w rambut="uban" umur={72} tall={0.94} extra={<Selendang t={t} />} />;

/** Luar: rumah panggung di bawah bulan, kebun kelapa dan pisang, bukit berkabut berlapis. pagi = fajar kelabu, kendi penuh. */
const Luar: React.FC<SP> = ({ t, o }) => { const pal = o.pagi ? PAL.fajar : PAL.amber; return (<g>
  <Langit pal={pal} bulan={o.pagi ? null : [800, 300]} t={t} H={1200} />
  <Bukit pal={pal} y={760} lapis={0} seed={2} tinggi={170} t={t} /><Kabut y={800} c={pal.kabut} op={0.28} t={t} />
  <Bukit pal={pal} y={900} lapis={1} seed={5} tinggi={130} t={t} /><Kabut y={940} c={pal.kabut} op={0.22} t={t + 30} />
  <Kelapa x={890} y={1060} s={0.62} t={t} c={pal.siluet[2]} condong={-8} /><Kelapa x={170} y={1080} s={0.74} t={t} c={pal.siluet[2]} condong={10} />
  <Bukit pal={pal} y={1040} lapis={2} seed={9} tinggi={70} t={t} />
  <RumahPanggung x={610} y={1132} s={0.6} t={t} nyalaJendela={!o.pagi} c={pal.siluet[3]} />
  <Pisang x={930} y={1140} s={0.78} t={t} c={pal.siluet[3]} /><Pisang x={290} y={1140} s={0.55} t={t + 3} c={pal.siluet[3]} />
  <Tanah y={1132} c={pal.siluet[3]} t={t} />
  <Kendi x={418} y={1134} s={0.26} c={pal.siluet[3]} kilau={o.pagi ? '#e8e4d8' : '#cfe0ff'} isi={o.pagi ? 1 : 0} t={t} />
  {o.nenek && <Nenek x={352} y={1134} s={0.27} t={t} lean={18} arm={[48, 30]} />}
  <Kelapa x={-40} y={1500} s={1.5} t={t} c="#050302" condong={6} />
</g>); };

/** Kendi dekat: anak tangga, dinding rumah kabur dengan jendela menyala, kilau bulan di bibir kendi */
const KendiDekat: React.FC<SP> = ({ t, o }) => { const pal = o.pagi ? PAL.fajar : PAL.amber; return (<g>
  <Langit pal={pal} H={1200} t={t} />
  <g opacity={0.9}><rect x={-40} y={120} width={1200} height={980} fill={pal.siluet[2]} />{!o.pagi && <rect x={600} y={300} width={260} height={320} fill="#ffc06a" opacity={0.55} />}{Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130} y={120} width={6} height={980} fill="#000" opacity={0.4} />)}</g>
  <g fill={pal.siluet[3]}>{[0, 1, 2].map((i) => <rect key={i} x={120 - i * 70} y={760 + i * 140} width={560} height={30} />)}<path d="M 140 700 L -40 1180 M 660 700 L 480 1180" stroke={pal.siluet[3]} strokeWidth={36} /></g>
  <Tanah y={1150} c={pal.siluet[3]} t={t} />
  <Kendi x={620} y={1170} s={1.9} c="#1a0d06" kilau={o.pagi ? '#f0ece2' : '#bcd6f2'} isi={o.isi ?? 0} t={t} />
  {o.isi && <g>{Array.from({ length: 3 }, (_, i) => <path key={i} d={`M ${560 + i * 40} 760 l 0 ${30 + i * 12}`} stroke="#cfe6f4" strokeWidth={3} opacity={0.5} />)}</g>}
</g>); };

/** Ruang tengah: dinding anyaman, pelita di meja rendah, Laras duduk di tikar, bayangannya besar di dinding */
const Dalam: React.FC<SP> = ({ t, o }) => { const lx = 640, ly = 1000; const laras = <Laras x={430} y={LANTAI} s={0.38} t={t} dir={1} sit arm={[62, 40]} />; return (
  <Ruang pal={PAL.amber} lx={lx} ly={ly} t={t} tiang={[110]} terang={o.redup ? 0.7 : 1} bayang={<Bayang lx={lx} k={2.2} op={0.5} geser={-60}>{laras}</Bayang>}>
    <PanciGantung x={150} y={250} n={3} /><JamDinding x={880} y={640} s={0.7} t={t} />
    <Tikar x={480} y={LANTAI} w={620} h={80} /><MejaRendah x={650} y={LANTAI + 10} s={0.8} />
    <Pelita x={650} y={LANTAI - 68} s={0.9} t={t} miring={o.miring ?? 0} />
    {laras}
    <Kendi x={940} y={LANTAI + 30} s={0.5} />
  </Ruang>); };

/** Kamar: Nenek tidur di kasur, dinding gedek, pelita redup di sudut, kendi kosong dekat pintu */
const Kamar: React.FC<SP> = ({ t }) => { const lx = 220, ly = 1060; return (
  <Ruang pal={PAL.amber} lx={lx} ly={ly} t={t} dinding="gedek" terang={0.85} tiang={[980]}>
    <rect x={700} y={420} width={180} height={240} fill="#2c3e52" /><path d="M 790 420 L 790 660 M 700 540 L 880 540" stroke={INK} strokeWidth={14} /><rect x={680} y={400} width={220} height={280} fill="none" stroke={INK} strokeWidth={22} />
    <Kasur x={640} y={LANTAI + 6} w={620} /><PoseTidur x={600} y={LANTAI - 64} s={0.34} dir={-1} />
    <path d="M 380 1110 C 520 1080 760 1080 940 1100 L 950 1140 L 370 1140 Z" fill="#cfc4ac" opacity={0.85} />
    <Pelita x={220} y={LANTAI} s={0.75} t={t} sumbu="pelita" />
    <Kendi x={110} y={LANTAI + 40} s={0.55} kilau="#ffb866" />
  </Ruang>); };

/** Pintu depan dari dalam: papan berceliah cahaya bulan, palang, pelita kecil di lantai. ketuk = getar, rembes = air masuk */
const Pintu: React.FC<SP> = ({ t, o }) => { const lx = 230, ly = 1100, ket = o.ketuk ? (sinPulse(t) * o.ketuk) : 0; const laras = o.laras ? <Laras x={780} y={LANTAI} s={0.4} t={t} dir={-1} arm={[110, 20]} /> : null; return (
  <Ruang pal={PAL.amber} lx={lx} ly={ly} t={t} dinding="papan" celah={o.biru ? '#7fa8cc' : '#5c7a96'} terang={o.redup ? 0.7 : 0.9} bayang={laras && <Bayang lx={lx} k={1.8} op={0.45} geser={80}>{laras}</Bayang>}>
    <PintuPapan x={560} y={LANTAI} w={380} h={800} t={t} ketuk={ket} celah={o.biru ? '#a8cdea' : '#7e9fbc'} />
    {o.biru && <rect x={360} y={360} width={400} height={830} fill="#9cc4e4" opacity={0.08 + 0.06 * Math.sin(t * 2)} style={{ mixBlendMode: 'screen' }} />}
    <Rembes x={560} y={LANTAI + 4} p={o.rembes ?? 0} t={t} />
    <Pelita x={230} y={LANTAI + 20} s={0.7} t={t} miring={o.miring ?? 0} sumbu="pelita" />
    {laras}
  </Ruang>); };
const sinPulse = (t: number) => { const ph = (t * 1.25) % 1; return ph < 0.08 || (ph > 0.16 && ph < 0.24) || (ph > 0.32 && ph < 0.4) ? 1 : 0; };

/** Wajah dekat: siluet kepala Laras memenuhi bingkai, cahaya pelita dari kanan, bayangan raksasa di dinding */
const Wajah: React.FC<SP> = ({ t, o }) => { const lx = 1020, ly = 980; const kep = <Laras x={450} y={2020} s={1.55} t={t} dir={1} aksi="menoleh" fear={0.6} look={o.look ?? 0} />; return (
  <Ruang pal={PAL.amber} lx={lx} ly={ly} t={t} lantaiY={1320} bayang={<Bayang lx={lx} lantaiY={1320} k={1.35} op={0.55} geser={-140} blur={22}>{kep}</Bayang>}>
    {kep}
    <Pelita x={980} y={1360} s={1.4} t={t} miring={-0.3} />
  </Ruang>); };

/** Api sangat dekat: lilin di mangkuk tanah, api condong ke arah pintu (kanan), sela pintu kebiruan di belakang */
const Api: React.FC<SP> = ({ t, o }) => (<Ruang pal={PAL.amber} lx={540} ly={960} t={t} lantaiY={1240} terang={o.kecil ? 0.65 : 1}>
  <rect x={860} y={0} width={10} height={1240} fill="#8fb6d6" opacity={0.5} /><rect x={930} y={0} width={8} height={1240} fill="#8fb6d6" opacity={0.4} />
  <Pelita x={540} y={1280} s={3.4} t={t} miring={o.miring ?? 0} padam={o.padam ?? 0} />
</Ruang>);

/** Bayangan tumbuh: Laras kecil di lantai, pelita di dekat kaki, bayangannya di dinding meninggi (k) */
const Tumbuh: React.FC<SP> = ({ t, o }) => { const lx = 790, ly = 1150, laras = <Laras x={640} y={LANTAI} s={0.32} t={t} dir={1} sit arm={[40, 60]} fear={0.5} />; return (
  <Ruang pal={PAL.amber} lx={lx} ly={ly} t={t} tiang={[60, 1010]} bayang={<Bayang lx={lx} k={o.k ?? 2.6} op={0.62} geser={-120} blur={12}>{laras}</Bayang>}>
    <Tikar x={600} y={LANTAI} w={480} h={70} />
    {laras}
    <Pelita x={790} y={LANTAI + 14} s={0.7} t={t} miring={-0.2} />
  </Ruang>); };

const teks = [
  'Setiap malam, Nenek menaruh kendi berisi air di depan tangga rumah.',
  'Katanya, untuk yang lewat dan kehausan.',
  'Laras tidak pernah bertanya, siapa yang lewat tengah malam.',
  'Malam itu Nenek tidur lebih awal, dan kendinya lupa diisi.',
  'Laras malas menimba. Pintu ia palang, pelita ia kecilkan.',
  'Lewat tengah malam, ada yang mengetuk.',
  'Nduk... minta air.',
  'Suaranya serak, seperti tenggorokan yang sudah lama kering.',
  'Laras diam. Api pelita miring ke arah pintu.',
  'Di dinding, bayangannya sendiri tumbuh lebih tinggi dari biasanya.',
  'Ketukan berhenti. Dari bawah pintu, air merembes masuk.',
  'Paginya, kendi di depan tangga sudah penuh lagi.',
  'Airnya asin, seperti air laut.',
];
const kal = perkiraanWaktu(teks); kal[6].speaker = 'Suara';

export const KENDI: Cerita = {
  id: 'kendi-1', judul: 'Kendi di Depan Tangga', bagian: 'Bagian 1', penutup: 'Bersambung', fps: 60, audio: null, ekor: 2.2,
  kalimat: kal, gaib: ['Suara'],
  sets: { Luar, KendiDekat, Dalam, Kamar, Pintu, Wajah, Api, Tumbuh },
  shots: [
    { k: 0, set: 'Luar', cam: 'WIDE', isi: 'rumah panggung di bawah bulan, Nenek kecil menaruh kendi di kaki tangga', o: { nenek: true } },
    { k: 1, set: 'KendiDekat', cam: 'CU', isi: 'kendi tanah di kaki tangga, kilau bulan' },
    { k: 2, set: 'Dalam', cam: 'DI', isi: 'Laras duduk di tikar dekat pelita, bayangannya besar di dinding anyaman' },
    { k: 3, set: 'Kamar', cam: 'PAN KANAN', isi: 'Nenek tidur, kendi kosong di sudut dekat pintu' },
    { k: 4, b: 1.4, set: 'Pintu', cam: 'STATIK', isi: 'Laras memasang palang pintu', o: { laras: true } },
    { k: 4, b: 0.8, set: 'Api', cam: 'CU', isi: 'api pelita mengecil', o: { kecil: true } },
    { k: 5, set: 'Pintu', cam: 'DI', isi: 'pintu bergetar diketuk', o: { ketuk: 1, redup: true } },
    { k: 6, set: 'Pintu', cam: 'STATIK', isi: 'suara di balik pintu, sela papan kebiruan', o: { ketuk: 0.4, biru: true, redup: true }, kam: { z: [1.18, 1.22], f: [560, 760] } },
    { k: 7, set: 'Wajah', cam: 'CU', isi: 'siluet wajah Laras menoleh ke pintu', o: { lookR: [0, 8] } },
    { k: 8, set: 'Api', cam: 'CU', isi: 'api condong ke arah pintu', o: { miringR: [0.1, 1] } },
    { k: 9, set: 'Tumbuh', cam: 'DO', isi: 'bayangan Laras di dinding meninggi', o: { kR: [2.3, 3.4] } },
    { k: 10, set: 'Pintu', cam: 'TILT TURUN', isi: 'air merembes dari bawah pintu', o: { biru: true, redup: true, rembesR: [0.1, 1] }, kam: { z: [1.45, 1.55], f: [560, 1120] } },
    { k: 11, set: 'Luar', cam: 'WIDE FADE', isi: 'fajar kelabu, kendi di kaki tangga penuh', o: { pagi: true } },
    { k: 12, set: 'KendiDekat', cam: 'CU', isi: 'air di kendi beriak, dingin', o: { pagi: true, isi: 1 } },
  ],
};
