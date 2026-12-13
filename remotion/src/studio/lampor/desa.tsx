import React from 'react';
import { R, sn, cl, mix, uid, HITAM, PalL, Api, Teplok, Obor, Cahaya, Lapis, W, H } from './alat';
// Dunia Desa Karangrejo: langit, gunung, pohon, rumah limasan Jawa, sawah, jalan kampung, pos ronda, kentongan,
// keranda, lincak. Semua baru untuk "Lampor". (x, y) = tengah bawah, s = skala, c = warna siluet, t = detik.

/** langit bergradasi, matahari atau bulan (cakram berpendar, bukan wajah), awan tipis memanjang bergeser pelan, bintang redup */
export const LangitL: React.FC<{ pal: PalL; t: number; sumber?: [number, number] | null; r?: number; bulan?: boolean; awan?: number; bintang?: number }> = ({ pal, t, sumber = [540, 980], r = 60, bulan = false, awan = 1, bintang = 0 }) => {
  const id = uid(), L = pal.langit;
  return (<g>
    <defs><linearGradient id={id + 'g'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={L[0]} /><stop offset="0.38" stopColor={L[1]} /><stop offset="0.62" stopColor={L[2]} /><stop offset="0.8" stopColor={L[3]} /></linearGradient>
      <radialGradient id={id + 's'}><stop offset="0" stopColor={pal.sumber} stopOpacity={0.9} /><stop offset="0.12" stopColor={pal.sinar} stopOpacity={0.55} /><stop offset="0.45" stopColor={pal.sinar} stopOpacity={0.15} /><stop offset="1" stopColor={pal.sinar} stopOpacity={0} /></radialGradient>
      <filter id={id + 'a'} filterUnits="userSpaceOnUse" x={-400} y={0} width={1880} height={1400}><feGaussianBlur stdDeviation="9" /></filter></defs>
    <rect width={W} height={H} fill={`url(#${id}g)`} />
    {Array.from({ length: Math.round(60 * bintang) }, (_, i) => <circle key={i} cx={R(i, 41) * W} cy={R(i, 42) * 700} r={0.8 + R(i, 43) * 1.4} fill="#f6dcb0" opacity={(0.25 + 0.5 * R(i, 44)) * (0.7 + 0.3 * sn(t * (1 + R(i, 45) * 2) + i))} />)}
    {sumber && <circle cx={sumber[0]} cy={sumber[1]} r={r * 9} fill={`url(#${id}s)`} />}
    {sumber && <circle cx={sumber[0]} cy={sumber[1]} r={r} fill={pal.sumber} opacity={bulan ? 0.85 : 1} />}
    {sumber && bulan && <g opacity={0.18}><circle cx={sumber[0] - r * 0.3} cy={sumber[1] - r * 0.2} r={r * 0.22} fill="#8a6a4a" /><circle cx={sumber[0] + r * 0.35} cy={sumber[1] + r * 0.25} r={r * 0.16} fill="#8a6a4a" /><circle cx={sumber[0] + r * 0.1} cy={sumber[1] - r * 0.45} r={r * 0.1} fill="#8a6a4a" /></g>}
    <g filter={`url(#${id}a)`} opacity={0.75 * awan}>
      {Array.from({ length: 7 }, (_, i) => { const y = 380 + i * 95 + R(i, 3) * 40, x = ((R(i, 4) * 1600 + t * (4 + i * 1.5)) % 1800) - 400, w = 380 + R(i, 5) * 520;
        return <path key={i} d={`M ${x} ${y} C ${x + w * 0.3} ${y - 22} ${x + w * 0.7} ${y - 18} ${x + w} ${y} C ${x + w * 0.7} ${y + 12} ${x + w * 0.3} ${y + 14} ${x} ${y} Z`} fill={i % 2 ? L[1] : L[0]} opacity={0.6} />; })}
    </g>
  </g>);
};

/** pegunungan: kerucut gunung berapi jauh dengan punggung bergerigi pohon */
export const Gunung: React.FC<{ y: number; c: string; seed?: number; puncak?: number; tinggi?: number; t?: number }> = ({ y, c, seed = 1, puncak = 700, tinggi = 420 }) => {
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) { const x = -60 + i * 20, d = Math.abs(x - puncak) / 620, base = tinggi * Math.max(0.12, 1 - Math.pow(d, 0.8)), g = (R(i, seed) - 0.5) * 10 + (d > 0.15 ? 6 * sn(i * 1.7 + seed) : 0); pts.push(`${x} ${y - base - g}`); }
  return <path d={`M -60 ${y + 400} L ${pts.join(' L ')} L 1140 ${y + 400} Z`} fill={c} />;
};

