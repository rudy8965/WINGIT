import React from 'react';
import { staticFile } from 'remotion';
import { Tokoh } from './tokoh';

const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** Thumbnail Jangan (rumah yang tak boleh jadi): rangka rumah belum jadi, sosok berpalu di dalam. 1080x1920 */
export const ThumbJNG: React.FC = () => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ background: '#050305' }}>
    <style>{`@font-face{font-family:'TF';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
    <defs>
      <radialGradient id="jbg" cx="0.5" cy="0.55" r="0.75"><stop offset="0" stopColor="#4a1a0a" /><stop offset="0.5" stopColor="#170a0c" /><stop offset="1" stopColor="#030203" /></radialGradient>
      <radialGradient id="jin" cx="0.5" cy="0.5" r="0.6"><stop offset="0" stopColor="#ff9a2e" stopOpacity="0.85" /><stop offset="0.6" stopColor="#c2410c" stopOpacity="0.4" /><stop offset="1" stopColor="#7a1208" stopOpacity="0" /></radialGradient>
      <radialGradient id="jeye"><stop offset="0" stopColor="#fff6c0" /><stop offset="0.3" stopColor="#ffb62a" /><stop offset="1" stopColor="#ff6a00" stopOpacity="0" /></radialGradient>
      <radialGradient id="jlamp"><stop offset="0" stopColor="#ffd283" stopOpacity="0.9" /><stop offset="0.4" stopColor="#ff8a1e" stopOpacity="0.35" /><stop offset="1" stopColor="#ff8a1e" stopOpacity="0" /></radialGradient>
      <radialGradient id="jvin" cx="0.5" cy="0.5" r="0.72"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.9" /></radialGradient>
      <filter id="jrim" x="-20%" y="-10%" width="140%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.2" result="d" /><feGaussianBlur in="d" stdDeviation="1.4" result="g" /><feFlood floodColor="#ffffff" result="w" /><feComposite in="w" in2="g" operator="in" result="rim" /><feGaussianBlur in="rim" stdDeviation="5" result="halo" /><feMerge><feMergeNode in="halo" /><feMergeNode in="rim" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      <filter id="jb40"><feGaussianBlur stdDeviation="40" /></filter><filter id="jb3"><feGaussianBlur stdDeviation="3" /></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#jbg)" />
    {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 80) * 700} r={0.7 + rnd(i + 9) * 1.4} fill="#e8dcc8" opacity={0.15 + rnd(i + 3) * 0.35} />)}
    <g transform="translate(540 1500) scale(1.1) translate(-540 -1500) translate(0 190)">
    {/* cahaya hangat dari dalam rangka */}
    <ellipse cx={540} cy={1130} rx={400} ry={420} fill="url(#jin)" />
    {/* lantai tanah */}
    <path d="M 0 1480 Q 540 1440 1080 1480 V 1920 H 0 Z" fill="#070405" />
    {/* rangka rumah belum jadi */}
    <g fill="#0a0606" stroke="none">
      {/* tiang */}
      {[170, 400, 680, 910].map((x, i) => <rect key={i} x={x - 18} y={720} width={36} height={760} />)}
      {/* balok atas */}
      <rect x={140} y={700} width={800} height={36} /><rect x={140} y={1010} width={800} height={26} />
      {/* kuda-kuda atap setengah jadi */}
      <path d="M 120 700 L 540 440 L 960 700" fill="none" stroke="#0a0606" strokeWidth={34} strokeLinejoin="miter" />
      <path d="M 540 440 L 540 700 M 540 520 L 330 700 M 540 520 L 750 700" stroke="#0a0606" strokeWidth={22} fill="none" />
      {/* reng genteng: baru dua baris di kiri */}
      {[0, 1].map((r) => <rect key={r} x={150 + r * 6} y={640 - r * 20} width={300 - r * 60} height={22} />)}
    </g>
    {/* tembok bata setengah */}
    <g>
      <rect x={140} y={1230} width={800} height={250} fill="#1a0e0c" />
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: 12 }, (_, c) => <rect key={r + '-' + c} x={142 + c * 67 + (r % 2) * 30} y={1236 + r * 48} width={62} height={42} fill={rnd(r * 13 + c) > 0.5 ? '#2a1612' : '#22120f'} stroke="#0a0505" strokeWidth={3} />))}
    </g>
    {/* perancah bambu */}
    <g stroke="#1b1008" strokeWidth={14} strokeLinecap="round">
      <path d="M 70 1500 L 70 640 M 1010 1500 L 1010 600 M 60 1100 L 360 1100 M 740 1000 L 1020 1000 M 70 860 L 330 860 M 760 840 L 1010 840" />
      <path d="M 70 1500 L 330 1100 M 1010 1500 L 760 1000" strokeWidth={10} />
    </g>
    {/* sosok berpalu di kamar belakang */}
    <g>
      <ellipse cx={540} cy={1130} rx={140} ry={300} fill="#ff9a2e" opacity={0.25} filter="url(#jb40)" />
      <g transform="translate(540 1230)"><Tokoh x={0} y={0} s={0.64} utama hold="palu" lean={0} arm={[78, 14]} t={0} />
      </g>
      <g><circle cx={560} cy={642} r={34} fill="url(#jeye)" /><circle cx={590} cy={642} r={34} fill="url(#jeye)" />
        <ellipse cx={562} cy={642} rx={9} ry={6} fill="#ffe27a" /><ellipse cx={588} cy={642} rx={9} ry={6} fill="#ffe27a" /></g>
    </g>
    {/* tiang depan menutupi sebagian sosok */}
    <rect x={382} y={720} width={36} height={760} fill="#0a0606" /><rect x={662} y={720} width={36} height={760} fill="#0a0606" />
    </g>
    <rect width={1080} height={1920} fill="url(#jvin)" />
    <g fontFamily="TF, serif" textAnchor="middle" strokeLinejoin="round" paintOrder="stroke">
      <text x={540} y={210} fontSize={106} fill="#f3e8d2" stroke="#000" strokeWidth={20}>RUMAH YANG</text>
      <text x={540} y={380} fontSize={170} fill="#e8341c" stroke="#000" strokeWidth={26}>TAK BOLEH</text>
      <text x={540} y={520} fontSize={170} fill="#e8341c" stroke="#000" strokeWidth={26}>JADI</text>
    </g>
  </svg>
);
