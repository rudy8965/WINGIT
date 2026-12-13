import React from 'react';
import { R, sn, cl, mix, uid, HITAM, Api, Cahaya, denyut } from './alat';
// Benda dan wajah ukuran dekat untuk "Lampor" (semua baru): kepala profil besar tokoh, wajah perempuan Lampor,
// pintu berpalang dari dalam, meja makan, bayi di amben, tangan mengetuk, sandal dan kain kafan, jam dinding, kentongan.

const pth = (pts: number[][]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ');

/** Kepala profil besar menghadap kanan (dibalik dengan dir). Siluet hitam dengan garis cahaya tepi dari arah lampu,
 *  mata, alis, keriput dan bibir terbaca lewat sorot tipis. mulut 0..1 bicara, sipit 0..1, kernyit 0..1, tunduk derajat. */
export const KepalaDekat: React.FC<{ jenis: 'jamin' | 'kades' | 'mbah'; x: number; y: number; s?: number; t: number; dir?: 1 | -1; mulut?: number; sipit?: number; kernyit?: number; tunduk?: number; sorot?: string; arah?: number; kuat?: number; geleng?: number }> = (p) => {
  const { jenis, x, y, s = 1, t, dir = 1, mulut = 0, sipit = 0, kernyit = 0, tunduk = 0, sorot = '#ffb468', arah = 1, kuat = 0.85, geleng = 0 } = p;
  const id = uid(), nap = 3 * sn(t * 1.5), kd = jenis === 'kades', mb = jenis === 'mbah';
  const rahang = mulut * (10 + 8 * Math.abs(sn(t * 11)));
  // profil: dahi -> alis -> pangkal hidung -> hidung -> bibir -> dagu -> leher depan
  const hid = kd ? 1.08 : mb ? 1.12 : 1;
  const muka = `M -20 -330 C 80 -330 150 -290 175 -220 C 188 -180 186 -150 ${182 + kernyit * 6} -128 C 190 -110 196 -104 194 -92
    C ${200 + 40 * hid} -40 ${214 + 46 * hid} 0 ${210 + 40 * hid} 14 C ${206 + 36 * hid} 24 196 26 188 30
    C 196 40 198 50 ${194} 58 C 190 ${66 + rahang * 0.3} 186 ${70 + rahang * 0.6} 190 ${80 + rahang}
    C 194 ${92 + rahang} 188 ${104 + rahang} 178 ${110 + rahang} C ${kd ? 196 : mb ? 160 : 180} ${150 + rahang} ${kd ? 170 : 150} ${190 + rahang} 110 ${200 + rahang}
    C 80 ${210 + rahang} 60 230 50 300 L -150 300 C -160 200 -230 120 -230 -40 C -230 -230 -140 -330 -20 -330 Z`;
  const bahu = `M -330 760 C -330 520 -190 400 -60 290 L 70 280 C 130 380 300 420 420 560 L 460 760 Z`;
  const kepalaTutup = jenis === 'jamin'
    ? <g transform="rotate(-10 0 -300)"><path d="M -226 -236 L -212 -392 C -80 -418 90 -418 170 -384 L 182 -262 C 60 -292 -80 -282 -226 -236 Z" fill={HITAM} /><path d="M -228 -210 L -262 -160 L -210 -178 L -238 -100 L -170 -180 Z" fill={HITAM} /></g>
    : kd ? <path d="M -230 -236 L -218 -410 C -80 -438 100 -438 178 -402 L 188 -258 C 60 -290 -80 -280 -230 -236 Z" fill={HITAM} />
    : <g><path d="M -236 -60 C -260 -300 -120 -380 40 -360 C 130 -350 180 -300 196 -238 L 170 -200 C 80 -250 -40 -240 -140 -150 Z" fill={HITAM} /><ellipse cx={-210} cy={-20} rx={92} ry={78} fill={HITAM} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-120 + i * 70} -318 L ${-160 + i * 60} -160`} stroke={sorot} strokeOpacity={0.12} strokeWidth={3} />)}</g>;
  const jenggot = mb ? <path d={`M 150 ${150 + rahang} C 180 ${230 + rahang} 150 ${330 + rahang} ${120 + 8 * sn(t * 1.2)} ${420 + rahang} L ${90 + 8 * sn(t * 1.2)} ${400 + rahang} C 90 ${320 + rahang} 60 260 40 220 Z`} fill={HITAM} /> : null;
  const kumis = kd ? <path d={`M 214 28 C 228 46 214 66 168 72 C 150 74 140 62 150 50 C 170 52 196 44 214 28 Z`} fill={HITAM} /> : null;
  const sorotC = `M -20 -330 C 80 -330 150 -290 175 -220 C 188 -180 186 -150 ${182 + kernyit * 6} -128 C 190 -110 196 -104 194 -92 C ${200 + 40 * hid} -40 ${214 + 46 * hid} 0 ${210 + 40 * hid} 14`;
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <defs><filter id={id} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4" /></filter></defs>
    <path d={bahu} fill={HITAM} />
    {jenis === 'jamin' && <path d="M -330 560 C -200 470 0 430 200 470 L 300 600 C 100 560 -120 600 -330 700 Z" fill="#000" opacity={0.6} />}
    <g transform={`translate(0 ${nap}) rotate(${tunduk + geleng * 4} -40 200)`}>
      <path d="M -150 280 L 50 280 L 80 420 L -180 430 Z" fill={HITAM} />
      <path d={muka} fill={HITAM} />
      {kepalaTutup}{jenggot}{kumis}
      {/* telinga */}
      <path d="M -70 -90 C -120 -110 -130 -10 -90 30 C -60 50 -50 -20 -70 -90 Z" fill="#120806" />
      <path d="M -80 -70 C -105 -60 -105 0 -85 16" stroke={sorot} strokeOpacity={0.18 * kuat} strokeWidth={4} fill="none" />
      {/* mata: kelopak, bulu mata, kilat kecil hangat dari lampu */}
      <g transform="translate(128 -112)">
        <path d={`M -40 ${-4 + sipit * 4} C -14 ${-22 + sipit * 16} 18 ${-20 + sipit * 14} 34 ${-2 + sipit * 2} C 18 ${8 - sipit * 4} -14 ${10 - sipit * 5} -40 ${-4 + sipit * 4} Z`} fill="#000" />
        <path d={`M -42 ${-6 + sipit * 4} C -14 ${-26 + sipit * 16} 18 ${-24 + sipit * 14} 36 ${-4 + sipit * 2}`} stroke={sorot} strokeOpacity={0.3 * kuat} strokeWidth={3} fill="none" />
        <ellipse cx={16} cy={-6 + sipit * 3} rx={5} ry={4 * (1 - sipit * 0.7)} fill={sorot} opacity={0.75 * kuat} />
        {/* alis: turun dan menekuk saat mengernyit */}
        <path d={`M -54 ${-44 + kernyit * 14} C -20 ${-60 + kernyit * 8} 20 ${-56 + kernyit * 16} 52 ${-38 + kernyit * 18}`} stroke="#000" strokeWidth={14} strokeLinecap="round" fill="none" />
        <path d={`M -54 ${-50 + kernyit * 14} C -20 ${-66 + kernyit * 8} 20 ${-62 + kernyit * 16} 52 ${-44 + kernyit * 18}`} stroke={sorot} strokeOpacity={0.2 * kuat} strokeWidth={3} fill="none" />
        {kernyit > 0.05 && [0, 1].map((i) => <path key={i} d={`M ${20 + i * 14} ${-86 - i * 10} C ${30 + i * 14} ${-70 - i * 6} ${32 + i * 14} ${-60} ${28 + i * 14} -52`} stroke={sorot} strokeOpacity={0.25 * kernyit * kuat} strokeWidth={3} fill="none" />)}
        {(mb || kd) && [0, 1, 2].map((i) => <path key={i} d={`M ${-50 - i * 8} ${14 + i * 14} C -20 ${26 + i * 16} 10 ${26 + i * 14} 30 ${12 + i * 12}`} stroke={sorot} strokeOpacity={0.12 * kuat} strokeWidth={2.4} fill="none" />)}
      </g>
      {/* keriput pipi, dahi (Mbah), lipatan hidung */}
      {mb && [0, 1, 2, 3].map((i) => <path key={i} d={`M ${-40 + i * 10} ${-250 + i * 26} C 40 ${-262 + i * 26} 110 ${-250 + i * 26} ${150 - i * 6} ${-226 + i * 24}`} stroke={sorot} strokeOpacity={0.14 * kuat} strokeWidth={2.6} fill="none" />)}
      <path d="M 170 -10 C 140 20 130 60 150 96" stroke={sorot} strokeOpacity={0.16 * kuat} strokeWidth={3} fill="none" />
      {mulut > 0.05 && <path d={`M 186 ${62 + rahang * 0.4} L 150 ${66 + rahang * 0.5} L 188 ${76 + rahang * 0.8} Z`} fill="#000" />}
      {/* sorot tepi di profil depan (arah lampu) */}
      <path d={sorotC} stroke={sorot} strokeOpacity={arah > 0 ? kuat : 0.15} strokeWidth={6} fill="none" filter={`url(#${id})`} />
      <path d={sorotC} stroke="#ffe2b0" strokeOpacity={arah > 0 ? kuat * 0.7 : 0.1} strokeWidth={2} fill="none" />
    </g>
  </g>);
};

