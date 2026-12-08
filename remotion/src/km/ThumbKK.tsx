import React from 'react';
import { staticFile } from 'remotion';
import { Tokoh } from '../kelir/tokoh';
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** Thumbnail Kamar Kosong: pintu nomor 7 terbuka sedikit, siluet Arga di dalam, cahaya biru dari celah. 1080x1920 */
export const ThumbKK: React.FC = () => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ background: '#050408' }}>
    <style>{`@font-face{font-family:'TF';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
    <defs>
      <radialGradient id="tbg" cx="0.5" cy="0.55" r="0.75"><stop offset="0" stopColor="#1a2a52" /><stop offset="0.5" stopColor="#0b1126" /><stop offset="1" stopColor="#020206" /></radialGradient>
      <linearGradient id="tslit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1228" /><stop offset="0.5" stopColor="#3a5ca8" /><stop offset="1" stopColor="#bcd0ff" /></linearGradient>
      <radialGradient id="tlamp"><stop offset="0" stopColor="#ffd283" stopOpacity="0.9" /><stop offset="0.4" stopColor="#ff9a2e" stopOpacity="0.3" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient>
      <radialGradient id="tvin" cx="0.5" cy="0.5" r="0.72"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.9" /></radialGradient>
      <filter id="tb60"><feGaussianBlur stdDeviation="60" /></filter><filter id="tb8"><feGaussianBlur stdDeviation="8" /></filter>
      <filter id="trim" x="-20%" y="-10%" width="140%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.4" result="d" /><feGaussianBlur in="d" stdDeviation="1.5" result="g" /><feFlood floodColor="#fff" floodOpacity="0.9" /><feComposite in2="g" operator="in" result="r" /><feMerge><feMergeNode in="r" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#tbg)" />
    {Array.from({ length: 18 }, (_, i) => <g key={i}><rect x={i * 62 - 20} y={0} width={60} height={1920} fill="#0a0c18" opacity={0.45 + rnd(i) * 0.4} /><line x1={i * 62 - 20} y1={0} x2={i * 62 - 20} y2={1920} stroke="#000" strokeWidth={3} /></g>)}
    <ellipse cx={545} cy={1000} rx={440} ry={640} fill="#3a5ca8" opacity={0.32} filter="url(#tb60)" />
    <circle cx={130} cy={260} r={420} fill="url(#tlamp)" opacity={0.75} /><line x1={130} y1={0} x2={130} y2={210} stroke="#000" strokeWidth={5} /><ellipse cx={130} cy={250} rx={34} ry={44} fill="#fff1c4" />
    {/* kusen dan pintu terbuka sedikit */}
    <rect x={330} y={470} width={420} height={940} fill="#050408" />
    <rect x={366} y={506} width={348} height={904} fill="url(#tslit)" />
    <g transform="translate(662 1405)" filter="url(#trim)"><Tokoh x={0} y={0} s={0.86} dir={1} utama fear={1} /></g>
    <g transform="translate(366 506)"><g transform="skewY(0)"><rect x={0} y={0} width={230} height={904} fill="#2a1a10" /><rect x={0} y={0} width={230} height={904} fill="#000" opacity={0.12} />{[1, 2, 3].map((i) => <line key={i} x1={i * 57} y1={0} x2={i * 57} y2={904} stroke="#000" strokeWidth={4} opacity={0.55} />)}{[210, 520, 800].map((y) => <rect key={y} x={0} y={y} width={230} height={26} fill="#1a0e06" />)}
      <rect x={70} y={90} width={90} height={106} rx={7} fill="#d6c07a" /><text x={115} y={172} textAnchor="middle" fontFamily="TF" fontSize={92} fill="#2a1608">7</text><circle cx={196} cy={470} r={13} fill="#a89050" /></g></g>
    <rect x={330} y={1410} width={420} height={20} fill="#0a0e1c" />
    {/* siluet perempuan tertunduk di lorong, samar */}
    <g opacity={0.5} transform="translate(900 1380)" filter="url(#tb8)"><ellipse cx={0} cy={-520} rx={40} ry={52} fill="#000" transform="rotate(16 0 -520)" /><path d="M -46 -480 Q -80 -200 -60 0 L 60 0 Q 80 -200 46 -480 Z" fill="#000" /></g>
    <rect width={1080} height={1920} fill="url(#tvin)" />
    <text x={540} y={250} textAnchor="middle" fontFamily="TF" fontSize={104} fill="#f0e4c8" stroke="#000" strokeWidth={10} paintOrder="stroke">KAMAR KOSONG</text>
    <text x={540} y={350} textAnchor="middle" fontFamily="TF" fontSize={64} fill="#e0a860" stroke="#000" strokeWidth={8} paintOrder="stroke">DI UJUNG GANG</text>
    <text x={540} y={1670} textAnchor="middle" fontFamily="TF" fontSize={66} fill="#f0e4c8" stroke="#000" strokeWidth={8} paintOrder="stroke">JANGAN BUKA PINTU</text>
    <text x={540} y={1752} textAnchor="middle" fontFamily="TF" fontSize={54} fill="#9bb4e8" stroke="#000" strokeWidth={7} paintOrder="stroke">KALAU YANG MEMANGGIL SUARA IBU</text>
  </svg>
);
