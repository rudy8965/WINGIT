import React from 'react';
import { R } from './art';

// RUMAH ADAT / RUMAH ZAMAN DAHULU INDONESIA (siluet). Titik (x,y) = tengah-bawah rumah.
const K = '#120a06', D = '#2a1a0c';
type A = { x: number; y: number; s?: number; col?: string; lit?: boolean; rusak?: number; seed?: number };
const G: React.FC<A & { children: React.ReactNode }> = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
const Rc = (x: number, y: number, w: number, h: number, c: string, o = 1) => <rect x={x} y={y} width={w} height={h} fill={c} opacity={o} />;
const Jd = (x: number, y: number, w: number, h: number, lit: boolean | undefined, col: string) => (<g><rect x={x} y={y} width={w} height={h} fill={lit ? '#ffcf7a' : D} opacity={lit ? 0.9 : 0.55} /><rect x={x + w / 2 - 2} y={y} width={4} height={h} fill={col} /></g>);
const Tangga: React.FC<{ x: number; y0: number; y1: number; w?: number; col: string }> = ({ x, y0, y1, w = 70, col }) => (<g><path d={`M ${x} ${y0} L ${x + w} ${y1}`} stroke={col} strokeWidth={9} />{Array.from({ length: 5 }, (_, i) => <line key={i} x1={x + (w / 6) * (i + 1) - 14} y1={y0 + ((y1 - y0) / 6) * (i + 1)} x2={x + (w / 6) * (i + 1) + 14} y2={y0 + ((y1 - y0) / 6) * (i + 1)} stroke={col} strokeWidth={5} />)}</g>);
const Pil = (xs: number[], y0: number, y1: number, col: string, w = 14) => xs.map((a) => <rect key={a} x={a - w / 2} y={y0} width={w} height={y1 - y0} fill={col} />);
const Papan = (x: number, y: number, w: number, h: number, step: number, col = D) => Array.from({ length: Math.floor(w / step) }, (_, i) => <rect key={i} x={x + i * step} y={y} width={2.5} height={h} fill={col} opacity={0.7} />);

// 1. Joglo (Jawa Tengah): atap bertingkat bertumpuk (brunjung) + soko guru
export const RumahJogloAsli: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  <path d="M -330 -190 L -220 -280 L 220 -280 L 330 -190 Z" fill={col} /><path d="M -250 -270 L -150 -370 L 150 -370 L 250 -270 Z" fill={col} /><path d="M -150 -362 L -70 -450 L 70 -450 L 150 -362 Z" fill={col} /><rect x={-14} y={-478} width={28} height={36} fill={col} /><path d="M -34 -478 L 0 -520 L 34 -478 Z" fill={col} />
  <rect x={-240} y={-190} width={480} height={190} fill={col} />{Pil([-240, -80, 80, 240], -190, 0, col, 18)}{Jd(-190, -150, 70, 120, lit, col)}{Jd(120, -150, 70, 120, lit, col)}<rect x={-30} y={-130} width={60} height={130} fill={D} opacity={0.7} /></G>);
// 2. Limasan: atap 4 sisi (perisai)
export const RumahLimasan: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  <path d="M -320 -190 L -170 -330 L 170 -330 L 320 -190 Z" fill={col} /><rect x={-220} y={-190} width={440} height={190} fill={col} />{Papan(-220, -190, 440, 190, 26)}{Pil([-220, -110, 0, 110, 220], -190, 0, col, 16)}{Jd(-170, -140, 60, 100, lit, col)}{Jd(110, -140, 60, 100, lit, col)}<rect x={-26} y={-120} width={52} height={120} fill={D} opacity={0.7} />
  <path d="M -330 -184 L 330 -184" stroke={col} strokeWidth={10} /></G>);