/** Wajah perempuan di jalan, tiga perempat menghadap kamera: kulit pucat kelabu berpori, tulang pipi menonjol, rongga mata dalam
 *  dengan bola mata kecil keruh, keriput, bibir pecah, luka sobek di pelipis dan dagu, rambut basah berhelai menutup sebagian.
 *  buka 0..1 bibir, lirik -1..1 arah bola mata. Tidak memakai bentuk oval polos. */
export const WajahLampor: React.FC<{ x: number; y: number; s?: number; t: number; buka?: number; lirik?: number; miring?: number; terang?: number }> = ({ x, y, s = 1, t, buka = 0, lirik = 0, miring = 0, terang = 1 }) => {
  const id = uid(), aw = 5 * sn(t * 0.5) + 2 * sn(t * 1.3), k = denyut(t, 4);
  // garis wajah asimetris (3/4 menghadap kiri kamera): pelipis cekung, tulang pipi tajam, rahang kurus, dagu runcing
  const muka = 'M -30 -470 C 120 -478 230 -400 250 -260 C 262 -170 240 -110 252 -50 C 262 10 230 70 214 140 C 196 220 150 300 80 360 C 40 392 -10 404 -50 392 C -120 370 -170 300 -200 220 C -226 150 -222 90 -240 30 C -258 -40 -250 -150 -236 -250 C -210 -400 -140 -466 -30 -470 Z';
  const rambutDepan: React.ReactNode[] = [];
  for (let i = 0; i < 46; i++) { const side = i % 3 === 0 ? 1 : -1, u = R(i, 21), x0 = side > 0 ? 40 + u * 210 : -60 - u * 220, sw = aw * (0.6 + R(i, 22)) + 3 * sn(t * 0.9 + i);
    const masuk = R(i, 23) < 0.25 ? (side > 0 ? -1 : 1) * (40 + R(i, 24) * 90) : 0, L = 280 + R(i, 25) * 760;
    rambutDepan.push(<path key={i} d={`M ${side * 10 - 20} -458 C ${x0 * 0.9} -440 ${x0 + masuk * 0.4} ${-200 + L * 0.15} ${x0 + masuk + sw} ${L * 0.4 - 100} S ${x0 * 1.1 + masuk + sw * 2} ${L * 0.75} ${x0 * 1.12 + masuk * 1.2 + sw * 2.4} ${L}`} stroke="#060302" strokeWidth={2 + R(i, 26) * 8} strokeLinecap="round" fill="none" opacity={0.8 + 0.2 * R(i, 27)} />); }
  const mata = (cx: number, cy: number, sk: number, key: string) => (<g key={key} transform={`translate(${cx} ${cy}) scale(${sk} 1)`}>
    <ellipse cx={0} cy={6} rx={118} ry={98} fill={`url(#${id}m)`} />
    {/* kelopak berat, sudut luar turun */}
    <path d="M -66 4 C -40 -30 30 -36 64 -4 C 44 22 -36 28 -66 4 Z" fill="#160c08" />
    <circle cx={lirik * 22 + 4} cy={2} r={24} fill="#5c5446" /><circle cx={lirik * 22 + 4} cy={2} r={24} fill={`url(#${id}i)`} />
    <circle cx={lirik * 22 + 4} cy={2} r={7} fill="#0a0604" />
    <ellipse cx={lirik * 22 + 12} cy={-6} rx={5} ry={3.6} fill="#ffd8a8" opacity={0.6 * terang} />
    <path d="M -70 0 C -40 -40 34 -46 70 -6" stroke="#0a0604" strokeWidth={6} fill="none" />
    {[0, 1, 2].map((q) => <path key={q} d={`M ${-80 - q * 8} ${34 + q * 15} C ${-30} ${58 + q * 18} ${36} ${56 + q * 17} ${80 + q * 8} ${30 + q * 14}`} stroke="#2a1c14" strokeWidth={3} fill="none" opacity={0.75 - q * 0.18} />)}
    <path d="M -84 -60 C -30 -96 44 -96 90 -58" stroke="#2a1c14" strokeWidth={6} fill="none" opacity={0.8} />
  </g>);
  return (<g transform={`translate(${x} ${y}) rotate(${miring}) scale(${s})`}>
    <defs>
      <radialGradient id={id + 'k'} cx="38%" cy="36%" r="72%"><stop offset="0" stopColor="#a9a090" /><stop offset="0.35" stopColor="#7c7262" /><stop offset="0.7" stopColor="#433a30" /><stop offset="1" stopColor="#15100c" /></radialGradient>
      <radialGradient id={id + 'p'} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#140c08" stopOpacity={0.8} /><stop offset="1" stopColor="#140c08" stopOpacity={0} /></radialGradient>
      <radialGradient id={id + 'm'} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#050302" /><stop offset="0.55" stopColor="#120a06" /><stop offset="0.82" stopColor="#2e2218" stopOpacity={0.75} /><stop offset="1" stopColor="#3a2c20" stopOpacity={0} /></radialGradient>
      <radialGradient id={id + 'i'} cx="40%" cy="40%" r="60%"><stop offset="0" stopColor="#8a8270" stopOpacity={0.6} /><stop offset="1" stopColor="#2a241c" stopOpacity={0.9} /></radialGradient>
      <linearGradient id={id + 'h'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffb468" stopOpacity={0.5 * k * terang} /><stop offset="0.32" stopColor="#ffb468" stopOpacity={0} /></linearGradient>
      <filter id={id + 'n'} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={3} seed={9} /><feColorMatrix type="matrix" values="0 0 0 0 0.22  0 0 0 0 0.18  0 0 0 0 0.14  0 0 0 1.7 -0.6" /><feComposite in2="SourceGraphic" operator="in" /></filter>
      <clipPath id={id + 'c'}><path d={muka} /></clipPath>
    </defs>
    {/* rambut belakang basah, panjang, ujung berjumbai */}
    <path d="M -330 -400 C -430 0 -470 560 -400 1000 L 400 1000 C 460 560 420 0 330 -400 C 230 -560 -230 -560 -330 -400 Z" fill="#060302" />
    {/* leher kurus, urat, kerah kebaya lusuh sobek */}
    <path d="M -96 330 C -100 440 -112 560 -124 660 L 96 660 C 90 560 86 440 82 330 Z" fill="#2a221c" /><path d="M -96 330 C -100 440 -112 560 -124 660 L 96 660 C 90 560 86 440 82 330 Z" fill={`url(#${id}h)`} />
    <path d="M -50 420 C -40 480 -46 540 -56 610 M 34 400 C 44 470 40 540 48 620" stroke="#120c08" strokeWidth={7} fill="none" opacity={0.8} />
    <path d="M -460 1000 L -330 650 L -130 600 L -20 800 L 40 690 L 120 600 L 330 650 L 460 1000 Z" fill="#0a0604" /><path d="M -130 600 L -20 800 L 40 690" stroke="#3a2a1e" strokeWidth={5} fill="none" />
    {/* kulit wajah */}
    <path d={muka} fill={`url(#${id}k)`} />
    <g clipPath={`url(#${id}c)`}>
      <rect x={-280} y={-480} width={560} height={900} filter={`url(#${id}n)`} opacity={0.7} style={{ mixBlendMode: 'multiply' }} />
      {/* cekung pelipis dan pipi */}
      <ellipse cx={-180} cy={120} rx={90} ry={150} fill={`url(#${id}p)`} /><ellipse cx={190} cy={110} rx={70} ry={140} fill={`url(#${id}p)`} opacity={0.8} />
      <ellipse cx={-230} cy={-160} rx={60} ry={110} fill={`url(#${id}p)`} /><ellipse cx={240} cy={-150} rx={50} ry={110} fill={`url(#${id}p)`} opacity={0.7} />
      {/* tulang pipi tersorot */}
      <path d="M -170 40 C -120 0 -60 10 -30 40" stroke="#c8baa0" strokeWidth={10} strokeOpacity={0.25} fill="none" />
      {mata(-95, -90, 1, 'a')}{mata(120, -96, 0.82, 'b')}
      {/* hidung tipis dengan cuping gelap */}
      <path d="M 10 -60 C 4 0 -6 60 -30 100 C -10 118 30 120 52 104" stroke="#2a1c14" strokeWidth={5} fill="none" />
      <ellipse cx={-14} cy={110} rx={14} ry={7} fill="#0e0806" /><ellipse cx={40} cy={110} rx={12} ry={6} fill="#0e0806" />
      {/* bibir pecah-pecah dan sedikit terbuka */}
      <path d={`M -64 196 C -30 ${184 - buka * 4} 30 ${184 - buka * 4} 70 196 C 30 ${212 + buka * 30} -30 ${212 + buka * 30} -64 196 Z`} fill="#3e2c24" />
      <path d={`M -54 198 C -20 ${200 + buka * 10} 30 ${200 + buka * 10} 60 198`} stroke="#0a0604" strokeWidth={4 + buka * 18} fill="none" />
      {[-40, -16, 10, 36].map((q, i) => <path key={i} d={`M ${q} 186 L ${q + 3} 204`} stroke="#1a100a" strokeWidth={2} opacity={0.7} />)}
      {/* keriput dahi, garis senyum dalam */}
      {[0, 1, 2, 3, 4].map((q) => <path key={q} d={`M ${-170 + q * 8} ${-330 + q * 30} C -60 ${-346 + q * 30 + 8 * sn(q)} 70 ${-340 + q * 30} ${180 - q * 8} ${-322 + q * 30}`} stroke="#33261c" strokeWidth={3} fill="none" opacity={0.6} />)}
      <path d="M -110 70 C -130 140 -110 210 -80 250 M 110 66 C 130 140 110 210 84 252" stroke="#2a1d15" strokeWidth={4} fill="none" opacity={0.7} />
      {/* luka sobek di pelipis kanan: celah gelap dengan tepi merah tua mengering, goresan di dagu */}
      <path d="M 150 -300 C 176 -250 196 -200 200 -150 L 188 -150 C 180 -200 162 -246 140 -296 Z" fill="#1a0604" />
      <path d="M 150 -300 C 176 -250 196 -200 200 -150" stroke="#5a1a10" strokeWidth={5} fill="none" opacity={0.85} />
      <path d="M 140 -296 C 162 -246 180 -200 188 -150" stroke="#4a140c" strokeWidth={3} fill="none" opacity={0.7} />
      {[0, 1, 2].map((q) => <path key={q} d={`M ${-40 + q * 22} ${300 + q * 6} l ${30} ${-14}`} stroke="#3a120a" strokeWidth={3} opacity={0.7} />)}
      {/* bayang rambut di dahi */}
      <path d="M -240 -480 C -120 -380 -20 -400 40 -470 Z" fill="#0a0604" opacity={0.6} />
    </g>
    {rambutDepan}
  </g>);
};

/** Pintu kayu dua daun dilihat dari DALAM rumah: palang kayu melintang di dua cagak, selot besi, cahaya pagi menembus celah papan.
 *  dorong 0..1 = daun bergetar didorong dari luar; bayang = siluet kaki orang luar di celah bawah */
export const PintuDalam: React.FC<{ x: number; y: number; s?: number; t: number; dorong?: number; palang?: number; cahaya?: string; bayang?: boolean }> = ({ x, y, s = 1, t, dorong = 0, palang = 1, cahaya = '#ffcf8a', bayang = true }) => {
  const id = uid(), g = dorong * (2 + 3 * Math.abs(sn(t * 13))), lw = 300, h = 920;
  const papan = (x0: number, k: string) => <g key={k}>{Array.from({ length: 5 }, (_, i) => <rect key={i} x={x0 + i * 60 + 2} y={-h} width={56} height={h} fill="#160b06" />)}
    <rect x={x0} y={-h + 120} width={lw} height={34} fill="#0e0704" /><rect x={x0} y={-260} width={lw} height={34} fill="#0e0704" />
    <path d={`M ${x0 + 10} -260 L ${x0 + lw - 10} ${-h + 154}`} stroke="#0e0704" strokeWidth={30} /></g>;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={cahaya} stopOpacity={0.9} /><stop offset="1" stopColor={cahaya} stopOpacity={0.55} /></linearGradient></defs>
    {/* cahaya luar di belakang daun pintu, terlihat di celah */}
    <rect x={-lw - 20} y={-h - 10} width={lw * 2 + 40} height={h + 10} fill={`url(#${id})`} />
    {bayang && [0, 1].map((i) => <path key={i} d={`M ${-120 + i * 170} 0 L ${-110 + i * 170} -70 L ${-60 + i * 170} -76 L ${-50 + i * 170} 0 Z`} fill="#000" opacity={0.55 + 0.1 * sn(t * 2 + i)} />)}
    <g transform={`translate(${-g} 0)`}>{papan(-lw, 'a')}</g><g transform={`translate(${g} 0)`}>{papan(2, 'b')}</g>
    {/* kusen */}
    <rect x={-lw - 60} y={-h - 60} width={60} height={h + 60} fill={HITAM} /><rect x={lw + 2} y={-h - 60} width={60} height={h + 60} fill={HITAM} /><rect x={-lw - 60} y={-h - 70} width={lw * 2 + 122} height={70} fill={HITAM} />
    {/* cagak dan palang kayu */}
    {[-lw + 40, lw - 40].map((cx, i) => <path key={i} d={`M ${cx - 24} -470 L ${cx + 24} -470 L ${cx + 18} -400 L ${cx - 18} -400 Z`} fill="#0a0503" />)}
    <g transform={`translate(${mix(-700, 0, palang)} ${mix(-160, 0, palang)}) rotate(${mix(-18, 0, palang)})`}><rect x={-lw - 30} y={-490} width={lw * 2 + 60} height={48} rx={6} fill="#120805" />
      <path d={`M ${-lw - 20} -470 L ${lw + 20} -476`} stroke="#ffb468" strokeOpacity={0.45} strokeWidth={4} /></g>
    {/* selot besi di tengah */}
    <rect x={-46} y={-640} width={92} height={22} fill="#0a0503" /><rect x={-14} y={-650} width={28} height={42} rx={4} fill="#0a0503" />
  </g>);
};

