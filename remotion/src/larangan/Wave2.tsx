import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, W, H, mix, sm, clamp, Sky, Mist } from '../jono/lib';
import { Walker } from '../pintu/Walker';
import { BusExt, Woman } from '../jono/parts';
import { WoodWall, DoorIn, BoySit, Bed, Phone, Hospital } from './parts';
import { Frame, useT, Room, FLOOR } from './Wave1';

const Hem: React.FC<{ t: number; dark?: number }> = ({ t, dark = 0 }) => (<g>
  <path d={`M690 ${FLOOR} L1020 ${FLOOR} L1180 ${H + 300} L520 ${H + 300} Z`} fill="#cfd8d6" opacity={0.12} />
  <g transform={`translate(${Math.sin(t * 1.3) * 5} 0)`} opacity={0.95}><path d={`M760 ${FLOOR + 3} Q770 ${FLOOR + 70} 748 ${FLOOR + 150 + dark * 160} L930 ${FLOOR + 150 + dark * 160} Q910 ${FLOOR + 70} 920 ${FLOOR + 3} Z`} fill={dark ? '#0a0a0a' : '#ebe7da'} />
    <ellipse cx={788} cy={FLOOR + 180 + dark * 160} rx={22} ry={8} fill="#020304" /><ellipse cx={888} cy={FLOOR + 180 + dark * 160} rx={22} ry={8} fill="#020304" /></g></g>);
const Rings: React.FC<{ t: number; x?: number; y?: number; c?: string }> = ({ t, x = 860, y = 1100, c = C.cream }) => (<g>{[0, 1, 2].map(i => { const r = ((t * 260 + i * 120) % 360) + 30; return <circle key={i} cx={x} cy={y} r={r} fill="none" stroke={c} strokeWidth={3} opacity={Math.max(0, 0.45 - r / 800)} />; })}</g>);
const SitRian: React.FC<{ t: number; head?: number; lean?: number; phone?: boolean; shake?: number }> = ({ t, head = 0, lean = 0, phone, shake }) => (<><Bed x={-60} y={1510} t={t} /><BoySit x={470} y={1425} s={1.05} t={t} head={head} lean={lean} phone={phone} shake={shake} /></>);

// 9 suara perempuan dari luar: ujung gaun putih di celah pintu.
const M9: React.FC = () => { const { t } = useT(); return (<Frame z={1 + t * 0.012} oy={1100}><Room t={t} gap={1}><Hem t={t} /><Rings t={t} /><Mist t={t} y={FLOOR + 20} op={0.25} /></Room></Frame>); };
// 10 "Rian... buka pintunya. Ini Ibu.": Rian terduduk mendengar, gaun di celah pintu.
const M10: React.FC = () => { const { t } = useT(); return (<Frame z={1.05} ox={600} oy={1300}><Room t={t} gap={1}><Hem t={t} /><SitRian t={t} head={-4 * sm(t, 0.3, 1)} lean={8} /><Rings t={t} c={C.amber} /></Room></Frame>); };
// 11 Rian terdiam, ibu di luar kota: gelembung ingatan ibu naik bus ke kota.
const M11: React.FC = () => { const { t } = useT(); return (<Frame z={1.03} ox={500} oy={1300}><Room t={t} gap={1}><SitRian t={t} lean={4} />
  <g transform="translate(720 860)"><clipPath id="mem"><circle r={250} /></clipPath><circle r={262} fill="#cfd8d6" opacity={0.25} /><g clipPath="url(#mem)"><g transform="translate(-540 -700)"><rect width={W} height={H} fill="#1b2a31" /><Sky mx={800} my={800} bot="#3e5058" /><rect y={1040} width={W} height={400} fill="#0b1115" /><BusExt x={mix(80, 320, sm(t, 0.5, 3.5))} y={1110} s={0.5} t={t} wheel={t * 200} headlight={false} /><g opacity={1 - sm(t, 2.2, 3.6)}><Woman x={mix(160, 420, sm(t, 0.2, 2.8))} y={1180} s={0.34} t={t} /></g></g></g></g></Room></Frame>); };
