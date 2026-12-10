import React from 'react';
import { staticFile, useCurrentFrame } from 'remotion';
import { R } from './base';
/** Uji gaya referensi (vertikal 1080x1920): kalimat "Nenek itu mengangkat wajahnya perlahan." Dinding papan, satu lampu minyak, satu siluet besar. */
const ez = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
export const RefNenek: React.FC = () => {
  const t = useCurrentFrame() / 60, u = ez(t / 5.2), a = 15 - 21 * u, lift = -14 * u, zoom = 1 + 0.05 * (t / 6);
  const fl = 0.9 + 0.1 * Math.sin(t * 9) * Math.sin(t * 3.7);
  const Nenek = (
    <g fill="#0a0503">
      <path d="M 500 1420 L 520 1070 Q 532 930 640 905 Q 752 915 772 1050 L 810 1420 Z" />
      <path d="M 556 1000 Q 470 1130 432 1330 L 476 1352 Q 530 1210 612 1108 Z" /><ellipse cx={446} cy={1346} rx={32} ry={20} />
      <path d="M 596 842 L 652 842 L 662 930 L 590 930 Z" />
      <g transform={`translate(0 ${lift}) rotate(${a} 622 880)`}>
        <ellipse cx={612} cy={768} rx={76} ry={98} />
        <path d="M 544 790 Q 520 800 520 812 Q 524 824 546 826 Z" />
        <circle cx={704} cy={716} r={50} /><path d="M 560 706 Q 620 650 690 700 L 690 780 Q 640 740 570 760 Z" />
      </g>
    </g>);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ background: '#050302' }}>
      <style>{`@font-face{font-family:'Lora';src:url(${staticFile('fonts/Lora-Variable.ttf')});font-weight:400 700;}@font-face{font-family:'Alg';src:url(${staticFile('fonts/AlegreyaSans-500.woff2')});}`}</style>
      <defs>
        <radialGradient id="w" cx="86%" cy="34%" r="95%"><stop offset="0" stopColor="#ffe0a0" /><stop offset="0.16" stopColor="#f0a24a" /><stop offset="0.45" stopColor="#a85a22" /><stop offset="0.8" stopColor="#4a2410" /><stop offset="1" stopColor="#1a0b05" /></radialGradient>
        <radialGradient id="g" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff0c0" stopOpacity="0.95" /><stop offset="0.3" stopColor="#ffb458" stopOpacity="0.45" /><stop offset="1" stopColor="#ff9030" stopOpacity="0" /></radialGradient>
        <linearGradient id="lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050302" stopOpacity="0.55" /><stop offset="0.12" stopColor="#050302" stopOpacity="0" /><stop offset="0.7" stopColor="#050302" stopOpacity="0" /><stop offset="0.86" stopColor="#050302" stopOpacity="0.85" /><stop offset="1" stopColor="#030201" /></linearGradient>
        <filter id="b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16" /></filter>
        <filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="5" /><feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0.9 0 0 0 -0.25" /></filter>
      </defs>
      <g transform={`translate(620 900) scale(${zoom}) translate(-620 -900)`}>
        <rect width={1080} height={1500} fill="url(#w)" />
        {Array.from({ length: 13 }, (_, i) => <rect key={i} x={i * 90 + 8} y={0} width={2.2} height={1450} fill="#2a1206" opacity={0.2} />)}
        {Array.from({ length: 13 }, (_, i) => <rect key={'p' + i} x={i * 90 + 12} y={0} width={5} height={1450} fill="#fff0c0" opacity={0.035} />)}
        <circle cx={930} cy={640} r={560} fill="url(#g)" opacity={fl * 0.8} />
        {/* bayangan nenek jatuh di dinding */}
        <g opacity={0.26} filter="url(#b)" transform="translate(-300 90) scale(1.06)">{Nenek}</g>
        {/* rak dan lampu minyak */}
        <g fill="#0a0503"><rect x={760} y={716} width={330} height={24} /><path d="M 800 740 L 880 740 L 800 800 Z" /><path d="M 880 744 L 868 744 L 800 806 L 812 806 Z" />
          <path d="M 905 716 L 955 716 L 962 690 L 898 690 Z" /><path d="M 912 690 Q 906 640 930 618 Q 954 640 948 690 Z" opacity={0.92} /><rect x={918} y={604} width={24} height={14} /></g>
        <ellipse cx={930} cy={650} rx={13} ry={30 * fl} fill="#fff3c8" /><ellipse cx={930} cy={656} rx={34} ry={50} fill="url(#g)" opacity={0.8} />
        {Nenek}
        {/* meja, gelas kopi, teko */}
        <rect y={1380} width={1080} height={540} fill="#080403" /><rect y={1376} width={1080} height={5} fill="#c8782e" opacity={0.35} />
        <g fill="#0a0503"><path d="M 330 1290 L 396 1290 L 388 1380 L 338 1380 Z" /><path d="M 396 1306 Q 430 1308 428 1340 Q 424 1362 392 1360 L 394 1346 Q 414 1344 414 1332 Q 412 1322 394 1320 Z" /><path d="M 850 1380 L 850 1290 Q 850 1250 910 1250 Q 970 1250 970 1290 L 970 1380 Z" /><path d="M 970 1290 Q 1020 1280 1030 1250 L 1042 1256 Q 1030 1304 970 1316 Z" /><rect x={896} y={1230} width={28} height={22} /></g>
        <path d={`M 363 1280 Q ${350 + 12 * Math.sin(t * 2)} 1240 ${366} 1210 Q ${380 - 10 * Math.sin(t * 2.3)} 1180 364 1146`} fill="none" stroke="#ffd9a0" strokeWidth={4} opacity={0.2} strokeLinecap="round" filter="url(#b)" />
        {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(R(i, 1) * 1080 + 12 * t * (0.4 + R(i, 5))) % 1080} cy={(R(i, 2) * 1400 - 10 * t * (0.3 + R(i, 6)) + 1400) % 1400} r={1 + R(i, 3) * 1.6} fill="#ffd9a0" opacity={0.15 + 0.3 * R(i, 4)} />)}
      </g>
      <rect width={1080} height={1920} fill="url(#lt)" />
      <rect width={1080} height={1920} filter="url(#gr)" opacity={0.22} style={{ mixBlendMode: 'overlay' }} />
      <text x={540} y={96} textAnchor="middle" fontFamily="Lora" fontSize={26} letterSpacing={8} fill="#d8bf98" opacity={0.7}>DESA YANG HILANG SETELAH MAGRIB · BAGIAN I</text>
      <text x={540} y={1646} textAnchor="middle" fontFamily="Alg" fontSize={50} fill="#fff" style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.8))' }}>Nenek itu mengangkat wajahnya perlahan.</text>
    </svg>);
};
