import React from 'react';
import { R, sn, cl, mix, uid, HITAM, kedip, Nyala, Sinar } from './alat';
// Wajah dan benda ukuran dekat untuk "Kuburan di Belakang Rumah" (semua baru): kepala profil Pak Sastro, Wawan dan dukun,
// wajah Ibu yang bisa berubah (ubah 0..1), wajah anak di ruang bawah tanah, mata cangkul menghantam tanah, papan lantai
// berpaku diungkit linggis, tangan kecil dari celah papan, nisan papan, jabat tangan perjanjian di atas kemenyan,
// bungkusan kain kafan kecil.

/** campur dua warna hex */
export const campurW = (a: string, b: string, u: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)], v = cl(u);
  return '#' + x.map((c, i) => Math.round(mix(c, y[i], v)).toString(16).padStart(2, '0')).join('');
};

/** Kepala profil besar menghadap kanan (dir -1 = kiri). Siluet dengan garis cahaya tepi dari lampu, mata dengan kilat api,
 *  alis, kerut dan mulut terbaca lewat sorot tipis. mulut 0..1 bicara, kernyit 0..1, melotot 0..1, tunduk derajat, geleng -1..1. */
export const ProfilDekat: React.FC<{ jenis: 'sastro' | 'wawan' | 'dukun'; x: number; y: number; s?: number; t: number; dir?: 1 | -1; mulut?: number; kernyit?: number; melotot?: number; tunduk?: number; geleng?: number; sorot?: string; kuat?: number; keringat?: number; gemetar?: number }> = (p) => {
  const { jenis, x, y, s = 1, t, dir = 1, mulut = 0, kernyit = 0, melotot = 0, tunduk = 0, geleng = 0, sorot = '#ffb060', kuat = 0.85, keringat = 0, gemetar = 0 } = p;
  const id = uid(), nap = 3 * sn(t * 1.4), ss = jenis === 'sastro', ww = jenis === 'wawan', dk = jenis === 'dukun';
  const rh = mulut * (8 + 10 * Math.abs(sn(t * 10.5) * sn(t * 4.1 + 1)));
  const gt = gemetar * 2.2 * sn(t * 37);
  // garis muka: ubun -> dahi -> alis -> hidung -> bibir atas -> bibir bawah -> dagu -> rahang -> leher
  const hd = ss ? 1.1 : dk ? 1.2 : 0.95, dg = ww ? -8 : 0;
  const muka = `M -40 -340 C 70 -344 150 -300 172 -230 C 182 -196 180 -168 ${176 + kernyit * 5} -146 C 186 -128 192 -118 190 -104
    C ${196 + 36 * hd} -60 ${206 + 44 * hd} -14 ${204 + 40 * hd} 6 C ${198 + 34 * hd} 18 190 20 182 24
    C 190 34 194 44 ${190} 52 C 186 ${62 + rh * 0.3} 182 ${66 + rh * 0.6} 186 ${76 + rh}
    C 190 ${88 + rh} 186 ${100 + rh} ${176 + dg} ${106 + rh} C ${(ss ? 186 : 170) + dg} ${146 + rh} ${(ss ? 166 : 150) + dg} ${184 + rh} 100 ${196 + rh}
    C 70 ${204 + rh} 56 236 46 300 L -160 300 C -170 200 -236 120 -236 -50 C -236 -240 -150 -338 -40 -340 Z`;
  const tepi = `M -40 -340 C 70 -344 150 -300 172 -230 C 182 -196 180 -168 ${176 + kernyit * 5} -146 C 186 -128 192 -118 190 -104 C ${196 + 36 * hd} -60 ${206 + 44 * hd} -14 ${204 + 40 * hd} 6`;
  const bahu = `M -350 780 C -340 520 -200 410 -70 296 L 60 290 C 140 380 310 420 430 560 L 470 780 Z`;
  // rambut dan penutup kepala
  let rambut: React.ReactNode;
  if (ss) rambut = <g>{Array.from({ length: 26 }, (_, i) => { const a = Math.PI * (0.92 + i * 0.045), r = 250 + 16 * R(i, 4); return <circle key={i} cx={-30 + Math.cos(a) * r * 0.92} cy={-120 + Math.sin(a) * r} r={34 + R(i, 5) * 16} fill={HITAM} />; })}
    <path d="M -230 -120 C -240 -290 -120 -380 20 -372 C 110 -366 160 -320 176 -262 C 120 -300 40 -296 -30 -262 C -110 -226 -160 -170 -200 -60 Z" fill={HITAM} />
    <path d="M -40 -150 C -50 -100 -46 -40 -30 10 L -58 14 C -72 -40 -74 -100 -64 -150 Z" fill={HITAM} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-150 + i * 50} -330 q 20 -14 34 4`} stroke={sorot} strokeOpacity={0.15 * kuat} strokeWidth={3} fill="none" />)}</g>;
  else if (ww) { const poni = 6 * sn(t * 1.3) + 3 * sn(t * 3.1);
    rambut = <g><path d="M -236 -60 C -260 -300 -130 -392 30 -380 C 120 -372 176 -330 196 -260 C 160 -238 120 -236 90 -240 C 60 -246 20 -250 -20 -240 C -90 -220 -160 -160 -206 -40 Z" fill={HITAM} />
      <path d={`M 40 -370 C 120 -350 190 -300 ${200 + poni} -228 C ${180 + poni} -236 150 -244 120 -246 C 140 -270 110 -300 60 -320 Z`} fill={HITAM} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${60 + i * 16} -350 Q ${120 + i * 12 + poni} -300 ${150 + i * 8 + poni * 1.2} ${-236 + i * 3}`} stroke={HITAM} strokeWidth={6} fill="none" />)}
      <path d={`M -120 -360 Q 0 -390 ${130 + poni} -330`} stroke={sorot} strokeOpacity={0.2 * kuat} strokeWidth={3} fill="none" /></g>; }
  else { const ek = 10 * sn(t * 1.1) + 4 * sn(t * 2.7);
    rambut = <g><path d="M -240 -140 C -250 -300 -150 -380 0 -384 C 110 -386 170 -340 186 -270 L 170 -226 C 60 -264 -60 -256 -160 -190 Z" fill={HITAM} />
      <path d="M -246 -230 C -120 -290 60 -300 192 -250 L 196 -216 C 60 -262 -110 -256 -240 -196 Z" fill="#1a0a06" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M -150 -${200 - i * 6} Q -${280 + i * 20} ${40 + i * 60} -${230 + i * 30 + ek * (1 + i * 0.2)} ${260 + i * 80}`} stroke={HITAM} strokeWidth={22 - i * 2} strokeLinecap="round" fill="none" />)}
      <path d={`M -250 -220 Q -330 -200 ${-380 + ek * 2} -150 L ${-370 + ek * 2} -128 Q -320 -170 -246 -196 Z`} fill="#1a0a06" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-200 + i * 100} -270 l 30 -10`} stroke={sorot} strokeOpacity={0.2 * kuat} strokeWidth={4} />)}</g>; }
  const kumis = ss ? <path d={`M 210 20 C 226 40 210 62 162 68 C 140 70 132 56 144 46 C 166 50 192 40 210 20 Z`} fill={HITAM} /> : null;
  const jenggot = dk ? <path d={`M 160 ${140 + rh} C 196 ${240 + rh} 170 ${360 + rh} ${130 + 10 * sn(t * 1.1)} ${470 + rh} L ${100 + 10 * sn(t * 1.1)} ${450 + rh} C 90 ${350 + rh} 60 270 30 220 Z`} fill={HITAM} /> : null;
  const brewok = ss ? <path d="M 140 120 C 150 170 120 200 80 206 C 40 210 -40 180 -80 120 C -40 150 40 160 100 140 Z" fill={HITAM} /> : null;
  return (<g transform={`translate(${x + gt} ${y}) scale(${s * dir} ${s})`}>
    <defs><filter id={id} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.6" /></filter></defs>
    <path d={bahu} fill={HITAM} />
    {ss && <path d="M -350 600 C -200 520 60 500 300 560 L 340 640 C 80 600 -150 620 -350 700 Z" fill="#000" opacity={0.6} />}
    {ww && <path d="M -60 296 L 70 470 L 60 296 Z" fill="#000" opacity={0.5} />}
    {dk && [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={-40 + i * 50} cy={420 + 30 * Math.abs(i - 2.5) * 0.3} r={16} fill="#000" />)}
    <g transform={`translate(0 ${nap}) rotate(${tunduk + geleng * 5} -40 220)`}>
      <path d="M -160 280 L 46 280 L 76 430 L -190 440 Z" fill={HITAM} />
      <path d={muka} fill={HITAM} />
      {rambut}{kumis}{brewok}{jenggot}
      <path d="M -66 -96 C -118 -118 -128 -12 -86 26 C -56 46 -46 -24 -66 -96 Z" fill="#140806" />
      <path d="M -78 -76 C -102 -64 -102 -4 -82 12" stroke={sorot} strokeOpacity={0.2 * kuat} strokeWidth={4} fill="none" />
      {/* mata: kelopak, bola mata gelap, kilat api; melotot = kelopak terangkat dan kilat lebih besar */}
      <g transform="translate(124 -122)">
        <path d={`M -40 ${-2 - melotot * 8} C -14 ${-24 - melotot * 14} 18 ${-22 - melotot * 12} 34 ${-2 - melotot * 4} C 18 ${10 + melotot * 4} -14 ${12 + melotot * 4} -40 ${-2 - melotot * 8} Z`} fill="#000" />
        <path d={`M -42 ${-4 - melotot * 8} C -14 ${-28 - melotot * 14} 18 ${-26 - melotot * 12} 36 ${-4 - melotot * 4}`} stroke={sorot} strokeOpacity={0.32 * kuat} strokeWidth={3} fill="none" />
        <ellipse cx={14} cy={-6} rx={5 + melotot * 2} ry={4 + melotot * 2} fill={sorot} opacity={0.8 * kuat} />
        <path d={`M -54 ${-46 + kernyit * 14 - melotot * 12} C -20 ${-62 + kernyit * 8 - melotot * 14} 20 ${-58 + kernyit * 16 - melotot * 14} 52 ${-40 + kernyit * 18 - melotot * 10}`} stroke="#000" strokeWidth={ss ? 18 : 13} strokeLinecap="round" fill="none" />
        <path d={`M -54 ${-52 + kernyit * 14 - melotot * 12} C -20 ${-68 + kernyit * 8 - melotot * 14} 20 ${-64 + kernyit * 16 - melotot * 14} 52 ${-46 + kernyit * 18 - melotot * 10}`} stroke={sorot} strokeOpacity={0.22 * kuat} strokeWidth={3} fill="none" />
        {kernyit > 0.05 && [0, 1].map((i) => <path key={i} d={`M ${22 + i * 14} ${-88 - i * 10} C ${32 + i * 14} ${-72 - i * 6} ${34 + i * 14} -62 ${30 + i * 14} -54`} stroke={sorot} strokeOpacity={0.26 * kernyit * kuat} strokeWidth={3} fill="none" />)}
        {!ww && [0, 1, 2].map((i) => <path key={i} d={`M ${-50 - i * 8} ${16 + i * 14} C -20 ${28 + i * 16} 10 ${28 + i * 14} 30 ${14 + i * 12}`} stroke={sorot} strokeOpacity={0.13 * kuat} strokeWidth={2.4} fill="none" />)}
      </g>
      {(ss || dk) && [0, 1, 2].map((i) => <path key={i} d={`M ${-30 + i * 10} ${-264 + i * 26} C 40 ${-276 + i * 26} 110 ${-262 + i * 26} ${150 - i * 6} ${-240 + i * 24}`} stroke={sorot} strokeOpacity={0.13 * kuat} strokeWidth={2.6} fill="none" />)}
      <path d="M 166 -16 C 136 16 126 56 146 92" stroke={sorot} strokeOpacity={0.16 * kuat} strokeWidth={3} fill="none" />
      {mulut > 0.05 && <path d={`M 182 ${56 + rh * 0.4} L 144 ${60 + rh * 0.5} L 184 ${72 + rh * 0.8} Z`} fill="#000" />}
      {keringat > 0 && [0, 1].map((i) => { const u = ((t * 0.25 + i * 0.5) % 1); return <ellipse key={i} cx={150 + i * 16} cy={-220 + u * 160} rx={4} ry={6} fill={sorot} opacity={keringat * 0.7 * (1 - u)} />; })}
      <path d={tepi} stroke={sorot} strokeOpacity={kuat} strokeWidth={6} fill="none" filter={`url(#${id})`} />
      <path d={tepi} stroke="#ffe2b0" strokeOpacity={kuat * 0.7} strokeWidth={2} fill="none" />
    </g>
  </g>);
};