// 12 mendekati pintu: Rian berjalan pelan menuju pintu.
const M12: React.FC = () => { const { t } = useT(); const p = clamp(t / 3.1, 0, 1); return (<Frame z={1.05 + t * 0.02} ox={700} oy={1200}><Room t={t} gap={1}><Hem t={t} /><Bed x={-60} y={1510} t={t} /><Walker x={mix(340, 560, p)} y={FLOOR} s={1.4} t={t / 1.3} cap={false} lantern={false} lean={8} /></Room></Frame>); };
// 13 tangan terulur ke gagang, ponsel berdering di meja.
const M13: React.FC = () => { const { t } = useT(); const reach = sm(t, 0.4, 3.4), vib = Math.sin(t * 50) * (t % 1 < 0.5 ? 4 : 0); return (<Frame><rect width={W} height={H} fill="#07090b" /><WoodWall h={H} tone={0.8} />
  <rect x={560} y={420} width={420} height={1100} fill="#33241a" />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={560 + i * 60} y={420} width={4} height={1100} fill="#000" opacity={0.4} />)}
  <rect x={820} y={1000} width={36} height={160} rx={12} fill="#0f0a07" /><circle cx={838} cy={1180} r={22} fill="#0f0a07" />
  <path d={`M-40 1100 Q300 ${1040 + 20 * Math.sin(t)} ${mix(300, 780, reach)} 1090 L${mix(300, 780, reach)} 1150 Q300 1180 -40 1220 Z`} fill={C.ink} /><ellipse cx={mix(320, 800, reach)} cy={1112} rx={46} ry={30} fill={C.ink} />
  <rect x={60} y={1500} width={420} height={40} fill="#1a110b" /><g transform={`translate(${vib} 0)`}><Phone x={270} y={1380} s={0.8} t={t} /></g></Frame>); };
// 14 ibunya menelepon: ponsel dalam genggaman, layar "Ibu".
const M14: React.FC = () => { const { t } = useT(); return (<Frame><rect width={W} height={H} fill="#06090b" /><Phone x={540} y={820} s={2.4} t={t} /><path d="M120 1500 Q320 1100 460 1060 L640 1060 Q760 1100 960 1500 Z" fill={C.ink} /></Frame>); };
// 15 suara panik: ponsel di telinga, wajah menegang.
const M15: React.FC = () => { const { t } = useT(); return (<Frame z={1.15} ox={520} oy={1100}><Room t={t} gap={1}><Bed x={-60} y={1510} t={t} /><BoySit x={470} y={1425} s={1.05} t={t} phone head={-2 * Math.sin(t * 6)} lean={6} /></Room></Frame>); };
// 16 "Nak! Jangan buka pintu!": Rian mundur, gelombang suara dari ponsel.
const M16: React.FC = () => { const { t } = useT(); return (<Frame z={1.15} ox={520} oy={1100}><Room t={t} gap={1}><Hem t={t} /><Bed x={-60} y={1510} t={t} /><BoySit x={470 - 20 * sm(t, 0.5, 1.5)} y={1425} s={1.05} t={t} phone head={-6} lean={-8 * sm(t, 0.5, 1.5)} shake={1} /><Rings t={t} x={560} y={1050} c="#9fcaff" /></Room></Frame>); };
// 17 langsung gemetar.
const M17: React.FC = () => { const { t } = useT(); return (<Frame z={1.25} ox={520} oy={1100} dx={Math.sin(t * 60) * 3}><Room t={t} gap={1}><Bed x={-60} y={1510} t={t} /><BoySit x={470} y={1425} s={1.05} t={t} phone arm={Math.sin(t * 50) * 8} shake={2} lean={-6} /></Room></Frame>); };
// 18 Lalu ia bertanya: bicara ke ponsel.
const M18: React.FC = () => { const { t } = useT(); return (<Frame z={1.15} ox={520} oy={1100}><Room t={t} gap={1}><Bed x={-60} y={1510} t={t} /><BoySit x={470} y={1425} s={1.05} t={t} phone head={-3 + 3 * Math.sin(t * 9)} lean={0} /></Room></Frame>); };
// 19 "Bukankah Ibu yang ada di depan rumah?": menatap pintu sambil menelepon.
const M19: React.FC = () => { const { t } = useT(); return (<Frame z={1.08} ox={700} oy={1250}><Room t={t} gap={1}><Hem t={t} /><SitRian t={t} phone head={10} lean={4} /></Room></Frame>); };
// 20 ibunya menjawab sambil menangis: ranjang rumah sakit.
const M20: React.FC = () => { const { t } = useT(); return (<Frame z={1.06 + t * 0.008}><Hospital t={t} cry={1} /></Frame>); };
// 21 "Ibu sedang di rumah sakit": lebih lebar, infus menetes, monitor.
const M21: React.FC = () => { const { t } = useT(); return (<Frame z={1.0 + t * 0.006} ox={400} oy={1000}><Hospital t={t + 3} cry={0.6} /></Frame>); };
// 22 suara dari luar berubah: gaun menggelap dan memanjang di celah.
const M22: React.FC = () => { const { t } = useT(); const d = sm(t, 0.3, 1.6); return (<Frame z={1.03} oy={1100}><Room t={t} gap={1} shake={0.1}><Hem t={t} dark={d} /><Rings t={t} c="#aa2a22" /></Room></Frame>); };
// 23 "Riaaan... Ibu tahu kamu menelepon": ponsel jatuh dari tangan Rian.
const M23: React.FC = () => { const { t } = useT(); const fall = clamp((t - 1.2) / 0.7, 0, 1); return (<Frame z={1.06} ox={600} oy={1300}><Room t={t} gap={1}><Hem t={t} dark={1} /><Bed x={-60} y={1510} t={t} /><BoySit x={470} y={1425} s={1.05} t={t} lean={2} head={10} />
  <g transform={`translate(${mix(560, 600, fall)} ${mix(1290, FLOOR + 40, fall * fall)}) rotate(${fall * 80})`}><rect x={-12} y={-24} width={24} height={48} rx={4} fill="#0b0b0c" /><rect x={-8} y={-20} width={16} height={40} rx={2} fill="#cfe6ff" opacity={0.85} /></g></Room></Frame>); };