/** deret pucuk pohon rimbun (mangga, sawo, beringin) sebagai satu lapis, tepi daun bergetar pelan */
export const Rimbun: React.FC<{ y: number; c: string; t: number; seed?: number; x0?: number; x1?: number; tinggi?: number; n?: number }> = ({ y, c, t, seed = 1, x0 = -100, x1 = 1180, tinggi = 160, n = 9 }) => (<g>
  {Array.from({ length: n }, (_, i) => { const x = mix(x0, x1, (i + R(i, seed) * 0.6) / n), h = tinggi * (0.6 + R(i, seed + 1) * 0.7), w = h * (0.7 + R(i, seed + 2) * 0.5), sw = 3 * sn(t * 0.7 + i);
    const bl: string[] = []; for (let k = 0; k <= 14; k++) { const a = Math.PI + (k / 14) * Math.PI, rr = 1 + 0.12 * sn(k * 2.3 + i) + 0.05 * sn(t * 1.3 + k + i); bl.push(`${x + Math.cos(a) * w * rr + sw * (k / 14)} ${y - h * 0.45 + Math.sin(a) * h * 0.6 * rr}`); }
    return <g key={i}><path d={`M ${x - w} ${y} L ${bl.join(' L ')} L ${x + w} ${y} Z`} fill={c} /><rect x={x - 8} y={y - h * 0.3} width={16} height={h * 0.3 + 10} fill={c} /></g>; })}
  <rect x={x0 - 200} y={y - 4} width={x1 - x0 + 400} height={60} fill={c} />
</g>);