/** Wajah Ibu, tiga perempat menghadap kamera, diterangi lampu minyak dari kanan bawah. Rambut disanggul dengan tusuk konde.
 *  nangis 0..1 (alis naik, air mata mengalir, bibir gemetar), senyum 0..1 (sudut bibir naik pelan, mata tetap diam),
 *  ubah 0..1 wujud asli: kulit memucat kelabu dan retak, rongga mata menghitam dengan titik cahaya kecil, mulut melebar
 *  sampai pipi dengan gigi tipis berderet, sanggul lepas dan rambut terurai. Tidak memakai bentuk oval polos sebagai wajah. */
export const WajahIbu: React.FC<{ x: number; y: number; s?: number; t: number; nangis?: number; senyum?: number; ubah?: number; bicara?: number; lirik?: number; miring?: number; terang?: number }> = ({ x, y, s = 1, t, nangis = 0, senyum = 0, ubah = 0, bicara = 0, lirik = 0, miring = 0, terang = 1 }) => {
  const id = uid(), k = kedip(t, 5), u = cl(ubah), us = u * u * (3 - 2 * u);
  const kul = [campurW('#e8b080', '#9a9c8a', us), campurW('#b9784e', '#5e6052', us), campurW('#6a3a22', '#2a2a24', us), campurW('#24100a', '#0a0a08', us)];
  const gt = nangis * 1.6 * sn(t * 23);
  const bk = bicara * Math.abs(sn(t * 10.3) * sn(t * 3.7 + 1)) * 16;
  // garis wajah: dahi lebar, pipi berisi, dagu lembut; saat berubah dagu memanjang dan pipi cekung
  const pj = us * 70, ck = us * 34;
  const muka = `M -10 -430 C 140 -436 238 -360 254 -230 C 264 -150 ${246 - ck} -90 ${254 - ck} -20 C ${262 - ck} 50 236 120 ${212} ${190 + pj * 0.4} C 184 ${260 + pj * 0.7} 130 ${330 + pj} 60 ${364 + pj} C 20 ${382 + pj} -30 ${384 + pj} -70 ${366 + pj} C -140 ${334 + pj} -190 ${270 + pj * 0.6} -214 ${190 + pj * 0.3} C ${-234 + ck} 120 ${-240 + ck} 50 ${-246 + ck} -20 C -258 -120 -250 -230 -226 -300 C -190 -400 -110 -428 -10 -430 Z`;
  const mata = (cx: number, cy: number, sk: number, key: string) => {
    const kel = 0.5 + 0.5 * Math.max(0, 1 - Math.abs(sn(t * 0.7 + cx)) * 30) * 0 ; void kel;
    const ir = mix(24, 6, us), sklera = campurW('#e6d6bc', '#060404', cl(us * 1.4));
    return (<g key={key} transform={`translate(${cx} ${cy}) scale(${sk} 1)`}>
      <ellipse cx={0} cy={8} rx={110 + us * 20} ry={86 + us * 30} fill={`url(#${id}r)`} opacity={0.5 + us * 0.5} />
      <path d={`M -62 2 C -36 ${-30 - us * 8} 32 ${-34 - us * 8} 62 ${-2 - senyum * 4} C 40 ${20 + senyum * 2 + us * 10} -34 ${24 + us * 10} -62 2 Z`} fill={sklera} />
      <circle cx={lirik * 20} cy={0} r={ir + 2} fill={us > 0.6 ? '#000' : '#3a1e10'} />
      <circle cx={lirik * 20} cy={0} r={ir} fill={campurW('#5a3018', '#000', us)} />
      <circle cx={lirik * 20} cy={0} r={mix(9, 3, us)} fill={us > 0.3 ? campurW('#000', '#f4ecd0', us) : '#080402'} />
      {us < 0.6 && <ellipse cx={lirik * 20 + 9} cy={-8} rx={5} ry={3.6} fill="#fff0d0" opacity={0.85 * terang * (1 - us)} />}
      {us > 0.4 && <circle cx={lirik * 20} cy={0} r={mix(0, 16, us)} fill="#f0e8c0" opacity={0.18 * us} />}
      <path d={`M -66 2 C -38 ${-36 - nangis * 6} 34 ${-40 - nangis * 4} 66 -4`} stroke="#1a0a06" strokeWidth={7} fill="none" />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-50 + i * 17} ${-24 - Math.sin((i / 6) * Math.PI) * 10} l ${4 + i} -14`} stroke="#120604" strokeWidth={3} opacity={1 - us * 0.8} />)}
      <path d={`M -60 ${20 + us * 12} C -26 ${34 + us * 20} 26 ${34 + us * 20} 58 ${16 + us * 12}`} stroke={kul[3]} strokeWidth={3} fill="none" opacity={0.7} />
      {/* alis: naik di tengah saat menangis */}
      <path d={`M -86 ${-72 - nangis * 4} C -50 ${-96 - nangis * 22} 20 ${-100 + nangis * 6} 84 ${-70 + nangis * 10 - us * 10}`} stroke="#1a0a06" strokeWidth={10} strokeLinecap="round" fill="none" opacity={1 - us * 0.6} />
    </g>);
  };
  const lebar = mix(60, 190, us), naik = senyum * 18 + us * 40, buka = bk + us * 60;
  const mulut = <g>
    <path d={`M ${-lebar} ${196 - naik} C ${-lebar * 0.5} ${200 + buka * 0.2} ${lebar * 0.5} ${200 + buka * 0.2} ${lebar} ${196 - naik} C ${lebar * 0.5} ${216 + buka} ${-lebar * 0.5} ${216 + buka} ${-lebar} ${196 - naik} Z`} fill={campurW('#3a0c08', '#080202', us)} />
    {us > 0.15 && Array.from({ length: 22 }, (_, i) => { const xx = -lebar * 0.92 + (i / 21) * lebar * 1.84, top = 200 - naik * (Math.abs(xx) / lebar) ** 2 + buka * 0.15, L = (14 + 26 * us) * (1 - (Math.abs(xx) / lebar) ** 2 * 0.6);
      return <path key={i} d={`M ${xx - 4} ${top} L ${xx} ${top + L} L ${xx + 4} ${top} Z M ${xx - 4} ${216 + buka - 6} L ${xx} ${216 + buka - 6 - L * 0.8} L ${xx + 4} ${216 + buka - 6} Z`} fill="#d8cca8" opacity={cl((us - 0.15) * 3)} />; })}
    <path d={`M ${-lebar} ${196 - naik} C ${-lebar * 0.5} ${186 - naik * 0.2} ${lebar * 0.5} ${186 - naik * 0.2} ${lebar} ${196 - naik}`} stroke={campurW('#8a3a2a', '#3a3830', us)} strokeWidth={8 - us * 4} fill="none" />
    <path d={`M ${-lebar * 0.8} ${214 + buka} C ${-lebar * 0.3} ${228 + buka} ${lebar * 0.3} ${228 + buka} ${lebar * 0.8} ${214 + buka}`} stroke={campurW('#9a4a34', '#3a3830', us)} strokeWidth={10 - us * 6} fill="none" opacity={0.85} />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * (lebar + 6)} ${194 - naik} c ${sd * 10} -6 ${sd * 16} -14 ${sd * 18} -26`} stroke={kul[3]} strokeWidth={3} fill="none" opacity={0.6 * (senyum + us)} />)}
  </g>;
  // retakan kulit: cabang garis gelap menjalar dari mata dan sudut mulut
  const retak: React.ReactNode[] = [];
  if (us > 0.05) for (let i = 0; i < 16; i++) { const ox = [-110, 110, -140, 140][i % 4], oy = [-80, -80, 200, 200][i % 4], a = R(i, 41) * Math.PI * 2, L = 60 + R(i, 42) * 180;
    let d = `M ${ox} ${oy}`, px = ox, py = oy; for (let j = 1; j <= 5; j++) { px += Math.cos(a + (R(i * 7 + j, 43) - 0.5) * 1.4) * L / 5; py += Math.sin(a + (R(i * 7 + j, 44) - 0.5) * 1.4) * L / 5; d += ` L ${px} ${py}`; }
    retak.push(<path key={i} d={d} stroke="#0e0c08" strokeWidth={2 + R(i, 45) * 3} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl(us * 1.6 - R(i, 46) * 0.5)} />); }
  // rambut terurai saat berubah
  const helai: React.ReactNode[] = [];
  for (let i = 0; i < 40; i++) { const sd = i % 2 ? 1 : -1, x0 = sd * (120 + R(i, 51) * 160), L = (300 + R(i, 52) * 900) * us, g = 8 * sn(t * 0.8 + i) + 4 * sn(t * 2.1 + i);
    if (L < 10) continue;
    helai.push(<path key={i} d={`M ${sd * 40} -420 C ${x0} -420 ${x0 + sd * 40 + g} ${-200 + L * 0.2} ${x0 + sd * 60 + g * 2} ${-300 + L}`} stroke="#060302" strokeWidth={2 + R(i, 53) * 7} strokeLinecap="round" fill="none" />); }
  const air = nangis > 0 ? [-120, 110].map((cx, i) => { const ph = (t * 0.35 + i * 0.4) % 1; return <g key={i}><path d={`M ${cx} -50 C ${cx - 6} 20 ${cx + 6} 100 ${cx - 2} ${80 + ph * 140}`} stroke="#ffd8a0" strokeWidth={4} fill="none" opacity={0.55 * nangis} /><ellipse cx={cx - 2} cy={84 + ph * 140} rx={5} ry={7} fill="#ffe8c0" opacity={0.8 * nangis * (1 - ph * 0.5)} /></g>; }) : null;
  return (<g transform={`translate(${x + gt} ${y}) rotate(${miring + 2 * sn(t * 0.6) * (1 - us) + us * 4 * sn(t * 0.4)}) scale(${s})`}>
    <defs>
      <radialGradient id={id + 'k'} cx="66%" cy="58%" r="78%"><stop offset="0" stopColor={kul[0]} /><stop offset="0.35" stopColor={kul[1]} /><stop offset="0.72" stopColor={kul[2]} /><stop offset="1" stopColor={kul[3]} /></radialGradient>
      <radialGradient id={id + 'r'}><stop offset="0" stopColor={campurW('#4a2416', '#000', us)} stopOpacity={0.8} /><stop offset="0.6" stopColor={campurW('#4a2416', '#0a0808', us)} stopOpacity={0.4} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
      <radialGradient id={id + 'p'}><stop offset="0" stopColor="#0c0806" stopOpacity={0.75} /><stop offset="1" stopColor="#0c0806" stopOpacity={0} /></radialGradient>
      <linearGradient id={id + 'h'} x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffb060" stopOpacity={0.55 * k * terang * (1 - us * 0.5)} /><stop offset="0.4" stopColor="#ffb060" stopOpacity={0} /></linearGradient>
      <filter id={id + 'n'} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency={0.03 + us * 0.03} numOctaves={3} seed={13} /><feColorMatrix type="matrix" values={`0 0 0 0 0.2  0 0 0 0 0.14  0 0 0 0 0.1  0 0 0 ${1.2 + us} ${-0.5}`} /><feComposite in2="SourceGraphic" operator="in" /></filter>
      <clipPath id={id + 'c'}><path d={muka} /></clipPath>
    </defs>
    {/* rambut belakang dan sanggul */}
    <path d={`M -300 -340 C -380 -100 ${-360 - us * 120} ${300 + us * 500} ${-300 - us * 120} ${600 + us * 500} L ${300 + us * 120} ${600 + us * 500} C ${360 + us * 120} ${300 + us * 500} 380 -100 300 -340 C 220 -500 -220 -500 -300 -340 Z`} fill="#070302" />
    {us < 0.9 && <g opacity={1 - us}><ellipse cx={-210} cy={-360} rx={130} ry={110} fill="#090403" /><path d="M -320 -380 C -260 -440 -160 -440 -110 -380" stroke="#2a160c" strokeWidth={4} fill="none" />
      <path d="M -340 -470 L -60 -300" stroke="#b0884a" strokeWidth={7} /><circle cx={-340} cy={-470} r={12} fill="#c89a50" /></g>}
    {/* leher, kebaya, selendang */}
    <path d="M -110 300 C -110 420 -120 540 -130 660 L 110 660 C 100 540 96 420 92 300 Z" fill={kul[2]} /><path d="M -110 300 C -110 420 -120 540 -130 660 L 110 660 C 100 540 96 420 92 300 Z" fill={`url(#${id}h)`} />
    <path d="M -500 1100 L -360 680 L -120 620 L -10 820 L 90 640 L 360 680 L 500 1100 Z" fill="#1a0c08" />
    <path d="M -120 620 L -10 820 L 90 640" stroke="#5a3420" strokeWidth={6} fill="none" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-380 + i * 20} ${700 + i * 60} Q -200 ${760 + i * 50} ${-60} ${860 + i * 40}`} stroke="#3a2214" strokeWidth={3} fill="none" opacity={0.6} />)}
    <path d={`M 120 640 C 260 660 380 760 ${420 + 6 * sn(t * 0.9)} 1100 L 300 1100 C 280 860 220 740 110 700 Z`} fill="#2a120a" />
    {/* kulit wajah */}
    <path d={muka} fill={`url(#${id}k)`} />
    <g clipPath={`url(#${id}c)`}>
      <rect x={-280} y={-460} width={560} height={900} filter={`url(#${id}n)`} opacity={0.22 + us * 0.7} style={{ mixBlendMode: 'multiply' }} />
      <ellipse cx={-200} cy={110} rx={80} ry={140} fill={`url(#${id}p)`} opacity={0.4 + us * 0.6} /><ellipse cx={200} cy={110} rx={60} ry={130} fill={`url(#${id}p)`} opacity={0.2 + us * 0.6} />
      <ellipse cx={-240} cy={-170} rx={60} ry={100} fill={`url(#${id}p)`} opacity={0.5 + us * 0.4} />
      {/* pipi bersemu tersorot lampu, hilang saat berubah */}
      <ellipse cx={120} cy={60} rx={70} ry={44} fill="#ffb080" opacity={0.18 * (1 - us) * terang} />
      <path d="M 60 30 C 110 10 160 20 190 50" stroke="#ffd0a0" strokeWidth={8} strokeOpacity={0.25 * (1 - us)} fill="none" />
      {mata(-100, -90, 1, 'a')}{mata(116, -96, 0.84, 'b')}
      {/* hidung */}
      <path d={`M 14 -60 C 10 0 4 50 -22 ${96 - us * 10} C -2 ${114 - us * 10} 34 ${116 - us * 10} 56 ${100 - us * 10}`} stroke={kul[3]} strokeWidth={5} fill="none" />
      <path d={`M -16 ${106 - us * 10} q 10 -10 22 0 M 32 ${104 - us * 10} q 10 -8 18 0`} stroke="#0a0604" strokeWidth={6 + us * 4} fill="none" />
      {mulut}
      {/* garis senyum dan dagu */}
      <path d={`M -120 70 C -140 140 ${-130 - us * 40} 200 ${-100 - us * 60} ${250 + us * 30} M 116 66 C 136 140 ${126 + us * 40} 200 ${100 + us * 60} ${252 + us * 30}`} stroke={kul[3]} strokeWidth={4} fill="none" opacity={0.5 + us * 0.4} />
      {retak}
      {/* garis rambut: belahan tengah, rambut disisir ke samping menutup pelipis */}
      <path d={`M -270 -470 L -270 -120 C -250 -220 -200 -300 -120 -340 C -60 -366 -20 -380 6 -420 C 30 -380 80 -360 150 -340 C 220 -310 256 -240 270 -150 L 270 -470 Z`} fill="#080302" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M 6 -420 C ${-40 - i * 30} ${-380 + i * 4} ${-140 - i * 22} ${-350 + i * 16} ${-210 - i * 10} ${-260 + i * 30}`} stroke="#2a160c" strokeWidth={2} fill="none" opacity={0.6} />)}
      {[0, 1, 2, 3, 4].map((i) => <path key={'r' + i} d={`M 6 -420 C ${50 + i * 30} ${-380 + i * 4} ${150 + i * 20} ${-350 + i * 16} ${220 + i * 8} ${-250 + i * 30}`} stroke="#3a2010" strokeWidth={2} fill="none" opacity={0.5} />)}
      <path d="M 6 -420 C 80 -370 180 -340 250 -220" stroke="#ffb060" strokeOpacity={0.3 * terang} strokeWidth={4} fill="none" />
      {/* bayang di bawah dagu dan sisi rahang jauh dari lampu */}
      <path d={`M -250 -40 C -240 100 -200 ${220 + pj * 0.5} -80 ${330 + pj} L -270 ${330 + pj} Z`} fill="#0a0403" opacity={0.45} />
    </g>
    {air}
    {helai}
  </g>);
};

/** Wajah anak di ruang bawah tanah, disorot senter dari kiri bawah: kulit pucat berdebu, rambut kusut panjang menutupi dahi,
 *  mata besar gelap dengan lingkar hitam, bibir kering. bicara 0..1, lirik -1..1, sorot 0..1 = seberapa kena sinar senter. */
export const WajahBocah: React.FC<{ x: number; y: number; s?: number; t: number; bicara?: number; lirik?: number; sorot?: number; miring?: number; seed?: number; senyum?: number }> = ({ x, y, s = 1, t, bicara = 0, lirik = 0, sorot = 1, miring = 0, seed = 0, senyum = 0 }) => {
  const id = uid(), bk = bicara * Math.abs(sn(t * 11) * sn(t * 4.3 + seed)) * 14, sw = 5 * sn(t * 0.6 + seed);
  const muka = 'M 0 -330 C 130 -334 214 -260 226 -150 C 236 -70 230 10 214 80 C 196 170 140 250 60 280 C 20 294 -24 294 -64 280 C -150 248 -204 170 -220 80 C -236 0 -236 -80 -224 -160 C -204 -270 -120 -330 0 -330 Z';
  const mata = (cx: number, key: string) => (<g key={key} transform={`translate(${cx} -40)`}>
    <ellipse cx={0} cy={8} rx={84} ry={70} fill={`url(#${id}r)`} />
    <path d="M -54 4 C -30 -34 30 -36 54 2 C 32 30 -32 32 -54 4 Z" fill="#cfc4ac" />
    <circle cx={lirik * 16} cy={0} r={27} fill="#1a120c" /><circle cx={lirik * 16} cy={0} r={12} fill="#000" />
    <ellipse cx={lirik * 16 - 9} cy={-8} rx={6} ry={4.4} fill="#fff4d8" opacity={0.9 * sorot} />
    <path d="M -58 2 C -30 -40 30 -42 58 -2" stroke="#0e0806" strokeWidth={6} fill="none" />
    <path d="M -50 30 C -20 50 20 50 48 28" stroke="#3a2a22" strokeWidth={3} fill="none" opacity={0.7} />
  </g>);
  return (<g transform={`translate(${x} ${y}) rotate(${miring + 2 * sn(t * 0.5 + seed)}) scale(${s})`}>
    <defs>
      <radialGradient id={id + 'k'} cx="26%" cy="70%" r="85%"><stop offset="0" stopColor={campurW('#6a6458', '#e8dcc0', sorot)} /><stop offset="0.35" stopColor={campurW('#4a4438', '#b0a48a', sorot)} /><stop offset="0.7" stopColor="#3a3228" /><stop offset="1" stopColor="#0c0a08" /></radialGradient>
      <radialGradient id={id + 'r'}><stop offset="0" stopColor="#2a201a" stopOpacity={0.9} /><stop offset="0.7" stopColor="#2a201a" stopOpacity={0.4} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
      <filter id={id + 'n'} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={3} seed={seed + 21} /><feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.16  0 0 0 0 0.12  0 0 0 1.5 -0.55" /><feComposite in2="SourceGraphic" operator="in" /></filter>
      <clipPath id={id + 'c'}><path d={muka} /></clipPath>
    </defs>
    <path d="M -290 -260 C -340 40 -320 380 -260 560 L 260 560 C 320 380 340 40 290 -260 C 200 -420 -200 -420 -290 -260 Z" fill="#060302" />
    <path d="M -80 260 L -90 440 L 80 440 L 70 260 Z" fill="#3a3228" />
    <path d="M -380 760 L -300 460 L -90 420 L 0 520 L 90 420 L 300 460 L 380 760 Z" fill="#2a2420" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-260 + i * 90} ${470 + i * 10} l 30 120 l 20 -60`} stroke="#0e0a08" strokeWidth={4} fill="none" />)}
    <path d={muka} fill={`url(#${id}k)`} />
    <g clipPath={`url(#${id}c)`}>
      <rect x={-240} y={-340} width={480} height={640} filter={`url(#${id}n)`} opacity={0.35} style={{ mixBlendMode: 'multiply' }} />
      {mata(-92, 'a')}{mata(92, 'b')}
      <path d="M 4 -10 C 0 30 -8 60 -22 80 C -6 92 20 92 34 82" stroke="#2a221a" strokeWidth={4} fill="none" />
      <path d={`M -50 ${150 - senyum * 10} C -20 ${144 + bk * 0.2} 20 ${144 + bk * 0.2} 50 ${150 - senyum * 10} C 20 ${158 + bk} -20 ${158 + bk} -50 ${150 - senyum * 10} Z`} fill="#1a0c0a" />
      <path d={`M -48 ${150 - senyum * 10} C -20 ${140} 20 ${140} 48 ${150 - senyum * 10}`} stroke="#6a4a40" strokeWidth={4} fill="none" />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={-140 + R(i, seed) * 280} cy={-120 + R(i, seed + 2) * 360} rx={14 + R(i, seed + 3) * 20} ry={8 + R(i, seed + 4) * 10} fill="#1a140e" opacity={0.35} />)}
    </g>
    {Array.from({ length: 22 }, (_, i) => { const x0 = -230 + (i / 21) * 460, L = (Math.abs(x0) > 140 ? 360 : 120) + R(i, seed + 11) * (Math.abs(x0) > 140 ? 420 : 150), g = sw * (0.5 + R(i, seed + 12)), y0 = -330 + Math.abs(x0) * 0.2;
      return <path key={i} d={`M ${x0 * 0.4} -340 C ${x0} ${y0 - 20} ${x0 * 1.1 + g} ${y0 + L * 0.4} ${x0 * (1.05 + 0.2 * R(i, seed + 13)) + g * 1.6} ${y0 + L}`} stroke="#050302" strokeWidth={3 + R(i, seed + 14) * 9} strokeLinecap="round" fill="none" />; })}
  </g>);
};