/** Meja makan kayu di dalam rumah: bakul nasi, piring lauk, mangkuk sayur, cangkir teh beruap tipis, teko, tudung saji terbuka;
 *  kursi bergeser seperti ditinggal mendadak */
export const MejaMakan: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; sorot?: string; uap?: number }> = ({ x, y, s = 1, t, c = HITAM, sorot = '#ffb468', uap = 1 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  {/* kursi kiri terdorong miring */}
  <g transform="translate(-520 0) rotate(-6)"><rect x={-20} y={-520} width={18} height={520} fill={c} /><rect x={-20} y={-260} width={180} height={20} fill={c} /><rect x={140} y={-260} width={16} height={260} fill={c} /><path d="M -14 -480 L 0 -300 M -14 -420 L 0 -420" stroke={c} strokeWidth={10} /></g>
  <rect x={-420} y={-330} width={840} height={30} fill={c} /><path d="M -420 -300 L 420 -300" stroke={sorot} strokeOpacity={0.25} strokeWidth={3} />
  {[-390, 390].map((k) => <rect key={k} x={k - 14} y={-300} width={28} height={300} fill={c} />)}
  <rect x={-380} y={-120} width={760} height={12} fill={c} />
  {/* bakul nasi anyaman bambu */}
  <path d="M -330 -330 L -350 -460 L -150 -460 L -170 -330 Z" fill={c} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -348 ${-450 + i * 20} L -152 ${-450 + i * 20}`} stroke={sorot} strokeOpacity={0.1} strokeWidth={2} />)}
  <path d="M -350 -460 C -320 -520 -180 -520 -150 -460 Z" fill={c} />
  {/* piring lauk: ikan goreng berekor */}
  <ellipse cx={-30} cy={-340} rx={110} ry={16} fill={c} /><path d="M -90 -352 C -60 -384 10 -384 40 -356 L 70 -376 L 64 -340 Z" fill={c} />
  {/* mangkuk sayur dan sendok */}
  <path d="M 90 -330 C 90 -400 230 -400 230 -330 Z" fill={c} /><path d="M 200 -380 L 250 -440" stroke={c} strokeWidth={8} />
  {/* cangkir teh dengan uap */}
  <path d="M 270 -330 L 262 -400 L 330 -400 L 322 -330 Z" fill={c} /><path d="M 330 -390 C 360 -390 360 -350 326 -350" stroke={c} strokeWidth={8} fill="none" />
  {uap > 0 && [0, 1, 2].map((i) => { const ph = (t * 0.35 + i / 3) % 1; return <path key={i} d={`M ${290 + i * 10} -410 C ${280 + 20 * sn(t + i)} ${-450 - ph * 60} ${310 - 20 * sn(t * 1.2 + i)} ${-490 - ph * 80} ${296 + 14 * sn(t * 0.8 + i)} ${-540 - ph * 110}`} stroke="#f0dcc0" strokeWidth={5} fill="none" opacity={uap * 0.3 * (1 - ph)} strokeLinecap="round" />; })}
  {/* teko blirik */}
  <path d="M 340 -330 C 330 -420 420 -420 410 -330 Z" fill={c} /><path d="M 410 -380 L 446 -414" stroke={c} strokeWidth={10} /><rect x={360} y={-430} width={30} height={14} fill={c} />
  {/* tudung saji terbuka di samping */}
  <path d="M -250 -330 C -250 -340 -240 -350 -230 -352" fill="none" />
  <g transform="translate(-180 -600) rotate(-20)"><path d="M -110 0 C -100 -110 100 -110 110 0 Z" fill={c} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-100 + i * 33} -6 L ${-60 + i * 20} -84`} stroke={sorot} strokeOpacity={0.12} strokeWidth={2} />)}</g>