// 3. Rumah Kampung (Jawa): atap pelana sederhana
export const RumahKampungJawa: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  <path d="M -280 -170 L 0 -330 L 280 -170 Z" fill={col} /><rect x={-210} y={-170} width={420} height={170} fill={col} />{Papan(-210, -170, 420, 170, 24)}{Jd(-160, -130, 70, 90, lit, col)}{Jd(90, -130, 70, 90, lit, col)}<rect x={-26} y={-110} width={52} height={110} fill={D} opacity={0.7} /><rect x={-290} y={-176} width={580} height={12} fill={col} /></G>);
// 4. Rumah Sunda: panggung, atap julang ngapak (sayap terbuka)
export const RumahSunda: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {Pil([-180, -90, 0, 90, 180], -130, 0, col, 16)}{Rc(-220, -150, 440, 20, col)}{Rc(-200, -300, 400, 150, col)}{Papan(-200, -300, 400, 150, 22)}{Jd(-150, -270, 80, 90, lit, col)}{Jd(70, -270, 80, 90, lit, col)}
  <path d="M -290 -280 L -80 -400 L 0 -380 L 80 -400 L 290 -280 L 200 -300 L 0 -340 L -200 -300 Z" fill={col} /><Tangga x={-220} y0={-150} y1={0} col={col} /></G>);
// 5. Rumah Baduy: panggung bambu, atap rumbia/ijuk, tanpa paku
export const RumahBaduy: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {Pil([-140, -50, 50, 140], -110, 0, col, 14)}{Rc(-170, -130, 340, 18, col)}{Rc(-140, -270, 280, 140, col)}{Papan(-140, -270, 280, 140, 14)}{Jd(-30, -240, 60, 80, lit, col)}
  <path d="M -230 -250 C -150 -400 150 -400 230 -250 Z" fill={col} />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={-200 + i * 36} y1={-260} x2={-170 + i * 30} y2={-340 - Math.sin(i / 12 * Math.PI) * 20} stroke={D} strokeWidth={3} opacity={0.6} />)}<Tangga x={150} y0={-130} y1={0} col={col} /></G>);
// 6. Taneyan Lanjhang (Madura): deretan rumah berhadapan mengelilingi halaman panjang, langgar di ujung
export const TaneyanLanjhang: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {[-300, -150, 0, 150].map((a, i) => <g key={i}><rect x={a - 55} y={-120} width={110} height={120} fill={col} /><path d={`M ${a - 75} -116 L ${a} -190 L ${a + 75} -116 Z`} fill={col} />{Jd(a - 20, -90, 40, 70, lit && i % 2 === 0, col)}</g>)}
  <rect x={235} y={-150} width={130} height={150} fill={col} /><path d="M 220 -146 L 300 -240 L 380 -146 Z" fill={col} /><rect x={295} y={-290} width={10} height={60} fill={col} /><rect x={-380} y={-14} width={760} height={14} fill={col} opacity={0.6} /></G>);
// 7. Rumah Limas (Sumsel): lantai bertingkat (kijing), atap limas, panggung
export const RumahLimasSumsel: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {Pil([-200, -100, 0, 100, 200], -110, 0, col, 16)}{Rc(-240, -130, 480, 20, col)}{Rc(-210, -230, 420, 100, col)}{Rc(-170, -320, 340, 90, col)}{Rc(-120, -400, 240, 80, col)}
  <path d="M -180 -400 L -90 -470 L 90 -470 L 180 -400 Z" fill={col} /><path d="M -90 -470 L 0 -520 L 90 -470 Z" fill={col} />{Jd(-150, -210, 50, 70, lit, col)}{Jd(100, -210, 50, 70, lit, col)}{Jd(-30, -300, 60, 60, lit, col)}<Tangga x={-250} y0={-130} y1={0} col={col} /></G>);
// 8. Rumah Rakit (Palembang): rumah terapung di atas rakit di sungai
export const RumahRakit: React.FC<A & { t?: number }> = ({ x, y, s = 1, col = K, lit, t = 0 }) => (<G x={x} y={y + Math.sin(t * 1.2) * 4} s={s}>
  <path d="M -240 0 L 240 0 L 220 24 L -220 24 Z" fill={col} />{Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-200 + i * 80} cy={26} rx={36} ry={10} fill={col} />)}
  {Rc(-190, -150, 380, 150, col)}{Papan(-190, -150, 380, 150, 24)}<path d="M -230 -146 L 0 -270 L 230 -146 Z" fill={col} />{Jd(-140, -120, 60, 80, lit, col)}{Jd(80, -120, 60, 80, lit, col)}<rect x={-26} y={-100} width={52} height={100} fill={D} opacity={0.7} /></G>);