// 24 Kemudian...: hening, debu melayang.
const M24: React.FC = () => { const { t } = useT(); return (<Frame z={1.04} oy={1100}><Room t={t} gap={0.4}><Mist t={t} y={FLOOR - 30} op={0.2} />{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={720 + (i * 53) % 300} cy={800 + ((t * 20 + i * 70) % 700)} r={2} fill={C.cream} opacity={0.4} />)}</Room></Frame>); };
// 25 BRAAAK!: pintu menghantam ke dalam, kilat putih.
const M25: React.FC = () => { const { t } = useT(); const k = clamp(t / 0.15, 0, 1); return (<Frame dy={Math.sin(t * 80) * 14 * Math.exp(-t * 4)}><Room t={t} bar={1} gap={0}><g transform={`translate(${690} ${FLOOR - 860}) `}><path d={`M0 0 L${330 + 80 * k} ${-40 * k} L${330 + 80 * k} ${900 + 40 * k} L0 860 Z`} fill="#1d130d" stroke="#000" strokeWidth={6} /><rect x={-30} y={860 * 0.42} width={420} height={44} fill="#2a1a10" transform={`rotate(${k * 6} 200 400)`} /></g>
  {Array.from({ length: 18 }, (_, i) => <rect key={i} x={760 + (i * 41) % 400} y={900 + (i * 97) % 500 + t * 300} width={10} height={4 + (i % 5) * 6} fill="#3a2a1d" transform={`rotate(${i * 30 + t * 200} 800 1100)`} />)}</Room><rect width={W} height={H} fill="#fff" opacity={Math.max(0, 0.9 - t * 4)} /></Frame>); };
// 26 pintu bergetar keras.
const M26: React.FC = () => { const { t } = useT(); const k = Math.exp(-t * 1.2); return (<Frame dy={Math.sin(t * 65) * 6 * k} z={1.04}><Room t={t} shake={k * 1.2} bar={1} gap={1}>{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={720 + (i * 61) % 300} cy={700 + ((t * 120 + i * 90) % 800)} r={2.5} fill="#bda884" opacity={0.5} />)}</Room></Frame>); };
// 27 Rian berlari ke kamar dan bersembunyi di bawah selimut.
const M27: React.FC = () => { const { t } = useT(); const run = clamp(t / 1.7, 0, 1), under = sm(t, 2.0, 3.0); return (<Frame z={1.03}><Room t={t} gap={1}><Bed x={-60} y={1510} t={t} />
  {t < 2.2 && <Walker x={mix(760, 330, run)} y={FLOOR} s={1.4} t={t / 0.55} cap={false} lantern={false} flip lean={16} />}
  <path d={`M60 1430 Q240 ${1330 - under * 40} 560 1420 L580 1440 L60 1440 Z`} fill="#5a3a2c" opacity={under} /></Room></Frame>); };