</g>);

/** Bayi dibedong jarik tidur di amben di balik kelambu tersingkap; napas pelan mengangkat dada */
export const BayiAmben: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; sorot?: string }> = ({ x, y, s = 1, t, c = HITAM, sorot = '#ffcf8a' }) => { const n = 4 * sn(t * 2.1);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* amben bambu */}
    <rect x={-460} y={-220} width={920} height={34} fill={c} />{[-440, 440, -150, 150].map((k) => <rect key={k} x={k - 12} y={-190} width={24} height={190} fill={c} />)}
    {/* kasur dan bantal */}
    <path d="M -440 -220 C -440 -260 440 -260 440 -220 Z" fill={c} />
    <path d="M 160 -250 C 160 -300 330 -300 330 -250 Z" fill={c} />
    {/* bayi: bedong lonjong, kepala bulat bertopi rajut, tangan mungil */}
    <g transform={`translate(30 ${-262 - n * 0.3})`}>
      <path d={`M -170 0 C -190 ${-70 - n} 80 ${-80 - n} 130 -40 C 150 -20 140 6 120 6 Z`} fill={c} />
      <path d={`M -150 -20 C -60 ${-54 - n} 40 ${-56 - n} 110 -30`} stroke={sorot} strokeOpacity={0.18} strokeWidth={3} fill="none" />
      <circle cx={170} cy={-44} r={52} fill={c} /><path d="M 118 -60 C 130 -112 210 -116 222 -64 Z" fill={c} />
      <path d="M 214 -40 C 228 -36 226 -24 214 -22" stroke={sorot} strokeOpacity={0.4} strokeWidth={3} fill="none" />
      <path d={`M 120 -12 C 104 ${-30 - n} 90 -20 96 -6`} stroke={c} strokeWidth={14} strokeLinecap="round" fill="none" />
    </g>
    {/* kelambu: kain tipis tersingkap ke tiang, bergoyang */}
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${-440 + i * 30} -900 C ${-420 + i * 24 + 10 * sn(t * 0.7 + i)} -600 ${-460 + i * 18 + 14 * sn(t * 0.6 + i)} -400 ${-470 + i * 10} -260`} stroke="#d8c0a0" strokeOpacity={0.12} strokeWidth={22} fill="none" />)}
    <rect x={-470} y={-920} width={20} height={720} fill={c} /><rect x={-470} y={-920} width={940} height={16} fill={c} /><rect x={450} y={-920} width={20} height={720} fill={c} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${300 + i * 40} -900 C ${320 + i * 34 + 8 * sn(t * 0.8 + i)} -600 ${330 + i * 30} -420 ${360 + i * 30} -260`} stroke="#d8c0a0" strokeOpacity={0.1} strokeWidth={26} fill="none" />)}
  </g>); };