/** pohon nyiur baru: batang melengkung bercincin, pelepah panjang menjuntai, bergoyang angin */
export const Nyiur: React.FC<{ x: number; y: number; s?: number; c: string; t: number; condong?: number; seed?: number; angin?: number }> = ({ x, y, s = 1, c, t, condong = 0, seed = 0, angin = 1 }) => {
  const sw = (4 * sn(t * 0.7 + seed) + 2 * sn(t * 1.6 + seed)) * angin, top: [number, number] = [condong * 14 + sw, -820];
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -16 0 C -10 -300 ${top[0] * 0.5 - 8} -620 ${top[0] - 7} ${top[1]} L ${top[0] + 7} ${top[1]} C ${top[0] * 0.5 + 8} -620 12 -300 16 0 Z`} fill={c} />
    {Array.from({ length: 11 }, (_, i) => { const a = -170 + i * 34 + 5 * sn(t * 0.9 + i + seed) * angin, rad = (a * Math.PI) / 180, L = 300 + R(i, seed + 3) * 90, dx = Math.cos(rad) * L, dy = Math.sin(rad) * L * 0.55 + L * 0.42;
      const ex = top[0] + dx, ey = top[1] + dy, mxp = top[0] + dx * 0.5, myp = top[1] + dy * 0.2 - 50;
      const daun: React.ReactNode[] = []; for (let k = 1; k < 9; k++) { const u = k / 9, px = (1 - u) ** 2 * top[0] + 2 * u * (1 - u) * mxp + u * u * ex, py = (1 - u) ** 2 * top[1] + 2 * u * (1 - u) * myp + u * u * ey, ll = 70 * (1 - u * 0.6);
        daun.push(<path key={k} d={`M ${px} ${py} l ${-ll * 0.25} ${ll * 0.9} M ${px} ${py} l ${ll * 0.3} ${ll * 0.85}`} stroke={c} strokeWidth={5} />); }
      return <g key={i}><path d={`M ${top[0]} ${top[1]} Q ${mxp} ${myp} ${ex} ${ey}`} stroke={c} strokeWidth={9} fill="none" />{daun}</g>; })}
    {[0, 1, 2].map((i) => <circle key={i} cx={top[0] - 14 + i * 14} cy={top[1] + 22} r={14} fill={c} />)}
  </g>);
};

/** rumpun pisang dengan daun sobek bergoyang */
export const Pisang: React.FC<{ x: number; y: number; s?: number; c: string; t: number; seed?: number }> = ({ x, y, s = 1, c, t, seed = 0 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  {[-30, 10, 40].map((bx, j) => <path key={j} d={`M ${bx - 14} 0 L ${bx - 10} ${-300 - j * 40} L ${bx + 10} ${-300 - j * 40} L ${bx + 14} 0 Z`} fill={c} />)}
  {Array.from({ length: 8 }, (_, i) => { const a = -150 + i * 40 + 6 * sn(t * 0.8 + i + seed), r2 = (a * Math.PI) / 180, L = 260 + R(i, seed) * 80, bx = -30 + (i % 3) * 35, by = -300 - (i % 3) * 40;
    const ex = bx + Math.cos(r2) * L, ey = by + Math.sin(r2) * L * 0.6 + 60, nx = -Math.sin(r2) * 50, ny = Math.cos(r2) * 30;
    const sob = Array.from({ length: 5 }, (_, k) => { const u = 0.25 + k * 0.15; return `${bx + (ex - bx) * u + nx * (0.9 + 0.2 * R(k, i))} ${by + (ey - by) * u - 30 + ny}`; });
    return <path key={i} d={`M ${bx} ${by} Q ${(bx + ex) / 2} ${(by + ey) / 2 - 70} ${ex} ${ey} L ${sob.reverse().join(' L ')} Z`} fill={c} />; })}
</g>);

/** Rumah limasan Jawa: atap limasan bergenteng, dinding papan/gebyok, pintu kayu dua daun di tengah, dua jendela, emper bertiang.
 *  lampu: jendela menyala (0..1), pintu: 0 tertutup .. 1 terbuka (cahaya dalam), teplok emper menyala bila teplok */
export const RumahLimasan: React.FC<{ x: number; y: number; s?: number; c: string; t: number; lampu?: number; pintu?: number; teplok?: boolean; seed?: number; balik?: boolean; kilau?: string; garis?: string }> = ({ x, y, s = 1, c, t, lampu = 0, pintu = 0, teplok = false, seed = 0, balik = false, kilau = '#ffb060', garis }) => {
  const gr = garis ?? '#000';
  return (<g transform={`translate(${x} ${y}) scale(${balik ? -s : s} ${s})`}>
    {/* atap limasan: brunjung tinggi di tengah lalu penanggap melebar, ujung bubungan dengan hiasan kecil */}
    <path d="M -380 -330 L -150 -560 L 150 -560 L 380 -330 L 440 -300 L -440 -300 Z" fill={c} />
    <path d="M -150 -560 L -142 -586 L 142 -586 L 150 -560 Z" fill={c} /><path d="M -150 -586 l -10 -26 l 22 14 Z M 150 -586 l 10 -26 l -22 14 Z" fill={c} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-410 + i * 6} ${-312 - i * 27} L ${410 - i * 6} ${-312 - i * 27}`} stroke={gr} strokeOpacity={0.25} strokeWidth={2} />)}
    {/* emper: atap teras dan tiang */}
    <path d="M -440 -300 L 440 -300 L 470 -250 L -470 -250 Z" fill={c} />
    {[-400, -140, 140, 400].map((tx) => <rect key={tx} x={tx - 9} y={-252} width={18} height={252} fill={c} />)}
    {/* dinding */}
    <rect x={-330} y={-250} width={660} height={250} fill={c} />
    {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M ${-330 + i * 55} -250 L ${-330 + i * 55} 0`} stroke={gr} strokeOpacity={0.22} strokeWidth={2} />)}
    {/* jendela kiri kanan: kisi kayu, cahaya teplok dari dalam */}
    {[-215, 215].map((jx, k) => <g key={jx}><rect x={jx - 48} y={-200} width={96} height={100} fill={kilau} opacity={lampu * (0.75 + 0.15 * sn(t * 6 + k + seed))} />
      {[0, 1, 2, 3].map((q) => <rect key={q} x={jx - 48 + q * 30} y={-200} width={6} height={100} fill={c} />)}<rect x={jx - 54} y={-206} width={108} height={8} fill={c} /><rect x={jx - 54} y={-104} width={108} height={8} fill={c} /></g>)}
    {/* pintu dua daun */}
    <rect x={-70} y={-220} width={140} height={220} fill={kilau} opacity={pintu * 0.85} />
    <path d={`M -70 -220 L ${-70 + 70 * (1 - pintu)} ${-220 - 8 * pintu} L ${-70 + 70 * (1 - pintu)} ${8 * pintu} L -70 0 Z`} fill={c} />
    <path d={`M 70 -220 L ${70 - 70 * (1 - pintu)} ${-220 - 8 * pintu} L ${70 - 70 * (1 - pintu)} ${8 * pintu} L 70 0 Z`} fill={c} />
    <path d="M -80 -232 L 80 -232" stroke={c} strokeWidth={14} />
    {/* umpak dan bancik */}
    <rect x={-470} y={-6} width={940} height={14} fill={c} />
    {teplok && <g><Teplok x={-170} y={-150} s={0.6} t={t} seed={seed} c={c} /><Cahaya x={-170} y={-180} r={260} t={t} seed={seed} /></g>}
  </g>);
};

/** pagar bambu rendah (kayu runcing dan dua palang) */
export const PagarBambu: React.FC<{ x0: number; x1: number; y: number; c: string; s?: number; seed?: number; rusak?: number }> = ({ x0, x1, y, c, s = 1, seed = 1, rusak = 0 }) => { const n = Math.max(2, Math.round((x1 - x0) / (34 * s)));
  return (<g>{Array.from({ length: n }, (_, i) => { const x = mix(x0, x1, i / (n - 1)), h = (120 + R(i, seed) * 26) * s, mi = rusak * (R(i, seed + 2) - 0.5) * 20;
    return <path key={i} d={`M ${x - 6 * s} ${y} L ${x - 6 * s + mi} ${y - h} L ${x + mi} ${y - h - 14 * s} L ${x + 6 * s + mi} ${y - h} L ${x + 6 * s} ${y} Z`} fill={c} />; })}
    <path d={`M ${x0} ${y - 40 * s} L ${x1} ${y - 44 * s} M ${x0} ${y - 92 * s} L ${x1} ${y - 96 * s}`} stroke={c} strokeWidth={8 * s} /></g>); };

/** sawah berair memantulkan langit, rumpun padi muda berbaris menyempit ke kejauhan */
export const SawahL: React.FC<{ pal: PalL; y0: number; y1: number; t: number; seed?: number; pantul?: number }> = ({ pal, y0, y1, t, seed = 2, pantul = 1 }) => {
  const id = uid(), rows = 13;
  return (<g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.air} stopOpacity={0.85 * pantul} /><stop offset="1" stopColor={pal.lapis[2]} /></linearGradient></defs>
    <rect y={y0} width={W} height={y1 - y0} fill={`url(#${id})`} />
    {Array.from({ length: rows }, (_, r) => { const u = r / rows, yy = y0 + (y1 - y0) * Math.pow(u, 1.6), sz = 2 + 16 * Math.pow(u, 1.6), gap = 14 + 70 * Math.pow(u, 1.5);
      return <g key={r}>{Array.from({ length: Math.ceil(W / gap) + 2 }, (_, i) => { const xx = i * gap - ((r * 13 + seed * 7) % gap), sw = 2 * sn(t * 1.2 + i * 0.6 + r);
        return <path key={i} d={`M ${xx - sz * 0.4} ${yy} L ${xx + sw - sz * 0.15} ${yy - sz * 1.4} L ${xx} ${yy - sz * 0.4} L ${xx + sw + sz * 0.2} ${yy - sz * 1.5} L ${xx + sz * 0.4} ${yy} Z`} fill={pal.lapis[2]} />; })}
        <path d={`M 0 ${yy + 2} L ${W} ${yy + 2}`} stroke={pal.air} strokeOpacity={0.25 * pantul * (1 - u)} strokeWidth={1 + u * 2} /></g>; })}
  </g>);
};