// 9. Kajang Lako (Jambi): panggung, atap pelana dengan ujung melengkung, tangga depan
export const KajangLako: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {Pil([-170, -85, 0, 85, 170], -120, 0, col, 16)}{Rc(-210, -140, 420, 18, col)}{Rc(-180, -280, 360, 140, col)}{Papan(-180, -280, 360, 140, 20)}{Jd(-120, -250, 70, 90, lit, col)}{Jd(50, -250, 70, 90, lit, col)}
  <path d="M -270 -250 C -230 -300 -200 -300 -170 -290 L -90 -380 L 90 -380 L 170 -290 C 200 -300 230 -300 270 -250 L 190 -280 L 0 -350 L -190 -280 Z" fill={col} /><Tangga x={-220} y0={-140} y1={0} col={col} /></G>);
// 10. Rumah Gadang (Minangkabau): atap gonjong tanduk kerbau + lumbung (rangkiang)
export const RumahGadang: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {Pil([-220, -130, -40, 40, 130, 220], -140, 0, col, 18)}{Rc(-260, -160, 520, 22, col)}{Rc(-240, -300, 480, 140, col)}{Papan(-240, -300, 480, 140, 18)}{Jd(-190, -270, 60, 90, lit, col)}{Jd(-80, -270, 60, 90, lit, col)}{Jd(20, -270, 60, 90, lit, col)}{Jd(130, -270, 60, 90, lit, col)}
  <path d="M -280 -290 C -250 -300 -240 -340 -230 -380 C -220 -440 -250 -480 -200 -520 C -190 -470 -160 -430 -150 -400 L -100 -390 C -60 -410 -20 -440 0 -470 C 20 -440 60 -410 100 -390 L 150 -400 C 160 -430 190 -470 200 -520 C 250 -480 220 -440 230 -380 C 240 -340 250 -300 280 -290 L 200 -300 C 100 -370 -100 -370 -200 -300 Z" fill={col} /><Tangga x={-20} y0={-160} y1={0} w={80} col={col} />
  <g transform="translate(340 0)">{Pil([-30, 30], -90, 0, col, 12)}{Rc(-50, -190, 100, 100, col)}<path d="M -64 -190 C -50 -240 -30 -270 -20 -300 L 20 -300 C 30 -270 50 -240 64 -190 Z" fill={col} /></g></G>);
// 11. Rumah Bolon (Batak): panggung, atap menjulang melengkung depan-belakang, kepala kerbau di depan, tangga tengah
export const RumahBolon: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {Pil([-200, -120, -40, 40, 120, 200], -130, 0, col, 18)}{Rc(-250, -150, 500, 22, col)}<path d="M -230 -150 L -250 -290 L 250 -290 L 230 -150 Z" fill={col} />{Papan(-230, -290, 460, 140, 22)}{Jd(-170, -260, 60, 80, lit, col)}{Jd(110, -260, 60, 80, lit, col)}
  <path d="M -300 -280 C -330 -380 -290 -460 -240 -520 L -80 -380 L 80 -380 L 240 -520 C 290 -460 330 -380 300 -280 Z" fill={col} /><path d="M -30 -290 L -30 -150 M 30 -290 L 30 -150" stroke={D} strokeWidth={3} /><Tangga x={-35} y0={-150} y1={0} w={70} col={col} />
  <path d="M -34 -300 C -60 -320 -72 -300 -60 -280 M 34 -300 C 60 -320 72 -300 60 -280" stroke={col} strokeWidth={8} fill="none" /></G>);