/** Kepala bayi tidur ukuran dekat (profil): pipi tembam, mata terpejam, bibir mungil bergerak, topi rajut, napas */
export const BayiDekat: React.FC<{ x: number; y: number; s?: number; t: number; sorot?: string }> = ({ x, y, s = 1, t, sorot = '#ffcf8a' }) => { const n = 6 * sn(t * 2.1), bib = 2 * Math.max(0, sn(t * 3.1));
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -700 200 C -500 ${40 - n} 0 ${40 - n} 200 120 L 260 400 L -700 400 Z`} fill={HITAM} />
    <path d={`M -680 190 C -480 ${30 - n} -40 ${30 - n} 170 110`} stroke={sorot} strokeOpacity={0.3} strokeWidth={5} fill="none" />
    <g transform={`translate(260 ${-40 - n * 0.4})`}>
      <path d={`M -200 60 C -220 -160 -40 -260 90 -200 C 160 -170 190 -110 196 -60 C 206 -40 220 -20 214 0 C 230 20 220 40 206 46 C 214 ${60 + bib} 208 ${74 + bib} 196 ${80 + bib} C 190 120 150 150 100 160 C 40 170 -100 160 -200 60 Z`} fill={HITAM} />
      <path d="M -200 40 C -230 -200 -30 -300 110 -190 L 80 -150 C -20 -220 -150 -170 -170 40 Z" fill={HITAM} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-180 + i * 40} ${-150 - i * 10} L ${-150 + i * 40} ${-120 - i * 10}`} stroke={sorot} strokeOpacity={0.08} strokeWidth={3} />)}
      <path d="M 196 -60 C 206 -40 220 -20 214 0 C 230 20 220 40 206 46 C 214 60 208 74 196 80" stroke={sorot} strokeOpacity={0.7} strokeWidth={4} fill="none" />
      <path d="M 120 -54 C 136 -44 152 -44 164 -54" stroke={sorot} strokeOpacity={0.5} strokeWidth={3} fill="none" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${130 + i * 12} -48 l ${2} 10`} stroke={sorot} strokeOpacity={0.35} strokeWidth={2} />)}
    </g>
  </g>); };

/** Tangan kurus berkuku panjang mengetuk pintu dari luar: ruas jari, buku jari menonjol, kulit keriput; ketuk = fase */
export const TanganKetuk: React.FC<{ x: number; y: number; s?: number; t: number; ketuk?: number; c?: string; sorot?: string }> = ({ x, y, s = 1, t, ketuk = 0, c = '#0b0605', sorot = '#9ab0c8' }) => {
  const kk = Math.pow(Math.max(0, sn(ketuk * Math.PI * 2)), 3), maju = 40 * kk;
  const jari = (i: number) => { const by = -30 + i * 46, L = [150, 172, 160, 130][i], a1 = 1.6, a2 = 1.9;
    const p0 = [maju + 60, by], p1 = [p0[0] + Math.cos(a1 - 1.6) * L * 0.5, p0[1] + Math.sin(a1 - 0.2) * L * 0.42], p2 = [p1[0] - 30, p1[1] + L * 0.3], p3 = [p2[0] - 34, p2[1] + L * 0.24 * Math.sin(a2)];
    return <g key={i}><path d={`M ${p0[0]} ${p0[1]} L ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]} L ${p3[0]} ${p3[1]}`} stroke={c} strokeWidth={30 - i * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M ${p3[0]} ${p3[1]} l -24 6`} stroke="#2a2018" strokeWidth={9} strokeLinecap="round" />
      <path d={`M ${p0[0] + 8} ${p0[1] - 12} L ${p1[0] + 10} ${p1[1] - 6}`} stroke={sorot} strokeOpacity={0.35} strokeWidth={3} />
      {[0, 1].map((q) => <path key={q} d={`M ${p1[0] + 4} ${p1[1] - 10 + q * 6} l 10 6`} stroke={sorot} strokeOpacity={0.25} strokeWidth={2} />)}</g>; };
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -700 -60 C -400 -80 -160 -70 ${maju + 20} -70 L ${maju + 80} 130 C -150 110 -400 120 -700 150 Z`} fill={c} />
    <path d={`M -700 -60 C -400 -80 -160 -70 ${maju + 20} -70`} stroke={sorot} strokeOpacity={0.3} strokeWidth={4} fill="none" />
    {[0, 1, 2, 3].map(jari)}
    <path d={`M ${maju + 40} 100 C ${maju + 90} 140 ${maju + 110} 190 ${maju + 80} 230`} stroke={c} strokeWidth={28} strokeLinecap="round" fill="none" />
    {/* urat di punggung tangan */}
    <path d={`M -300 -40 C -200 -50 -100 -30 ${maju} -20 M -260 20 C -160 10 -80 30 ${maju} 40`} stroke={sorot} strokeOpacity={0.15} strokeWidth={3} fill="none" />
  </g>);
};

/** Sepasang sandal jepit dan kain kafan terlipat rapi di lantai papan pos ronda */
export const SandalKafan: React.FC<{ x: number; y: number; s?: number; t: number; sorot?: string; c?: string }> = ({ x, y, s = 1, t, sorot = '#ffcf8a', c = '#070302' }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  {/* lantai papan perspektif */}
  {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-700 + i * 160} 260 L ${-160 + i * 40} -260`} stroke="#000" strokeOpacity={0.5} strokeWidth={6} />)}
  {/* kain kafan terlipat: tumpukan tiga lipatan, tepi tersorot, tali pocong melingkar */}
  <g transform="translate(140 -10)">
    <path d="M -230 40 L -190 -40 L 230 -40 L 270 40 Z" fill="#b8ac98" /><path d="M -230 40 L 270 40 L 270 60 L -230 60 Z" fill="#7a6e5e" />
    <path d="M -210 -40 L -176 -100 L 214 -100 L 230 -40 Z" fill="#c8bca8" /><path d="M -190 -100 L -160 -150 L 196 -150 L 214 -100 Z" fill="#d4c8b4" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-180 + i * 10} ${-60 - i * 46} L ${220 - i * 8} ${-60 - i * 46}`} stroke="#8a7e6c" strokeWidth={3} />)}
    <path d="M 60 -150 C 30 -190 110 -200 100 -150 M 100 -150 C 140 -120 120 -60 90 -40" stroke="#9a8e7a" strokeWidth={5} fill="none" />
    <path d="M -230 60 L 270 60" stroke="#000" strokeOpacity={0.6} strokeWidth={8} />
  </g>
  {/* sandal jepit sepasang, satu terbalik */}
  <g transform="translate(-330 120) rotate(-8)"><path d="M -60 0 C -70 -150 70 -150 60 0 C 64 60 -64 60 -60 0 Z" fill={c} transform="scale(1 0.5)" /><path d="M 0 -50 L -40 -10 M 0 -50 L 40 -10" stroke="#3a2a1e" strokeWidth={6} /></g>
  <g transform="translate(-190 90) rotate(14)"><path d="M -60 0 C -70 -150 70 -150 60 0 C 64 60 -64 60 -60 0 Z" fill={c} transform="scale(1 0.5)" /><path d="M -50 -6 L 50 -6" stroke={sorot} strokeOpacity={0.3} strokeWidth={3} /></g>
</g>);

/** Jam dinding bandul tua: badan kayu, kaca bulat, angka romawi, jarum pada jam dua belas, bandul berayun, tersorot teplok */
export const JamDinding: React.FC<{ x: number; y: number; s?: number; t: number; jam?: number; sorot?: string }> = ({ x, y, s = 1, t, jam = 12, sorot = '#ffb468' }) => { const ay = 14 * sn(t * Math.PI), angkaR = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  const mnt = (jam % 1) * 360, jm = ((Math.floor(jam) % 12) / 12) * 360 + mnt / 12;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -230 -560 L 0 -680 L 230 -560 L 230 560 L -230 560 Z" fill="#140a06" /><path d="M -230 -560 L 0 -680 L 230 -560" stroke={sorot} strokeOpacity={0.35} strokeWidth={4} fill="none" />
    <circle cx={0} cy={-330} r={190} fill="#d8c8a8" /><circle cx={0} cy={-330} r={190} fill="none" stroke="#0a0503" strokeWidth={18} />
    {angkaR.map((a, i) => { const r2 = ((i / 12) * 360 - 90) * Math.PI / 180; return <text key={i} x={Math.cos(r2) * 145} y={-330 + Math.sin(r2) * 145 + 10} textAnchor="middle" fontFamily="SE" fontSize={i === 0 ? 34 : 26} fill="#1a100a">{a}</text>; })}
    <path d={`M 0 -330 L ${Math.sin((jm * Math.PI) / 180) * 95} ${-330 - Math.cos((jm * Math.PI) / 180) * 95}`} stroke="#0a0503" strokeWidth={12} strokeLinecap="round" />
    <path d={`M 0 -330 L ${Math.sin((mnt * Math.PI) / 180) * 150} ${-330 - Math.cos((mnt * Math.PI) / 180) * 150}`} stroke="#0a0503" strokeWidth={7} strokeLinecap="round" />
    <circle cx={0} cy={-330} r={12} fill="#0a0503" />
    <rect x={-150} y={-80} width={300} height={560} fill="#060302" /><rect x={-150} y={-80} width={300} height={560} fill="none" stroke="#2a1a10" strokeWidth={8} />
    <g transform={`rotate(${ay} 0 -60)`}><path d="M -4 -60 L -4 300 L 4 300 L 4 -60 Z" fill="#8a6a3a" /><circle cx={0} cy={330} r={56} fill="#b08a48" /><circle cx={-14} cy={316} r={16} fill="#ffe0a0" opacity={0.6} /></g>
    {/* pantulan kaca miring */}
    <path d="M -120 -460 C -60 -500 20 -500 60 -470" stroke="#fff" strokeOpacity={0.2} strokeWidth={10} fill="none" />
  </g>); };

/** Kentongan besar dekat: kayu nangka berlubang tergantung tali ijuk, pemukul kayu memukul sendiri; debu jatuh tiap pukulan */
export const KentonganDekat: React.FC<{ x: number; y: number; s?: number; t: number; pukul?: number; c?: string; sorot?: string }> = ({ x, y, s = 1, t, pukul = 0, c = HITAM, sorot = '#ffb468' }) => {
  const kn = Math.pow(Math.max(0, sn(pukul * Math.PI * 2 - 1.2)), 8), ayun = -50 * (1 - kn) + 4 * sn(t * 3), gtr = kn * 6 * sn(t * 60);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 -900 L -20 -560 M 40 -900 L 20 -560" stroke={c} strokeWidth={10} />
    <g transform={`translate(${gtr} 0) rotate(${gtr * 0.3} 0 -560)`}>
      <path d="M -120 -560 C -150 -400 -150 300 -120 420 C -60 470 60 470 120 420 C 150 300 150 -400 120 -560 C 60 -600 -60 -600 -120 -560 Z" fill={c} />
      <path d="M -20 -380 C -34 -200 -34 120 -20 250 C -10 270 10 270 20 250 C 34 120 34 -200 20 -380 C 10 -400 -10 -400 -20 -380 Z" fill="#000" />
      <path d="M 120 -560 C 150 -400 150 300 120 420" stroke={sorot} strokeOpacity={0.6} strokeWidth={6} fill="none" />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${60 + (i % 3) * 18} ${-480 + i * 120} C ${70 + (i % 3) * 18} ${-440 + i * 120} ${66 + (i % 3) * 18} ${-410 + i * 120} ${58 + (i % 3) * 18} ${-380 + i * 120}`} stroke={sorot} strokeOpacity={0.15} strokeWidth={3} fill="none" />)}
    </g>
    {/* pemukul tergantung tali, berayun dan menghantam */}
    <g transform={`rotate(${ayun} 300 -900)`}><path d="M 300 -900 L 300 -300" stroke={c} strokeWidth={5} /><rect x={284} y={-310} width={32} height={260} rx={14} fill={c} /><path d="M 316 -300 L 316 -60" stroke={sorot} strokeOpacity={0.4} strokeWidth={3} /></g>
    {/* debu jatuh */}
    {Array.from({ length: 14 }, (_, i) => { const ph = ((t * 0.6 + R(i, 3)) % 1); return <circle key={i} cx={(R(i, 1) - 0.5) * 300 + 10 * sn(t + i)} cy={-560 + ph * 900} r={1.5 + R(i, 2) * 2} fill="#e8c890" opacity={(1 - ph) * 0.5 * (0.3 + kn)} />; })}
  </g>);
};

export { Api, Cahaya, cl, pth };
