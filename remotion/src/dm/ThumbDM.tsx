import React from 'react';
import { staticFile } from 'remotion';
import { Tokoh } from '../kelir/tokoh';
import { Mtn, LampuJalan, DRumah, Warga } from './parts';
import { R } from './dart';
/** Thumbnail Desa Sebelum Magrib: wajah pucat di kaca truk, desa menyala di belakang, warung dan nenek. 1920x1080 */
export const ThumbDM: React.FC = () => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ background: '#03040a' }}>
    <style>{`@font-face{font-family:'TF';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
    <defs>
      <linearGradient id="tS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#03050c" /><stop offset="0.55" stopColor="#101b38" /><stop offset="1" stopColor="#1f2e52" /></linearGradient>
      <radialGradient id="dglow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff0b8" stopOpacity="0.95" /><stop offset="0.3" stopColor="#ffc060" stopOpacity="0.5" /><stop offset="1" stopColor="#ffc060" stopOpacity="0" /></radialGradient>
      <radialGradient id="tvin" cx="0.5" cy="0.5" r="0.75"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.85" /></radialGradient>
      <filter id="db2"><feGaussianBlur stdDeviation="2.5" /></filter><filter id="db40"><feGaussianBlur stdDeviation="40" /></filter>
      <filter id="trim" x="-20%" y="-10%" width="140%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.4" result="d" /><feGaussianBlur in="d" stdDeviation="1.5" result="g" /><feFlood floodColor="#fff" floodOpacity="0.9" /><feComposite in2="g" operator="in" result="r" /><feMerge><feMergeNode in="r" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    </defs>
    <rect width={1920} height={1080} fill="url(#tS)" />
    {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={R(i, 1) * 1920} cy={R(i, 2) * 480} r={1 + R(i, 3) * 1.6} fill="#dde6ff" opacity={0.25 + 0.5 * R(i, 4)} />)}
    <circle cx={1480} cy={150} r={64} fill="#b8c6e4" opacity={0.65} />
    <Mtn seed={2} y={640} amp={240} col="#0a1224" step={160} /><Mtn seed={7} y={720} amp={160} col="#070d1a" step={130} />
    {[120, 380, 640, 900, 1160, 1420, 1680, 1880].map((x, i) => <DRumah key={i} x={x} y={820 + 12 * (i % 2)} s={0.7 + 0.06 * (i % 3)} col="#05070e" lit={1} t={0} seed={i} />)}
    <rect y={820} width={1920} height={260} fill="#070b14" />
    {[180, 600].map((x, i) => <Warga key={i} x={x} y={960} s={0.9} duduk pucat />)}
    <LampuJalan x={1700} y={990} s={1.15} t={0} on />
    {/* jendela truk dengan wajah pucat tersenyum, bidikan dari luar */}
    <g transform="translate(1120 80)">
      <rect x={0} y={0} width={640} height={560} rx={46} fill="#05070c" /><rect x={36} y={40} width={568} height={440} rx={30} fill="#0c1426" /><rect x={36} y={40} width={568} height={440} rx={30} fill="#cfdcf4" opacity={0.08} />
      <g transform="translate(320 520)"><path d="M -200 0 Q -200 -230 -100 -270 L 100 -270 Q 200 -230 200 0 Z" fill="#050810" /><path d="M -110 -300 Q -120 -440 0 -450 Q 120 -440 110 -300 Q 140 -110 96 0 L 46 0 Q 56 -180 0 -240 Q -56 -180 -46 0 L -96 0 Q -140 -110 -110 -300 Z" fill="#010103" /><ellipse cx={0} cy={-344} rx={78} ry={98} fill="#d4d8e2" opacity={0.95} /><ellipse cx={-28} cy={-364} rx={9} ry={12} fill="#020203" /><ellipse cx={28} cy={-364} rx={9} ry={12} fill="#020203" /><path d="M -44 -306 Q 0 -258 44 -306 L 38 -298 Q 0 -246 -38 -298 Z" fill="#f4f4f8" /><path d="M -44 -306 Q 0 -258 44 -306" stroke="#020203" strokeWidth={5} fill="none" /></g>
      {Array.from({ length: 18 }, (_, i) => <ellipse key={i} cx={50 + R(i, 1) * 540} cy={60 + R(i, 2) * 400} rx={3} ry={8} fill="#cfdcf4" opacity={0.3} />)}
    </g>
    {/* warung dan nenek menunggu */}
    <g transform="translate(560 900)"><g fill="#04050a"><rect x={-260} y={-300} width={14} height={300} /><rect x={246} y={-300} width={14} height={300} /><path d="M -310 -290 L 0 -390 L 310 -290 L 276 -266 L 0 -346 L -276 -266 Z" /><rect x={-260} y={-110} width={520} height={110} /></g>
      <circle cx={0} cy={-230} r={230} fill="url(#dglow)" opacity={0.9} /><ellipse cx={0} cy={-232} rx={14} ry={18} fill="#fff4cc" /><text x={0} y={-278} textAnchor="middle" fontFamily="TF" fontSize={24} fill="#e0b060" opacity={0.8}>WARUNG KOPI</text></g>
    <g transform="translate(720 1040)" filter="url(#trim)"><Tokoh x={0} y={0} s={0.8} dir={-1} w umur={70} tall={0.9} lean={8} /></g>
    <rect width={1920} height={1080} fill="url(#tvin)" />
    <text x={90} y={210} fontFamily="TF" fontSize={118} fill="#f0e4c8" stroke="#000" strokeWidth={12} paintOrder="stroke">DESA SEBELUM</text>
    <text x={90} y={330} fontFamily="TF" fontSize={150} fill="#e0a860" stroke="#000" strokeWidth={14} paintOrder="stroke">MAGRIB</text>
    <text x={90} y={450} fontFamily="TF" fontSize={64} fill="#9bb4e8" stroke="#000" strokeWidth={8} paintOrder="stroke">JANGAN PERNAH BERHENTI</text>
  </svg>
);