/** Mata cangkul menghantam tanah dekat akar nangka: tanah terbelah, gumpal terlempar, senthir di latar. ayun 0..1 = posisi ayunan */
export const CangkulTanah: React.FC<{ x: number; y: number; s?: number; t: number; ayun: number; sorot?: string }> = ({ x, y, s = 1, t, ayun, sorot = '#ffb060' }) => {
  const a = cl(ayun), turun = a < 0.7 ? 0 : (a - 0.7) / 0.3, hantam = a > 0.62 ? 1 : 0, angkat = mix(-60, 0, Math.min(1, a / 0.62));
  const lempar = a > 0.62 ? (a - 0.62) / 0.38 : 0;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* tanah: lapisan bergumpal, akar menjalar */}
    <path d="M -700 0 C -400 -20 -200 10 0 -6 C 200 -20 420 6 700 -10 L 700 600 L -700 600 Z" fill="#160a05" />
    {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={-680 + R(i, 1) * 1360} cy={10 + R(i, 2) * 500} rx={10 + R(i, 3) * 30} ry={6 + R(i, 4) * 14} fill={i % 3 ? '#0a0503' : '#2a140a'} />)}
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-700 + i * 200} ${40 + i * 60} C ${-400 + i * 100} ${20 + i * 40} ${-200 + i * 80} ${120 + i * 50} ${100 + i * 60} ${80 + i * 70}`} stroke="#0c0604" strokeWidth={26 - i * 6} fill="none" strokeLinecap="round" />)}
    <path d="M -700 0 C -400 -20 -200 10 0 -6 C 200 -20 420 6 700 -10" stroke={sorot} strokeOpacity={0.4} strokeWidth={4} fill="none" />
    {/* luka galian */}
    <path d={`M -120 -4 L -60 ${60 * hantam + 20} L 70 ${50 * hantam + 20} L 130 -8 Z`} fill="#050201" />
    {/* cangkul tiga perempat: gagang kayu miring ke kanan atas, mata besi lebar menancap ke tanah */}
    <g transform={`translate(-30 ${-turun * 10}) rotate(${mix(-55, 0, Math.min(1, a / 0.62))} 400 -900)`}>
      <path d="M -6 -70 L 470 -980 L 500 -964 L 24 -56 Z" fill={HITAM} />
      <path d="M 24 -56 L 500 -964" stroke={sorot} strokeOpacity={0.55} strokeWidth={4} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${60 + i * 120} ${-150 - i * 230} l 20 -40`} stroke="#000" strokeOpacity={0.5} strokeWidth={3} />)}
      <path d="M -46 -110 C -20 -130 40 -124 56 -96 L 44 -40 C 20 -24 -24 -26 -44 -46 Z" fill="#141010" />
      <path d={`M -150 -70 L 150 -90 L 120 ${120 + hantam * 50} C 40 ${136 + hantam * 50} -40 ${136 + hantam * 50} -120 ${128 + hantam * 50} Z`} fill="#221c18" />
      <path d="M -150 -70 L 150 -90" stroke={sorot} strokeOpacity={0.8} strokeWidth={6} />
      <path d={`M 150 -90 L 120 ${120 + hantam * 50}`} stroke={sorot} strokeOpacity={0.45} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={-90 + i * 56} cy={20 + (i % 2) * 30} rx={22} ry={12} fill="#3a2010" opacity={0.85} />)}
      <path d="M -120 40 L 110 26" stroke="#0a0806" strokeWidth={3} opacity={0.6} />
    </g>
    {/* gumpal tanah terlempar */}
    {lempar > 0 && Array.from({ length: 14 }, (_, i) => { const vx = (R(i, 7) - 0.5) * 900, vy = -500 - R(i, 8) * 500, tt = lempar * 0.9;
      return <circle key={i} cx={vx * tt} cy={vy * tt + 1400 * tt * tt} r={6 + R(i, 9) * 14} fill={i % 2 ? '#1a0c06' : '#2e1a0e'} opacity={1 - lempar * 0.4} />; })}
    {void t}
  </g>);
};