// 12. Krong Bade (Aceh): panggung tinggi, atap pelana curam, ornamen pada ujung, tangga
export const KrongBade: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {Pil([-170, -85, 0, 85, 170], -170, 0, col, 18)}{Rc(-210, -190, 420, 20, col)}{Rc(-190, -330, 380, 140, col)}{Papan(-190, -330, 380, 140, 18)}{Jd(-130, -300, 70, 90, lit, col)}{Jd(60, -300, 70, 90, lit, col)}
  <path d="M -250 -320 L 0 -480 L 250 -320 L 190 -330 L 0 -440 L -190 -330 Z" fill={col} /><path d="M -14 -480 L 0 -520 L 14 -480 Z" fill={col} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-150 + i * 50} -190 l 16 -22 l 16 22`} fill="none" stroke={D} strokeWidth={4} />)}<Tangga x={-20} y0={-190} y1={0} w={70} col={col} /></G>);
// 13. Rumah Betang (Kalimantan): rumah panjang di atas tiang tinggi
export const RumahBetang: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {Pil(Array.from({ length: 12 }, (_, i) => -330 + i * 60), -190, 0, col, 16)}{Rc(-380, -210, 760, 22, col)}{Rc(-360, -330, 720, 130, col)}{Array.from({ length: 8 }, (_, i) => Jd(-320 + i * 86, -300, 40, 70, lit && i % 3 !== 1, col))}
  <path d="M -400 -320 L -330 -420 L 330 -420 L 400 -320 Z" fill={col} /><Tangga x={-300} y0={-210} y1={0} w={90} col={col} /><path d="M -380 -330 L 380 -330" stroke={col} strokeWidth={10} /></G>);
// 14. Rumah Lamin (Kaltim Dayak): rumah panjang berukir, atap pelana besar, patung/tiang hampatong
export const RumahLamin: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {Pil(Array.from({ length: 9 }, (_, i) => -280 + i * 70), -150, 0, col, 16)}{Rc(-320, -170, 640, 20, col)}{Rc(-300, -300, 600, 130, col)}{Array.from({ length: 6 }, (_, i) => <g key={i}>{Jd(-260 + i * 98, -270, 40, 70, lit && i % 2 === 0, col)}<path d={`M ${-270 + i * 98} -300 l 30 -26 l 30 26`} fill="none" stroke={D} strokeWidth={5} /></g>)}
  <path d="M -350 -290 L -260 -420 L 260 -420 L 350 -290 Z" fill={col} /><g transform="translate(-380 0)">{Rc(-8, -300, 16, 300, col)}<circle cy={-318} r={24} fill={col} /><path d="M -20 -340 L 0 -380 L 20 -340 Z" fill={col} /></g><Tangga x={0} y0={-170} y1={0} w={80} col={col} /></G>);
// 15. Tongkonan (Toraja): atap pelana melengkung naik seperti perahu, tiang kerbau di depan
export const Tongkonan: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {Pil([-150, -75, 0, 75, 150], -120, 0, col, 18)}{Rc(-190, -140, 380, 18, col)}{Rc(-170, -270, 340, 130, col)}{Papan(-170, -270, 340, 130, 20)}{Jd(-100, -240, 60, 80, lit, col)}{Jd(40, -240, 60, 80, lit, col)}
  <path d="M -330 -400 C -300 -360 -230 -300 -170 -272 L 170 -272 C 230 -300 300 -360 330 -400 C 300 -330 220 -290 140 -330 L -140 -330 C -220 -290 -300 -330 -330 -400 Z" fill={col} /><path d="M -330 -400 L -300 -440 L -270 -396 Z M 330 -400 L 300 -440 L 270 -396 Z" fill={col} />
  <g transform="translate(-30 0)">{Rc(-6, -330, 12, 330, col)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M -6 ${-300 + i * 34} L -26 ${-292 + i * 34} L -6 ${-284 + i * 34} Z`} fill={col} />)}</g></G>);