/** pematang lurus melintang dengan rumput tepi */
export const PematangL: React.FC<{ y: number; c: string; t: number; tebal?: number; seed?: number }> = ({ y, c, t, tebal = 26, seed = 3 }) => (<g>
  <path d={`M -20 ${y - tebal * 0.5} C 300 ${y - tebal * 0.7} 700 ${y - tebal * 0.4} 1100 ${y - tebal * 0.6} L 1100 ${y + tebal} L -20 ${y + tebal} Z`} fill={c} />
  {Array.from({ length: 60 }, (_, i) => { const x = i * 18 + R(i, seed) * 10, h = 10 + R(i, seed + 1) * 22, sw = 3 * sn(t * 1.1 + i * 0.4); return <path key={i} d={`M ${x - 3} ${y - tebal * 0.45} L ${x + sw} ${y - tebal * 0.45 - h} L ${x + 3} ${y - tebal * 0.45} Z`} fill={c} />; })}
</g>);

/** jalan kampung tanah yang menyempit ke titik hilang (vx), bekas roda dan genangan memantulkan cahaya */
export const JalanKampung: React.FC<{ y0: number; y1: number; vx?: number; c: string; terang?: string; t: number; lebar?: number; genangan?: number }> = ({ y0, y1, vx = 540, c, terang = '#ff9a50', t, lebar = 1300, genangan = 1 }) => {
  const id = uid();
  return (<g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={terang} stopOpacity={0.35} /><stop offset="0.3" stopColor={c} stopOpacity={1} /><stop offset="1" stopColor={c} /></linearGradient></defs>
    <path d={`M ${vx - 30} ${y0} L ${vx + 30} ${y0} L ${vx + lebar / 2} ${y1} L ${vx - lebar / 2} ${y1} Z`} fill={`url(#${id})`} />
    {[-0.22, 0.22].map((k, i) => <path key={i} d={`M ${vx + k * 60} ${y0} L ${vx + k * lebar} ${y1}`} stroke="#000" strokeOpacity={0.25} strokeWidth={10} />)}
    {genangan > 0 && [0, 1, 2].map((i) => { const u = 0.3 + i * 0.25, yy = y0 + (y1 - y0) * u, xx = vx + (R(i, 5) - 0.5) * lebar * u * 0.7, rw = 30 + 140 * u;
      return <g key={i}><ellipse cx={xx} cy={yy} rx={rw} ry={rw * 0.16} fill="#000" opacity={0.35} /><ellipse cx={xx} cy={yy - 2} rx={rw * 0.8} ry={rw * 0.08} fill={terang} opacity={genangan * (0.25 + 0.06 * sn(t * 2 + i))} /></g>; })}
  </g>);
};