/** Papan lantai dapur berpaku diungkit linggis: tangan Wawan, paku tercabut melengkung, debu beterbangan, cahaya tungku dari kanan.
 *  ungkit 0..1 (papan terangkat, paku keluar) */
export const PapanUngkit: React.FC<{ x: number; y: number; s?: number; t: number; ungkit: number; sorot?: string }> = ({ x, y, s = 1, t, ungkit, sorot = '#ff9a48' }) => {
  const u = cl(ungkit), sud = -u * 24, gt = 2 * sn(t * 30) * (u > 0 && u < 1 ? 1 : 0);
  const papan = (i: number) => <g key={i}><rect x={-700 + i * 230} y={-60} width={226} height={700} fill="#2a1408" /><rect x={-700 + i * 230} y={-60} width={226} height={700} fill="#000" opacity={0.15 + 0.1 * (i % 2)} />
    {Array.from({ length: 5 }, (_, j) => <path key={j} d={`M ${-690 + i * 230 + j * 44} -60 Q ${-680 + i * 230 + j * 44 + 10 * sn(j + i)} 300 ${-690 + i * 230 + j * 44} 640`} stroke="#120804" strokeWidth={2} fill="none" opacity={0.6} />)}</g>;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2, 4, 5, 6].map(papan)}
    <rect x={-240} y={-60} width={230} height={700} fill="#010000" />
    {/* papan yang diungkit */}
    <g transform={`translate(${-240 + gt} -60) rotate(${sud} 230 0)`}>
      <rect x={0} y={0} width={226} height={700} fill="#341a0a" />
      {Array.from({ length: 5 }, (_, j) => <path key={j} d={`M ${10 + j * 44} 0 Q ${20 + j * 44} 350 ${10 + j * 44} 700`} stroke="#120804" strokeWidth={2} fill="none" opacity={0.6} />)}
      <path d="M 226 0 L 226 700" stroke={sorot} strokeOpacity={0.55} strokeWidth={5} />
      {[60, 620].map((py, j) => <g key={j}><circle cx={40} cy={py} r={9} fill="#3a2a20" /><path d={`M 40 ${py} L ${40 - u * 6} ${py + 30 + u * 40} Q ${40 - u * 20} ${py + 60 + u * 50} ${40 - u * 34} ${py + 70 + u * 50}`} stroke="#4a3a30" strokeWidth={6} fill="none" opacity={u} /></g>)}
    </g>
    {/* linggis dan tangan */}
    <g transform={`translate(-40 ${-40 - u * 120}) rotate(${-30 - u * 26})`}>
      <path d="M -10 0 L -10 -820 L 10 -820 L 10 0 Q 10 40 -30 48 L -32 34 Q -10 30 -10 0 Z" fill="#1a1612" />
      <path d="M 10 0 L 10 -820" stroke={sorot} strokeOpacity={0.6} strokeWidth={4} />
      {[-600, -400].map((py, j) => <g key={j} transform={`translate(0 ${py})`}>
        <path d={`M -40 -36 L ${-700 - j * 60} ${-260 + j * 120} L ${-700 - j * 60} ${-120 + j * 120} L -40 40 Z`} fill={HITAM} />
        <path d={`M -40 -36 L ${-700 - j * 60} ${-260 + j * 120}`} stroke={sorot} strokeOpacity={0.35} strokeWidth={4} />
        <path d="M -70 -50 C -40 -80 40 -76 62 -40 C 76 -10 70 40 30 60 C -10 74 -60 66 -78 30 C -88 4 -86 -30 -70 -50 Z" fill={HITAM} />
        {[0, 1, 2, 3].map((q) => <path key={q} d={`M ${-30 + q * 24} -70 C ${-20 + q * 24} -40 ${-18 + q * 24} 20 ${-28 + q * 24} 60`} stroke="#000" strokeWidth={4} fill="none" />)}
        <path d="M 62 -40 C 76 -10 70 40 30 60" stroke={sorot} strokeOpacity={0.7} strokeWidth={5} fill="none" /></g>)}
    </g>
    {/* debu */}
    {Array.from({ length: 24 }, (_, i) => { const ph = (t * 0.2 + R(i, 3)) % 1; return <circle key={i} cx={-200 + R(i, 4) * 300 + 40 * sn(t * 0.5 + i)} cy={-40 - ph * 400} r={1.5 + R(i, 5) * 2.5} fill="#ffd8a0" opacity={0.5 * u * sn(ph * Math.PI)} />; })}
  </g>);
};

