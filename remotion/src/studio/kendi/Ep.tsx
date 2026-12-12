import React from 'react';
import { Tokoh } from '../../kelir/tokoh';
import { PoseTidur } from '../../kelir/tokoh2';
import { Cerita, SP } from '../tipe';
import { perkiraanWaktu } from '../waktu';
import { PAL, Ruang, Bayang, Pelita, MejaRendah, Kendi, Tikar, Kasur, JamDinding, PintuPapan, PanciGantung, Rembes, Selendang, BersamaTokoh, Dingklik, Siluet, Langit, Bukit, Kelapa, Pisang, RumahPanggung, Tanah, Kabut, INK } from '../aset';

// Episode contoh studio WINGIT: "Kendi di Depan Tangga", bagian 1. Cerita dan semua adegan baru; tokoh dari mesin Tokoh.
const LANTAI = 1180;
const Laras: React.FC<{ x: number; y: number; s?: number; t: number; dir?: 1 | -1; sit?: boolean; arm?: [number, number]; fear?: number; aksi?: 'takut' | 'menoleh' | 'none'; look?: number; rim?: boolean }> = ({ s = 0.36, rim = true, ...p }) => { const tk = <Tokoh {...p} s={s} w rambut="kuncir" umur={19} rim={false} />; return rim ? <Siluet r={Math.max(1.2, s * 2.4)}>{tk}</Siluet> : tk; };
const Nenek: React.FC<{ x: number; y: number; s?: number; t: number; dir?: 1 | -1; lean?: number; arm?: [number, number]; rim?: boolean }> = ({ s = 0.32, t, ...p }) => <g><Siluet><Tokoh {...p} t={t} s={s} w rambut="uban" umur={72} tall={0.94} rim={false} /></Siluet><BersamaTokoh x={p.x} y={p.y} s={s} dir={p.dir} tall={0.94}><Selendang t={t} /></BersamaTokoh></g>;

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

/** Kendi dekat: kendi di anak tangga paling bawah, dinding papan rumah disinari jendela, tiang tangga di kiri-kanan */
const KendiDekat: React.FC<SP> = ({ t, o }) => { const pal = o.pagi ? PAL.fajar : PAL.amber; return (
  <Ruang pal={pal} lx={o.pagi ? 540 : 760} ly={o.pagi ? 300 : 420} t={t} dinding="papan" lantaiY={1150} terang={o.pagi ? 1.3 : 1}>
    {!o.pagi && <g><rect x={640} y={240} width={260} height={330} fill="#ffc46e" opacity={0.85 * (0.94 + 0.06 * Math.sin(t * 9))} /><path d="M 770 240 L 770 570 M 640 405 L 900 405" stroke={INK} strokeWidth={12} /><rect x={620} y={220} width={300} height={370} fill="none" stroke={INK} strokeWidth={22} /></g>}
    <rect x={90} y={0} width={46} height={1150} fill={INK} /><rect x={944} y={0} width={46} height={1150} fill={INK} />
    {[0, 1, 2].map((i) => <rect key={i} x={90} y={300 + i * 290} width={900} height={34} fill={INK} />)}
    <rect x={40} y={1090} width={1000} height={60} fill="#1a0d06" /><rect x={40} y={1090} width={1000} height={6} fill={o.pagi ? '#c8c6be' : '#ffb866'} opacity={0.3} />
    <Kendi x={540} y={1094} s={1.85} c="#1c0e07" kilau={o.pagi ? '#f0ece2' : '#ffc070'} isi={o.isi ?? 0} t={t} />
    {o.isi && Array.from({ length: 4 }, (_, i) => <circle key={i} cx={520 + i * 18} cy={1110 + ((t * 20 + i * 7) % 30)} r={3} fill="#cfe6f4" opacity={0.5} />)}
  </Ruang>); };

/** Ruang tengah: dinding anyaman, pelita di meja rendah, Laras duduk di tikar, bayangannya besar di dinding */
const Dalam: React.FC<SP> = ({ t, o }) => { const lx = 640, ly = 1000; const laras = (rim = true) => <Laras x={430} y={LANTAI - 10} s={0.38} t={t} dir={1} sit arm={[62, 40]} rim={rim} />; return (
  <Ruang pal={PAL.amber} lx={lx} ly={ly} t={t} tiang={[110]} terang={o.redup ? 0.7 : 1} bayang={<Bayang lx={lx} k={1.7} geser={-30}><Dingklik x={418} y={LANTAI - 10} h={128} />{laras(false)}</Bayang>}>
    <PanciGantung x={150} y={250} n={3} /><JamDinding x={880} y={640} s={0.7} t={t} />
    <Tikar x={480} y={LANTAI} w={620} h={80} /><MejaRendah x={650} y={LANTAI + 10} s={0.8} />
    <Pelita x={650} y={LANTAI - 68} s={0.9} t={t} miring={o.miring ?? 0} />
    <Dingklik x={418} y={LANTAI - 10} h={128} />{laras()}
    <Kendi x={940} y={LANTAI + 30} s={0.5} />
  </Ruang>); };