// 16. Rumah Tambi (Sulawesi Tengah): rumah panggung kecil beratap rumbia curam menyentuh lantai
export const RumahTambi: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {Pil([-90, -30, 30, 90], -110, 0, col, 14)}{Rc(-130, -130, 260, 16, col)}<path d="M -150 -120 L 0 -400 L 150 -120 Z" fill={col} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-130 + i * 32} -124 L ${-6 + i * 1.5} -384`} stroke={D} strokeWidth={2} opacity={0.6} />)}<rect x={-26} y={-230} width={52} height={90} fill={lit ? '#ffcf7a' : D} opacity={lit ? 0.9 : 0.7} /><Tangga x={90} y0={-130} y1={0} w={50} col={col} /></G>);
// 17. Bale (Bali): bale terbuka bertiang, atap tumpang + gerbang (paduraksa)
export const RumahBale: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  <g transform="translate(-100 0)">{Rc(-150, -80, 300, 24, col)}{Pil([-130, -45, 45, 130], -250, -80, col, 16)}<path d="M -190 -250 L -120 -330 L 120 -330 L 190 -250 Z" fill={col} /><path d="M -110 -330 L -60 -390 L 60 -390 L 110 -330 Z" fill={col} /><path d="M -12 -390 L 0 -430 L 12 -390 Z" fill={col} />{lit && <rect x={-110} y={-230} width={220} height={140} fill="#ffcf7a" opacity={0.28} />}</g>
  <g transform="translate(220 0)">{Rc(-90, -200, 60, 200, col)}{Rc(30, -200, 60, 200, col)}{Rc(-100, -280, 200, 90, col)}<path d="M -110 -280 L -50 -380 L 50 -380 L 110 -280 Z" fill={col} /><path d="M -20 -380 L 0 -430 L 20 -380 Z" fill={col} />{Rc(-30, -170, 60, 170, D, 0.6)}</g></G>);
// 18. Dalam Loka (NTB, istana Sumbawa): panggung kayu dua lantai, atap perisai bertingkat, balkon
export const DalamLoka: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {Pil(Array.from({ length: 8 }, (_, i) => -280 + i * 80), -110, 0, col, 18)}{Rc(-320, -130, 640, 20, col)}{Rc(-300, -250, 600, 120, col)}{Rc(-240, -360, 480, 110, col)}
  <path d="M -340 -250 L -270 -300 L 270 -300 L 340 -250 Z" fill={col} /><path d="M -270 -360 L -180 -450 L 180 -450 L 270 -360 Z" fill={col} /><path d="M -180 -450 L -100 -510 L 100 -510 L 180 -450 Z" fill={col} />{Array.from({ length: 7 }, (_, i) => Jd(-270 + i * 82, -225, 46, 75, lit && i % 2 === 0, col))}{Array.from({ length: 5 }, (_, i) => Jd(-210 + i * 90, -340, 46, 70, lit && i % 2 === 1, col))}{Rc(-300, -138, 600, 10, col)}<Tangga x={-20} y0={-130} y1={0} w={80} col={col} /></G>);
// 19. Musalaki (NTT, rumah adat Ende-Lio): atap rumbia tinggi dengan puncak panjang dan pagar tanduk di lumbung
export const RumahMusalaki: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  {Pil([-130, -45, 45, 130], -100, 0, col, 16)}{Rc(-170, -120, 340, 18, col)}{Rc(-140, -220, 280, 100, col)}{Jd(-30, -200, 60, 70, lit, col)}
  <path d="M -230 -210 L -60 -470 L 60 -470 L 230 -210 Z" fill={col} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-200 + i * 50} -212 L ${-52 + i * 13} -462`} stroke={D} strokeWidth={2} opacity={0.6} />)}<path d="M -60 -470 L -80 -540 M 60 -470 L 80 -540" stroke={col} strokeWidth={12} /><rect x={-70} y={-480} width={140} height={14} fill={col} /><Tangga x={130} y0={-120} y1={0} w={60} col={col} /></G>);
// 20. Honai (Papua): gubuk bulat beratap kubah jerami
export const RumahHonai: React.FC<A> = ({ x, y, s = 1, col = K, lit }) => (<G x={x} y={y} s={s}>
  <rect x={-110} y={-150} width={220} height={150} fill={col} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-106 + i * 18} y={-148} width={3} height={148} fill={D} opacity={0.7} />)}<path d="M -150 -140 C -140 -300 -60 -360 0 -380 C 60 -360 140 -300 150 -140 C 90 -110 -90 -110 -150 -140 Z" fill={col} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-130 + i * 40} -150 Q ${-90 + i * 30} -250 0 -370`} stroke={D} strokeWidth={2} opacity={0.5} fill="none" />)}<path d="M -30 0 L -30 -90 C -30 -120 30 -120 30 -90 L 30 0 Z" fill={lit ? '#ffcf7a' : D} opacity={lit ? 0.85 : 0.8} /></G>);

// ===== RUMAH HOROR: terbengkalai, lapuk, berlubang, berakar =====
export const Lapuk: React.FC<{ seed?: number; w?: number; h?: number; n?: number; children: React.ReactNode; col?: string }> = ({ seed = 3, w = 600, h = 520, n = 7, children, col = K }) => {
  const id = `lp${seed}`;
  return (<g><defs><mask id={id} maskUnits="userSpaceOnUse" x={-w} y={-h - 200} width={w * 2} height={h + 260}><rect x={-w} y={-h - 200} width={w * 2} height={h + 260} fill="#fff" />{Array.from({ length: n }, (_, i) => { const px = -w / 2 + R(seed, i) * w, py = -h * 0.45 - R(seed, i + 2) * h * 0.55, rw = 16 + R(seed, i + 4) * 46; return <polygon key={i} points={`${px},${py} ${px + rw},${py - rw * 0.4} ${px + rw * 1.2},${py + rw * 0.7} ${px + rw * 0.2},${py + rw}`} fill="#000" />; })}</mask></defs>
    <g mask={`url(#${id})`}>{children}</g>
    {Array.from({ length: 5 }, (_, i) => { const px = -w / 2 + R(seed, i + 9) * w; return <path key={i} d={`M ${px} ${-h * 0.5} C ${px + 12} ${-h * 0.3} ${px - 14} ${-h * 0.15} ${px + 4} ${-20 - R(seed, i) * 80}`} stroke={col} strokeWidth={5} fill="none" strokeLinecap="round" />; })}</g>);
};
const Semak: React.FC<{ w: number; seed: number; col: string }> = ({ w, seed, col }) => (<g>{Array.from({ length: 24 }, (_, i) => { const px = -w / 2 + (i / 24) * w; return <path key={i} d={`M ${px} 0 Q ${px + (R(seed, i) - 0.5) * 50} ${-50 - R(seed, i + 1) * 80} ${px + (R(seed, i + 2) - 0.5) * 70} ${-90 - R(seed, i + 3) * 80} Q ${px + 12} -40 ${px + 18} 0 Z`} fill={col} />; })}</g>);
const Retak: React.FC<{ x: number; y: number; col?: string }> = ({ x, y, col = '#000' }) => <path d={`M ${x} ${y} l 14 30 l -18 24 l 16 36 l -10 30`} stroke={col} strokeWidth={4} fill="none" opacity={0.6} />;
const Tilt: React.FC<{ a: number; children: React.ReactNode }> = ({ a, children }) => <g transform={`rotate(${a} 0 0)`}>{children}</g>;