/** Tangan kecil pucat menjulur dari celah papan lantai, jari bergerak meraba. keluar 0..1 */
export const TanganCelah: React.FC<{ x: number; y: number; s?: number; t: number; keluar: number; sorot?: string }> = ({ x, y, s = 1, t, keluar, sorot = '#ffb060' }) => {
  const k = cl(keluar), j = (i: number) => 8 * sn(t * 2.4 + i * 0.9) * k;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 7 }, (_, i) => <g key={i}><rect x={-760 + i * 220} y={-200} width={214} height={600} fill="#24120a" />
      {[0, 1, 2, 3].map((q) => <path key={q} d={`M ${-750 + i * 220 + q * 50} -200 Q ${-740 + i * 220 + q * 50} 100 ${-750 + i * 220 + q * 50} 400`} stroke="#0c0604" strokeWidth={2} fill="none" opacity={0.5} />)}
      <circle cx={-653 + i * 220} cy={-150} r={7} fill="#0c0604" /></g>)}
    <rect x={-104} y={-200} width={14} height={600} fill="#000" />
    <path d="M -104 -200 L -104 400" stroke={sorot} strokeOpacity={0.3} strokeWidth={2} />
    <g transform={`translate(-97 ${120 - k * 180})`}>
      <path d="M -18 300 C -22 200 -26 120 -30 60 L 24 60 C 22 120 20 200 18 300 Z" fill="#8a8070" />
      <path d="M -30 60 C -40 20 -36 -20 -10 -30 C 10 -36 30 -20 30 10 L 24 60 Z" fill="#a0968a" />
      {[[-26, -20], [-12, -34], [4, -36], [18, -28]].map(([fx, fy], i) => <path key={i} d={`M ${fx} ${fy + 10} C ${fx - 4 + j(i)} ${fy - 40} ${fx + j(i) * 1.5} ${fy - 80} ${fx + 2 + j(i) * 2} ${fy - 96 + i * 8}`} stroke="#a0968a" strokeWidth={13 - i} strokeLinecap="round" fill="none" />)}
      <path d="M 28 0 C 50 -10 60 -30 58 -50" stroke="#a0968a" strokeWidth={12} strokeLinecap="round" fill="none" />
      <path d="M -30 60 C -40 20 -36 -20 -10 -30" stroke="#f0e0c0" strokeOpacity={0.4} strokeWidth={3} fill="none" />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={-10 + i * 12} cy={20 + i * 30} rx={8} ry={4} fill="#3a3028" opacity={0.5} />)}
    </g>
  </g>);
};