/** Pos ronda (gardu kayu): lantai papan panggung, empat tiang, atap seng pelana, kentongan tergantung di tiang depan,
 *  teplok tergantung di bawah atap. lampu = nyala teplok (0 padam) */
export const PosRonda: React.FC<{ x: number; y: number; s?: number; c: string; t: number; lampu?: number; kentongan?: number; balik?: boolean; isi?: React.ReactNode; kilau?: string }> = ({ x, y, s = 1, c, t, lampu = 1, kentongan = 0, balik = false, isi, kilau = '#ffb060' }) => {
  const ay = 4 * sn(t * 0.9) + kentongan * 10 * sn(t * 9);
  return (<g transform={`translate(${x} ${y}) scale(${balik ? -s : s} ${s})`}>
    {/* atap pelana seng, sedikit melengkung, tepi bergelombang */}
    <path d="M -300 -560 L 0 -690 L 300 -560 L 290 -540 L 0 -666 L -290 -540 Z" fill={c} />
    <path d="M -320 -548 L 320 -548 L 300 -528 L -300 -528 Z" fill={c} />
    {/* tiang */}
    {[-260, 260].map((tx) => <rect key={tx} x={tx - 12} y={-540} width={24} height={540} fill={c} />)}
    {[-200, 200].map((tx) => <rect key={tx} x={tx - 8} y={-520} width={16} height={520} fill={c} opacity={0.85} />)}
    {/* lantai papan panggung dan kolong */}
    <rect x={-300} y={-232} width={600} height={30} fill={c} />
    <path d="M -280 -202 L -280 0 M 280 -202 L 280 0 M -280 -110 L 280 -120" stroke={c} strokeWidth={14} />
    {/* sandaran dan papan nama kosong */}
    <rect x={-260} y={-330} width={520} height={12} fill={c} />
    <rect x={-120} y={-610} width={240} height={46} fill={c} />
    {/* teplok tergantung pada kawat dari kuda-kuda */}
    <path d={`M 40 -560 L ${40 + ay * 0.3} -440`} stroke={c} strokeWidth={3} />
    <g transform={`translate(${40 + ay * 0.3} -380) rotate(${ay * 0.4})`}><Teplok x={0} y={0} s={0.55} t={t} seed={3} padam={1 - lampu} c={c} pantul={false} /></g>
    {/* kentongan: batang kayu berlubang memanjang, tergantung tali di tiang kanan, pemukul di sampingnya */}
    <g transform={`translate(${284} -470) rotate(${ay * 0.6})`}><path d="M 0 0 L 0 40" stroke={c} strokeWidth={4} /><rect x={-20} y={40} width={40} height={190} rx={18} fill={c} /><rect x={-4} y={70} width={8} height={130} rx={4} fill="#000" opacity={0.5} /></g>
    <path d={`M 250 -470 L ${236 + ay} -340`} stroke={c} strokeWidth={6} />
    {isi}
    {lampu > 0 && <Cahaya x={40} y={-410} r={420} t={t} seed={3} op={lampu} c={kilau} />}
  </g>);
};