export const HororJogloTerbengkalai: React.FC<A> = ({ x, y, s = 1, col = K, seed = 3, rusak = 1 }) => (<G x={x} y={y} s={s}><Lapuk seed={seed} w={640} h={520} n={Math.round(8 * rusak)} col={col}><Tilt a={rusak * 1.6}><RumahJogloAsli x={0} y={0} col={col} /></Tilt></Lapuk><Semak w={620} seed={seed} col={col} /><Retak x={-180} y={-150} /><Retak x={140} y={-120} /></G>);
export const HororKampungSederhana: React.FC<A> = ({ x, y, s = 1, col = K, seed = 5, rusak = 1 }) => (<G x={x} y={y} s={s}><Lapuk seed={seed} w={520} h={330} n={Math.round(6 * rusak)} col={col}><RumahKampungJawa x={0} y={0} col={col} /></Lapuk><Semak w={520} seed={seed} col={col} /><rect x={-26} y={-110} width={52} height={110} fill="#000" opacity={0.8} /></G>);
export const HororLimasanTua: React.FC<A> = ({ x, y, s = 1, col = K, seed = 7, rusak = 1 }) => (<G x={x} y={y} s={s}><Lapuk seed={seed} w={640} h={330} n={Math.round(7 * rusak)} col={col}><Tilt a={-rusak * 1.2}><RumahLimasan x={0} y={0} col={col} /></Tilt></Lapuk><Semak w={600} seed={seed} col={col} /><Retak x={-160} y={-140} /></G>);
export const HororPanggungKayu: React.FC<A> = ({ x, y, s = 1, col = K, seed = 9, rusak = 1 }) => (<G x={x} y={y} s={s}><Lapuk seed={seed} w={500} h={400} n={Math.round(6 * rusak)} col={col}><Tilt a={rusak * 2.4}><RumahSunda x={0} y={0} col={col} /></Tilt></Lapuk><Semak w={480} seed={seed} col={col} /><path d="M -220 -150 L -300 0" stroke={col} strokeWidth={9} strokeDasharray="30 14" /></G>);
export const HororBambuTerpencil: React.FC<A> = ({ x, y, s = 1, col = K, seed = 11, rusak = 1 }) => (<G x={x} y={y} s={s}><Lapuk seed={seed} w={420} h={400} n={Math.round(5 * rusak)} col={col}><Tilt a={rusak * 1.8}><RumahBaduy x={0} y={0} col={col} /></Tilt></Lapuk><Semak w={420} seed={seed} col={col} />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-260 + i * 14} 0 Q ${-250 + i * 14} -300 ${-230 + i * 22} -620`} stroke={col} strokeWidth={10} fill="none" />)}</G>);