/** Nisan papan besar dekat: kayu lapuk berserat, retak, puncak membulat, tanpa nama; gundukan tanah dan kembang kering */
export const NisanDekat: React.FC<{ x: number; y: number; s?: number; t: number; sorot?: string; seed?: number }> = ({ x, y, s = 1, t, sorot = '#ffb060', seed = 0 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M -700 0 C -400 -120 400 -120 700 0 L 700 500 L -700 500 Z" fill="#140904" />
  <g transform={`rotate(${4 + 0.4 * sn(t * 0.3)})`}>
    <path d="M -130 0 L -130 -620 Q 0 -760 130 -620 L 130 0 Z" fill="#2a1a10" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-110 + i * 27} -680 Q ${-100 + i * 27 + 8 * sn(i + seed)} -300 ${-110 + i * 27} 0`} stroke="#120a06" strokeWidth={2 + R(i, seed) * 2} fill="none" opacity={0.7} />)}
    <path d="M 30 -640 L 50 -420 L 40 -300" stroke="#050302" strokeWidth={6} fill="none" />
    <path d="M -130 -470 L 130 -470" stroke="#0a0604" strokeWidth={8} />
    <path d="M 130 -620 L 130 0" stroke={sorot} strokeOpacity={0.6} strokeWidth={6} />
    <path d="M 0 -754 Q 90 -730 130 -620" stroke={sorot} strokeOpacity={0.5} strokeWidth={4} fill="none" />
  </g>
  {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${-380 + i * 70} ${-60 + R(i, 3) * 40})`}><path d={`M 0 0 q ${10 * sn(t + i)} -40 ${6} -70`} stroke="#1a0c06" strokeWidth={3} fill="none" /><circle cx={6} cy={-72} r={8} fill={i % 2 ? '#5a2a1a' : '#6a4a2a'} opacity={0.7} /></g>)}
