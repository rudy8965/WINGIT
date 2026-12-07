import React from 'react';
import { staticFile } from 'remotion';
import { Tokoh } from './tokoh';

const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** Thumbnail Panggil Aki v4: pintu terbuka sedikit, mata menyala di celah. 1080x1920 */
export const ThumbPAK: React.FC<{ font?: string; sz?: number }> = ({ font = 'special-elite', sz = 0.9 }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ background: '#050305' }}>
    <style>{`@font-face{font-family:'TF';src:url(${staticFile(`fonts/${font}.woff2`)});}`}</style>
    <defs>
      <radialGradient id="rbg" cx="0.5" cy="0.55" r="0.7"><stop offset="0" stopColor="#5a0f0a" /><stop offset="0.5" stopColor="#1c0709" /><stop offset="1" stopColor="#030203" /></radialGradient>
      <linearGradient id="rslit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a0505" /><stop offset="0.5" stopColor="#6e1408" /><stop offset="1" stopColor="#ff7a1a" /></linearGradient>
      <radialGradient id="reye"><stop offset="0" stopColor="#fff6c0" /><stop offset="0.3" stopColor="#ffb62a" /><stop offset="1" stopColor="#ff6a00" stopOpacity="0" /></radialGradient>
      <radialGradient id="rlamp"><stop offset="0" stopColor="#ffd283" stopOpacity="0.9" /><stop offset="0.4" stopColor="#ff8a1e" stopOpacity="0.35" /><stop offset="1" stopColor="#ff8a1e" stopOpacity="0" /></radialGradient>
      <linearGradient id="rplank" x1="0" x2="1"><stop offset="0" stopColor="#1b1410" /><stop offset="0.5" stopColor="#2a1e17" /><stop offset="1" stopColor="#120d0a" /></linearGradient>
      <radialGradient id="rvin" cx="0.5" cy="0.5" r="0.72"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.9" /></radialGradient>
      <filter id="rrim" x="-20%" y="-10%" width="140%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.2" result="d" /><feGaussianBlur in="d" stdDeviation="1.4" result="g" /><feFlood floodColor="#ffffff" result="w" /><feComposite in="w" in2="g" operator="in" result="rim" /><feGaussianBlur in="rim" stdDeviation="5" result="halo" /><feMerge><feMergeNode in="halo" /><feMergeNode in="rim" /><feMergeNode in="SourceGraphic" /></feMerge></filter><filter id="rb20"><feGaussianBlur stdDeviation="20" /></filter><filter id="rb4"><feGaussianBlur stdDeviation="4" /></filter><filter id="rb60"><feGaussianBlur stdDeviation="60" /></filter>
      <clipPath id="rslitc"><rect x={470} y={560} width={150} height={840} /></clipPath>
    </defs>
    <rect width={1080} height={1920} fill="url(#rbg)" />
    {/* dinding papan */}
    {Array.from({ length: 18 }, (_, i) => <g key={i}><rect x={i * 62 - 20} y={0} width={60} height={1920} fill="#0b0708" opacity={0.5 + rnd(i) * 0.4} /><line x1={i * 62 - 20} y1={0} x2={i * 62 - 20} y2={1920} stroke="#000" strokeWidth={3} /></g>)}
    {/* cahaya merah dari celah menyebar */}
    <ellipse cx={545} cy={1000} rx={420} ry={620} fill="#c0200c" opacity={0.28} filter="url(#rb60)" />
    {/* kusen */}
    <rect x={200} y={500} width={680} height={64} fill="#0a0707" /><rect x={226} y={564} width={44} height={880} fill="#0a0707" /><rect x={810} y={564} width={44} height={880} fill="#0a0707" />
    <rect x={270} y={564} width={540} height={880} fill="#030203" />
    {/* celah: bagian dalam menyala */}
    <rect x={470} y={564} width={150} height={880} fill="url(#rslit)" />
    {/* siluet isi celah gelap atas */}
    <rect x={470} y={564} width={150} height={440} fill="#000" opacity={0.78} />
    {/* mata */}
    <g>
      <circle cx={512} cy={760} r={64} fill="url(#reye)" opacity={0.9} /><circle cx={578} cy={760} r={64} fill="url(#reye)" opacity={0.9} />
      <path d="M 488 764 C 504 744 528 744 540 760 C 526 774 502 778 488 764 Z" fill="#ffe27a" /><path d="M 602 764 C 586 744 562 744 550 760 C 564 774 588 778 602 764 Z" fill="#ffe27a" />
      <ellipse cx={514} cy={760} rx={5} ry={14} fill="#000" /><ellipse cx={576} cy={760} rx={5} ry={14} fill="#000" />
    </g>
    {/* daun pintu kiri (terbuka sedikit) */}
    <g clipPath="url(#rslitc)" opacity={0} />
    <rect x={270} y={564} width={200} height={880} fill="url(#rplank)" /><rect x={620} y={564} width={190} height={880} fill="url(#rplank)" />
    {[270, 320, 370, 420, 620, 670, 720, 770].map((x, i) => <g key={x}><line x1={x} y1={564} x2={x} y2={1444} stroke="#000" strokeWidth={4} opacity={0.8} />{[0, 1, 2, 3, 4, 5, 6].map((k) => <path key={k} d={`M ${x + 8} ${600 + k * 120 + rnd(i * 9 + k) * 60} q 14 -6 28 0`} stroke="#0a0606" strokeWidth={3} fill="none" opacity={0.8} />)}</g>)}
    {/* palang & paku */}
    <rect x={270} y={720} width={200} height={34} fill="#0e0a08" /><rect x={620} y={720} width={190} height={34} fill="#0e0a08" /><rect x={270} y={1220} width={200} height={34} fill="#0e0a08" /><rect x={620} y={1220} width={190} height={34} fill="#0e0a08" />
    {[300, 340, 440, 650, 790].map((x) => <g key={x}><circle cx={x} cy={737} r={5} fill="#4a4036" /><circle cx={x} cy={1237} r={5} fill="#4a4036" /></g>)}
    {/* cakaran */}
    <g stroke="#d9d2c4" strokeLinecap="round" fill="none" filter="url(#rb4)" opacity={0.5} strokeWidth={9}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${650 + i * 34} 840 C ${660 + i * 34} 980 ${640 + i * 34} 1100 ${662 + i * 34} 1250`} />)}</g>
    <g stroke="#f0eadc" strokeLinecap="round" fill="none" strokeWidth={6}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${650 + i * 34} 840 C ${660 + i * 34} 980 ${640 + i * 34} 1100 ${662 + i * 34} 1250`} />)}</g>
    {/* tepi celah bercahaya */}
    <rect x={466} y={564} width={6} height={880} fill="#ff8a30" opacity={0.7} /><rect x={618} y={564} width={6} height={880} fill="#ff8a30" opacity={0.55} />
    {/* lantai & cahaya celah di lantai */}
    <rect x={0} y={1444} width={1080} height={476} fill="#070405" />
    <path d="M 470 1444 L 620 1444 L 760 1920 L 330 1920 Z" fill="#ff7a1a" opacity={0.28} filter="url(#rb20)" />
    {/* Yoga kecil dengan lampu */}
    <circle cx={310} cy={1580} r={250} fill="url(#rlamp)" opacity={0.75} />
    <g filter="url(#rrim)"><Tokoh x={250} y={1790} s={0.56} utama lean={-4} look={1} arm={[70, 55]} lampu fear={0.7} t={0} /></g>
    {/* bayangan panjang Yoga ke arah pintu */}
    <path d="M 270 1790 L 560 1830 L 560 1850 L 250 1800 Z" fill="#000" opacity={0.6} />
    <rect width={1080} height={1920} fill="url(#rvin)" />
    {/* teks di atas */}
    <g fontFamily="TF, serif" textAnchor="middle" strokeLinejoin="round" paintOrder="stroke">
      <text x={540} y={210} fontSize={118 * sz} fill="#f3e8d2" stroke="#000" strokeWidth={20}>JANGAN SEBUT</text>
      <text x={540} y={400} fontSize={214 * sz} fill="#e8341c" stroke="#000" strokeWidth={26}>NAMANYA</text>
    </g>
  </svg>
);