/** Keranda jenazah: rangka kayu persegi panjang, tutup melengkung berkain gelap dengan rumbai, dua batang pikul di bawah.
 *  Dilihat dari samping. tutup = 0..1 kain tersingkap di ujung depan (gelap di dalam) */
export const Keranda: React.FC<{ x: number; y: number; s?: number; c: string; t: number; rot?: number; singkap?: number; pikul?: boolean; kilau?: string }> = ({ x, y, s = 1, c, t, rot = 0, singkap = 0, pikul = true, kilau = '#ff9a50' }) => {
  const rb = Array.from({ length: 22 }, (_, i) => { const xx = -290 + i * 27.6, sw = 4 * sn(t * 1.3 + i * 0.7); return <path key={i} d={`M ${xx} -60 L ${xx + sw} -18 L ${xx + 6 + sw} -18 L ${xx + 6} -60 Z`} fill={c} />; });
  return (<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {pikul && <path d="M -470 0 L 470 0" stroke={c} strokeWidth={20} strokeLinecap="round" />}
    <rect x={-300} y={-70} width={600} height={56} fill={c} />
    {[-290, 290].map((k) => <rect key={k} x={k - 12} y={-20} width={24} height={20} fill={c} />)}
    {/* tutup lengkung (kubah) */}
    <path d={`M -300 -70 C -300 -250 300 -250 300 -70 Z`} fill={c} />
    {[-150, 0, 150].map((k, i) => <path key={i} d={`M ${k} -70 C ${k * 1.05} -150 ${k * 0.9} -200 ${k * 0.8} -222`} stroke="#000" strokeOpacity={0.4} strokeWidth={4} fill="none" />)}
    {rb}
    {singkap > 0 && <g><path d={`M 300 -70 C 300 -140 ${300 - 100 * singkap} -200 ${300 - 150 * singkap} -220 L ${300 - 120 * singkap} ${-60} Z`} fill="#000" /><path d={`M 300 -70 C 300 ${-140 - 30 * singkap} ${300 - 80 * singkap} ${-220} ${300 - 150 * singkap} ${-226 - 20 * singkap}`} stroke={kilau} strokeOpacity={0.45} strokeWidth={3} fill="none" /></g>}
  </g>);
};

/** Lincak: bangku bambu panjang di teras */
export const Lincak: React.FC<{ x: number; y: number; s?: number; c: string; w?: number }> = ({ x, y, s = 1, c, w = 520 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <rect x={-w / 2} y={-200} width={w} height={24} rx={8} fill={c} />
  {[-w / 2 + 20, w / 2 - 20, -w / 6, w / 6].map((k, i) => <rect key={i} x={k - 9} y={-190} width={18} height={190} fill={c} />)}
  <path d={`M ${-w / 2 + 20} -90 L ${w / 2 - 20} -90`} stroke={c} strokeWidth={10} />
  <rect x={-w / 2} y={-360} width={14} height={170} fill={c} /><rect x={-w / 2} y={-360} width={w * 0.5} height={12} fill={c} />
</g>);

/** kunang-kunang kecil melayang di kegelapan */
export const Kunang: React.FC<{ n?: number; t: number; x0?: number; x1?: number; y0?: number; y1?: number; seed?: number }> = ({ n = 10, t, x0 = 0, x1 = W, y0 = 900, y1 = 1400, seed = 1 }) => (<g>
  {Array.from({ length: n }, (_, i) => { const x = mix(x0, x1, R(i, seed)) + 30 * sn(t * 0.4 + i * 2), y = mix(y0, y1, R(i, seed + 1)) + 20 * sn(t * 0.6 + i), o = Math.max(0, sn(t * (0.8 + R(i, seed + 2)) + i * 3));
    return <circle key={i} cx={x} cy={y} r={2.4} fill="#ffd890" opacity={o * 0.8} />; })}
</g>);

/** burung pipit terbang kecil (pagi) */
export const Pipit: React.FC<{ x: number; y: number; s?: number; t: number; c: string; seed?: number }> = ({ x, y, s = 1, t, c, seed = 0 }) => { const k = sn(t * 16 + seed) * 18;
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M -24 ${-k} Q -10 -4 0 0 Q 10 -4 24 ${-k} Q 12 2 0 6 Q -12 2 -24 ${-k} Z`} fill={c} />; };

export { Api, Obor, Teplok, Cahaya, Lapis, HITAM, cl };