// 28 sunyi: gundukan selimut, napas pelan, jam berdetik.
const M28: React.FC = () => { const { t } = useT(); const br = Math.sin(t * 2.4) * 5; return (<Frame z={1.06 + t * 0.006} ox={400} oy={1300}><Room t={t} clockM={0}><Bed x={-60} y={1510} t={t} /><path d={`M70 1430 Q220 ${1310 + br} 540 1420 L560 1440 L70 1440 Z`} fill="#5a3a2c" /><path d={`M70 1430 Q220 ${1310 + br} 540 1420`} stroke="#8a6048" strokeWidth={4} fill="none" opacity={0.6} /><Mist t={t} y={FLOOR - 10} op={0.15} /></Room></Frame>); };
// 29 mengira makhluk sudah pergi: mengintip dari selimut.
const M29: React.FC = () => { const { t } = useT(); const pk = sm(t, 0.5, 1.4); return (<Frame z={1.3} ox={300} oy={1400}><Room t={t}><Bed x={-60} y={1510} t={t} />
  <path d="M70 1430 Q150 1320 260 1330 Q420 1320 540 1420 L560 1440 L70 1440 Z" fill="#5a3a2c" /><path d={`M150 1370 Q200 ${1360 - pk * 20} 250 1372`} stroke="#050505" strokeWidth={14} fill="none" strokeLinecap="round" />
  <ellipse cx={176} cy={1372 - pk * 8} rx={7} ry={4 + pk * 3} fill="#ebe7da" /><ellipse cx={218} cy={1372 - pk * 8} rx={7} ry={4 + pk * 3} fill="#ebe7da" /></Room></Frame>); };
// 30 bisikan di samping telinga: sosok perempuan menunduk di sisi ranjang.
const M30: React.FC = () => { const { t } = useT(); const b = sm(t, 0.4, 4.5); return (<Frame z={1.1} ox={400} oy={1300}><Room t={t}><Bed x={-60} y={1510} t={t} /><path d="M70 1430 Q150 1320 260 1330 Q420 1320 540 1420 L560 1440 L70 1440 Z" fill="#5a3a2c" />
  <g transform={`translate(${mix(960, 690, b)} ${FLOOR}) rotate(${mix(0, -9, b)})`}><Woman x={0} y={0} s={1.7} t={t} bow={b} /></g><Rings t={t} x={200} y={1350} c="#aa2a22" /></Room></Frame>); };
// 31 "kenapa kamu bersembunyi di kamarmu sendiri?": wajah penuh luka di samping bantal.
const M31: React.FC = () => { const { t } = useT(); return (<Frame><rect width={W} height={H} fill="#06080a" /><WoodWall h={H} tone={0.5} />
  <path d="M-40 1500 Q240 1180 560 1260 L600 1700 L-40 1700 Z" fill="#5a3a2c" />
  <g transform={`translate(${mix(860, 720, sm(t, 0, 3))} 1560)`}><Woman x={0} y={0} s={2.3} t={t} face="scar" bow={0.4} /></g><rect width={W} height={H} fill="#000" opacity={0.18} /></Frame>); };
// 32 BERSAMBUNG...: layar gelap.
const M32: React.FC = () => { const { t } = useT(); return (<Frame><rect width={W} height={H} fill="#040506" /><circle cx={540} cy={520} r={52} fill={C.moon} opacity={0.5 * (1 - sm(t, 0.2, 1.1))} /></Frame>); };

export const SC2 = [M9, M10, M11, M12, M13, M14, M15, M16, M17, M18, M19, M20, M21, M22, M23, M24, M25, M26, M27, M28, M29, M30, M31, M32];