/** Kamar: Nenek tidur di kasur, dinding gedek, pelita redup di sudut, kendi kosong dekat pintu */
const Kamar: React.FC<SP> = ({ t }) => { const lx = 220, ly = 1060; return (
  <Ruang pal={PAL.amber} lx={lx} ly={ly} t={t} dinding="gedek" terang={0.85} tiang={[980]}>
    <rect x={700} y={420} width={180} height={240} fill="#2c3e52" /><path d="M 790 420 L 790 660 M 700 540 L 880 540" stroke={INK} strokeWidth={14} /><rect x={680} y={400} width={220} height={280} fill="none" stroke={INK} strokeWidth={22} />
    <Kasur x={640} y={LANTAI + 6} w={640} bantal={false} /><ellipse cx={815} cy={LANTAI - 84} rx={80} ry={24} fill="#d8ccb4" opacity={0.8} /><Siluet><PoseTidur x={650} y={LANTAI - 62} s={0.5} dir={1} /></Siluet>
    <path d="M 330 1112 C 480 1090 620 1094 720 1112 L 730 1140 L 320 1140 Z" fill="#cfc4ac" opacity={0.8} />
    <Pelita x={220} y={LANTAI} s={0.75} t={t} sumbu="pelita" />
    <Kendi x={110} y={LANTAI + 40} s={0.55} kilau="#ffb866" />
  </Ruang>); };

/** Pintu depan dari dalam: papan berceliah cahaya bulan, palang, pelita kecil di lantai. ketuk = getar, rembes = air masuk */
const Pintu: React.FC<SP> = ({ t, o }) => { const lx = 230, ly = 1100, ket = o.ketuk ? (sinPulse(t) * o.ketuk) : 0; const laras = (rim = true) => o.laras ? <Laras x={780} y={LANTAI} s={0.4} t={t} dir={-1} arm={[110, 20]} rim={rim} /> : null; return (
  <Ruang pal={PAL.amber} lx={lx} ly={ly} t={t} dinding="papan" celah={o.biru ? '#7fa8cc' : '#5c7a96'} terang={o.redup ? 0.7 : 0.9} bayang={o.laras && <Bayang lx={lx} k={1.5} geser={40}>{laras(false)}</Bayang>}>
    <PintuPapan x={560} y={LANTAI} w={380} h={800} t={t} ketuk={ket} celah={o.biru ? '#a8cdea' : '#7e9fbc'} />
    {o.biru && <rect x={360} y={360} width={400} height={830} fill="#9cc4e4" opacity={0.08 + 0.06 * Math.sin(t * 2)} style={{ mixBlendMode: 'screen' }} />}
    <Rembes x={560} y={LANTAI + 4} p={o.rembes ?? 0} t={t} />
    <Pelita x={230} y={LANTAI + 20} s={0.7} t={t} miring={o.miring ?? 0} sumbu="pelita" />
    {laras()}
  </Ruang>); };
const sinPulse = (t: number) => { const ph = (t * 1.25) % 1; return ph < 0.08 || (ph > 0.16 && ph < 0.24) || (ph > 0.32 && ph < 0.4) ? 1 : 0; };

/** Wajah dekat: siluet kepala Laras memenuhi bingkai, cahaya pelita dari kanan, bayangan raksasa di dinding */
const Wajah: React.FC<SP> = ({ t, o }) => { const lx = 1020, ly = 980; const kep = (rim = true) => <Laras x={450} y={2020} s={1.55} t={t} dir={1} aksi="menoleh" fear={0.6} look={o.look ?? 0} rim={rim} />; return (
  <Ruang pal={PAL.amber} lx={lx} ly={ly} t={t} lantaiY={1320} bayang={<Bayang lx={lx} lantaiY={1320} k={1.35} op={0.55} geser={-140} blur={22}>{kep(false)}</Bayang>}>
    {kep()}
    <Pelita x={980} y={1360} s={1.4} t={t} miring={-0.3} />
  </Ruang>); };

/** Api sangat dekat: lilin di mangkuk tanah, api condong ke arah pintu (kanan), sela pintu kebiruan di belakang */
const Api: React.FC<SP> = ({ t, o }) => (<Ruang pal={PAL.amber} lx={540} ly={960} t={t} lantaiY={1240} terang={o.kecil ? 0.65 : 1}>
  <rect x={860} y={0} width={10} height={1240} fill="#8fb6d6" opacity={0.5} /><rect x={930} y={0} width={8} height={1240} fill="#8fb6d6" opacity={0.4} />
  <Pelita x={540} y={1280} s={3.4} t={t} miring={o.miring ?? 0} padam={o.padam ?? 0} />
</Ruang>);

/** Bayangan tumbuh: Laras kecil di lantai, pelita di dekat kaki, bayangannya di dinding meninggi (k) */
const Tumbuh: React.FC<SP> = ({ t, o }) => { const lx = 790, ly = 1150, laras = (rim = true) => <g><Dingklik x={630} y={LANTAI} h={108} w={110} /><Laras x={640} y={LANTAI} s={0.32} t={t} dir={1} sit arm={[40, 60]} fear={0.5} rim={rim} /></g>; return (
  <Ruang pal={PAL.amber} lx={lx} ly={ly} t={t} tiang={[60, 1010]} bayang={<Bayang lx={lx} k={o.k ?? 2.6} op={0.8} geser={-60} blur={10}>{laras(false)}</Bayang>}>
    <Tikar x={600} y={LANTAI} w={480} h={70} />
    {laras()}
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