</g>);

/** Jabat tangan perjanjian di atas pedupaan kemenyan: tangan kurus berkuku panjang (dukun) menggenggam tangan Pak Sastro,
 *  asap menggulung naik di antara keduanya, bara merah di pedupaan */
export const JabatTangan: React.FC<{ x: number; y: number; s?: number; t: number; sorot?: string }> = ({ x, y, s = 1, t, sorot = '#ffa050' }) => {
  const g = 4 * sn(t * 0.8);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* pedupaan tanah liat */}
    <path d="M -160 300 C -150 220 150 220 160 300 L 120 400 L -120 400 Z" fill="#1a0c06" />
    <path d="M -150 250 C -60 230 60 230 150 250" stroke="#ff5a20" strokeWidth={10} opacity={0.6 + 0.3 * kedip(t, 4)} />
    <Sinar x={0} y={240} r={380} t={t} seed={4} c="#ff7a30" />
    {Array.from({ length: 5 }, (_, i) => { const ph = (t * 0.12 + i / 5) % 1; return <path key={i} d={`M ${-20 + i * 10} 230 C ${-60 + 60 * sn(t * 0.7 + i)} ${100 - ph * 300} ${60 * sn(t * 0.5 + i * 2)} ${-100 - ph * 500} ${80 * sn(t * 0.3 + i)} ${-300 - ph * 700}`} stroke="#c8a088" strokeOpacity={0.22 * (1 - ph)} strokeWidth={20 + ph * 40} fill="none" strokeLinecap="round" />; })}
    {/* lengan Pak Sastro dari kiri */}
    <path d={`M -760 60 C -500 40 -260 30 -120 ${10 + g}`} stroke={HITAM} strokeWidth={130} strokeLinecap="round" fill="none" />
    <path d={`M -760 0 C -500 -20 -260 -30 -120 ${-50 + g}`} stroke={sorot} strokeOpacity={0.3} strokeWidth={4} fill="none" />
    {/* lengan dukun dari kanan, kurus, gelang akar bahar */}
    <path d={`M 760 -40 C 500 -30 280 -10 130 ${-10 + g}`} stroke={HITAM} strokeWidth={84} strokeLinecap="round" fill="none" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={320 + i * 18} cy={-22} rx={8} ry={46} fill="#2a1408" />)}
    {/* genggaman */}
    <g transform={`translate(0 ${g})`}>
      <path d="M -170 -60 C -100 -100 60 -100 140 -60 C 180 -20 170 60 100 80 C 20 100 -100 96 -160 60 C -200 20 -200 -30 -170 -60 Z" fill={HITAM} />
      {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M ${-60 + i * 50} -84 C ${-40 + i * 50} -40 ${-36 + i * 50} 30 ${-56 + i * 50} 80`} stroke="#000" strokeWidth={6} fill="none" />
        <path d={`M ${-40 + i * 50} 82 l ${18} ${26 + i * 4}`} stroke="#c0a880" strokeWidth={4} opacity={0.6} /></g>)}
      <path d="M -170 -60 C -100 -100 60 -100 140 -60" stroke={sorot} strokeOpacity={0.65} strokeWidth={5} fill="none" />
    </g>
  </g>);
};

/** Bungkusan kain kafan kecil di dasar liang, tali di ujung kepala; kain bergerak pelan seperti ada yang bernapas di dalam */
export const KafanKecil: React.FC<{ x: number; y: number; s?: number; t: number; gerak?: number; sorot?: string }> = ({ x, y, s = 1, t, gerak = 1, sorot = '#ffc888' }) => {
  const id = uid(), n = 1 + 0.04 * gerak * sn(t * 2.2), d = 4 * gerak * sn(t * 1.3);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8dcc0" /><stop offset="0.6" stopColor="#a09078" /><stop offset="1" stopColor="#3a3024" /></linearGradient></defs>
    <path d="M -700 -300 L 700 -300 L 600 200 L -600 200 Z" fill="#0a0503" />
    {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={-600 + R(i, 1) * 1200} cy={-280 + R(i, 2) * 480} rx={20 + R(i, 3) * 30} ry={8 + R(i, 4) * 10} fill="#1e0e06" />)}
    <path d={`M -300 40 C -320 ${-60 * n} -200 ${-100 * n} 0 ${-96 * n + d} C 200 ${-92 * n} 320 -50 320 30 C 300 90 160 110 0 108 C -180 106 -290 96 -300 40 Z`} fill={`url(#${id})`} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-220 + i * 100} ${-80 * n} Q ${-200 + i * 100 + d} 10 ${-226 + i * 100} 100`} stroke="#5a4a38" strokeWidth={3} fill="none" opacity={0.5} />)}
    {[-200, 220].map((px, i) => <g key={i}><path d={`M ${px} ${-90 * n} L ${px} 104`} stroke="#3a2a1a" strokeWidth={7} /><path d={`M ${px} ${-90 * n} q ${i ? 30 : -30} -20 ${i ? 50 : -50} -6 M ${px} ${-90 * n} q ${i ? 20 : -20} -40 ${i ? 10 : -10} -54`} stroke="#3a2a1a" strokeWidth={5} fill="none" /></g>)}
    <path d={`M -300 40 C -320 ${-60 * n} -200 ${-100 * n} 0 ${-96 * n + d} C 200 ${-92 * n} 320 -50 320 30`} stroke={sorot} strokeOpacity={0.6} strokeWidth={4} fill="none" />
  </g>);
};
void Nyala;
