import React from 'react';
import { staticFile } from 'remotion';
import { Defs, Panggung, Bambu, R } from './base';
import { CastLayer } from './cast';
/** Thumbnail Desa yang Hilang Setelah Magrib (konsep poster: kabut jingga pekat, sosok raksasa bermata menyala, judul serif besar). 1920x1080 */
export const ThumbDM2: React.FC = () => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ background: '#080503' }}>
    <style>{`@font-face{font-family:'Lora';src:url(${staticFile('fonts/Lora-Variable.ttf')});font-weight:400 700;}`}</style>
    <Defs />
    <defs>
      <radialGradient id="hz" cx="66%" cy="46%" r="70%"><stop offset="0" stopColor="#d9792a" /><stop offset="0.35" stopColor="#8f4418" /><stop offset="0.7" stopColor="#3a1b0b" /><stop offset="1" stopColor="#0a0604" /></radialGradient>
      <linearGradient id="kb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9792e" stopOpacity="0" /><stop offset="1" stopColor="#6b3414" stopOpacity="0.9" /></linearGradient>
      <radialGradient id="mt" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffd9a0" /><stop offset="0.3" stopColor="#ff7a2a" stopOpacity="0.9" /><stop offset="1" stopColor="#ff5a10" stopOpacity="0" /></radialGradient>
      <filter id="rimO" x="-10%" y="-5%" width="120%" height="110%"><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 1  0 0 0 0 0.62  0 0 0 0 0.25  0 0 0 1 0" result="w" /><feOffset in="w" dx="-7" dy="0" result="o" /><feComposite in="w" in2="o" operator="out" result="e" /><feGaussianBlur in="e" stdDeviation="2.2" /></filter>
      <filter id="rimO2" x="-10%" y="-5%" width="120%" height="110%"><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 1  0 0 0 0 0.55  0 0 0 0 0.2  0 0 0 1 0" result="w" /><feOffset in="w" dx="-16" dy="0" result="o" /><feComposite in="w" in2="o" operator="out" result="e" /><feGaussianBlur in="e" stdDeviation="9" /></filter>
      <filter id="grn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" result="n" /><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  1.4 0 0 0 -0.35" /></filter>
      <filter id="grn2" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="4" seed="3" result="n" /><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.05  0 0 0 0 0.02  0 0 0 0 0  0 0 0 1.6 -0.55" /></filter>
      <linearGradient id="shaft" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb860" stopOpacity="0.5" /><stop offset="1" stopColor="#ffb860" stopOpacity="0" /></linearGradient>
      <radialGradient id="bk" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffe2a8" stopOpacity="0.95" /><stop offset="0.25" stopColor="#ff9a40" stopOpacity="0.55" /><stop offset="1" stopColor="#ff7a20" stopOpacity="0" /></radialGradient>
      <filter id="b14"><feGaussianBlur stdDeviation="14" /></filter><filter id="b6"><feGaussianBlur stdDeviation="6" /></filter><filter id="b30"><feGaussianBlur stdDeviation="30" /></filter>
    </defs>
    <rect width={1920} height={1080} fill="url(#hz)" />
    <ellipse cx={1500} cy={380} rx={520} ry={440} fill="url(#bk)" opacity={0.8} />
    <g opacity={0.55} filter="url(#b14)">{[0, 1, 2, 3].map((i) => <polygon key={i} points={`${1540 + i * 36} -40 ${1700 + i * 90} -40 ${1180 - i * 120} 1100 ${960 - i * 130} 1100`} fill="url(#shaft)" opacity={0.35 + 0.15 * (i % 2)} />)}</g>
    <image href={staticFile('kkabut.png')} x={-100} y={560} width={2160} height={520} opacity={0.38} style={{ mixBlendMode: 'screen' }} />
    {/* rumah panggung buram di belakang judul */}
    <g filter="url(#b14)" opacity={0.85}><Panggung x={420} y={900} s={1.9} col="#1c0e07" lit={0.5} seed={3} lbr={300} /></g>
    <g filter="url(#b6)" opacity={0.9}><Panggung x={1560} y={880} s={1.0} col="#140a05" lit={0.7} seed={5} /></g>
    {/* rumpun bambu di kanan */}
    <g opacity={0.95}><Bambu x={1740} y={1020} s={3.2} col="#0b0603" seed={4} /><Bambu x={1860} y={1040} s={3.6} col="#080402" seed={9} /><Bambu x={1650} y={1030} s={2.6} col="#0e0704" seed={2} /></g>
    {/* kabut lantai */}
    <rect y={640} width={1920} height={440} fill="url(#kb)" filter="url(#b30)" />
    <ellipse cx={1250} cy={1010} rx={760} ry={110} fill="#8a4a1e" opacity={0.35} filter="url(#b30)" />
    {/* sosok raksasa: nenek warung, wajah gelap, mata menyala */}
    <g opacity={0.45} filter="url(#b30)"><ellipse cx={1390} cy={560} rx={280} ry={560} fill="#ff9a40" /></g>
    <g filter="url(#rimO2)" opacity={0.9}><CastLayer cast={[{ who: 'nenek', x: 1390, y: 1250, s: 1.3, dir: -1 }]} t={0} p={0} /></g>
    <CastLayer cast={[{ who: 'nenek', x: 1390, y: 1250, s: 1.3, dir: -1 }]} t={0} p={0} />
    <g filter="url(#rimO)"><CastLayer cast={[{ who: 'nenek', x: 1390, y: 1250, s: 1.3, dir: -1 }]} t={0} p={0} /></g>
    <ellipse cx={1303} cy={176} rx={64} ry={88} fill="#060302" />
    <g filter="url(#b14)" opacity={0.9}><circle cx={1306} cy={172} r={90} fill="url(#bk)" /></g>
    <g filter="url(#b6)"><circle cx={1280} cy={172} r={26} fill="url(#mt)" /><circle cx={1332} cy={172} r={26} fill="url(#mt)" /></g>
    <ellipse cx={1280} cy={172} rx={8} ry={6} fill="#fff1c8" /><ellipse cx={1332} cy={172} rx={8} ry={6} fill="#fff1c8" />
    <rect width={1920} height={1080} fill="url(#vvig)" />
    <rect width={1920} height={1080} filter="url(#grn2)" opacity={0.55} />
    <image href={staticFile('kbintik.png')} x={0} y={-100} width={1920} height={2294} opacity={0.25} style={{ mixBlendMode: 'screen' }} />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={900 + R(i, 1) * 960} cy={80 + R(i, 2) * 900} r={0.6 + R(i, 3) * 1.4} fill="#ffcf8a" opacity={0.12 + 0.28 * R(i, 4)} filter="url(#b6)" />)}
    <rect width={1920} height={1080} fill="url(#vgr)" opacity={0.9} />
    <rect width={1920} height={1080} filter="url(#grn)" opacity={0.28} style={{ mixBlendMode: 'overlay' }} />
    {/* teks */}
    <g fontFamily="Lora">
      <text x={90} y={340} fontSize={32} fontWeight={600} letterSpacing={7} fill="#d29a64">KISAH HOROR · DESA TANPA PETA</text>
      <text x={96} y={508} fontSize={150} fontWeight={700} fill="#000" opacity={0.9}>Desa yang Hilang</text>
      <text x={90} y={502} fontSize={150} fontWeight={700} fill="#f3e8d0">Desa yang Hilang</text>
      <text x={96} y={676} fontSize={150} fontWeight={700} fill="#000" opacity={0.9}>Setelah Magrib</text>
      <text x={90} y={670} fontSize={150} fontWeight={700} fill="#f3e8d0">Setelah Magrib</text>
      <rect x={90} y={730} width={200} height={9} fill="#c8702e" />
      <text x={90} y={812} fontSize={52} fontWeight={500} fill="#efe0c4">Jangan pernah berhenti di sana.</text>
    </g>
  </svg>
);
