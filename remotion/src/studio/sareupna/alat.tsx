import React, { useId } from 'react';
// Alat gambar khusus "Layangan Sareupna": palet, angin, nyala api, lapisan kabur, bayangan tanah dan bayangan dinding.
// Semua dibuat baru untuk video ini (tidak memakai aset studio lama). (x, y) = tengah bawah, s = skala, t = detik.

export const R = (a: number, b = 0) => { const x = Math.sin(a * 91.7 + b * 277.3 + 5.1) * 24634.6345; return x - Math.floor(x); };
export const sn = Math.sin, cs = Math.cos;
export const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const x = cl(u); return x * x * (3 - 2 * x); };
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const uid = () => 'sr' + useId().replace(/[^a-zA-Z0-9]/g, '');
export const HITAM = '#0b0503';

export type Pal = { langit: [string, string, string, string]; matahari: string; sinar: string; kabut: string; lapis: [string, string, string, string]; air: string };
export const PS: Record<'senja' | 'surup' | 'gelap', Pal> = {
  /** matahari masih di atas bukit: merah jingga hangat */
  senja: { langit: ['#2c1420', '#7c2a1e', '#d8612a', '#f7a24c'], matahari: '#fff0c4', sinar: '#ffc27a', kabut: '#f3a362', lapis: ['#8a3a22', '#55210f', '#2a1008', '#0d0503'], air: '#f2955a' },
  /** matahari tepat terbenam: merah tua, kabut ungu kemerahan */
  surup: { langit: ['#160b14', '#4a1a1c', '#a43a22', '#e2743a'], matahari: '#ffd9a0', sinar: '#ff9e58', kabut: '#c8603a', lapis: ['#5e2418', '#38140c', '#1c0906', '#080302'], air: '#c8603a' },
  /** sisa cahaya di balik bambu: hampir gelap, satu sorot jingga */
  gelap: { langit: ['#0a0608', '#24100e', '#5e2214', '#a84a24'], matahari: '#ffcf8e', sinar: '#e8823e', kabut: '#8a4028', lapis: ['#3a160e', '#220c07', '#120604', '#050201'], air: '#8a4028' },
};

/** angin pelan: ayunan halus 0..1 kali kuat (bawaan pelan) */
export const angin = (t: number, seed = 0, kuat = 1) => kuat * (0.6 * sn(t * 0.9 + seed) + 0.3 * sn(t * 2.1 + seed * 1.7) + 0.1 * sn(t * 4.3 + seed * 3.1));
/** nyala api 0.82..1.06: tiga gelombang tak sebanding + kedip acak kecil */
export const nyala = (t: number, seed = 0) => 0.92 + 0.06 * sn(t * 10.7 + seed) + 0.035 * sn(t * 23.1 + 1.7 + seed) + 0.02 * sn(t * 47 + seed * 2) - 0.05 * Math.max(0, sn(t * 2.3 + seed) - 0.93) * 12;

/** Lapisan dengan tepi lembut (kelir): blur = jarak dari layar. */
export const Lapis: React.FC<{ blur?: number; op?: number; children: React.ReactNode }> = ({ blur = 0, op = 1, children }) => {
  const id = uid();
  if (blur <= 0.01) return <g opacity={op}>{children}</g>;
  return <g opacity={op}><defs><filter id={id} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={blur} /></filter></defs><g filter={`url(#${id})`}>{children}</g></g>;
};

/** Siluet tokoh: isi hitam, tepi sedikit kabur, garis cahaya tipis hangat dari sisi lampu (arah = -1 kiri, 1 kanan). */
export const Bayangan: React.FC<{ tepi?: number; sorot?: string; arah?: number; kuat?: number; children: React.ReactNode }> = ({ tepi = 1.3, sorot = '#ffb468', arah = 0, kuat = 0.55, children }) => {
  const id = uid();
  return (<g><defs><filter id={id} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation={tepi} result="a" />
    <feFlood floodColor={HITAM} /><feComposite in2="a" operator="in" result="isi" />
    <feOffset in="a" dx={-arah * 3} dy={1} result="geser" /><feComposite in="a" in2="geser" operator="out" result="tepi" />
    <feFlood floodColor={sorot} floodOpacity={arah ? kuat : 0} /><feComposite in2="tepi" operator="in" result="rim" />
    <feMerge><feMergeNode in="isi" /><feMergeNode in="rim" /></feMerge></filter></defs>
    <g filter={`url(#${id})`}>{children}</g></g>);
};

/** Bayangan jatuh di tanah dari matahari rendah: isi diratakan, dibalik ke bawah, condong menjauhi cahaya. */
export const BayangTanah: React.FC<{ x: number; y: number; arah: number; panjang?: number; op?: number; blur?: number; children: React.ReactNode }> = ({ x, y, arah, panjang = 0.22, op = 0.55, blur = 4, children }) => {
  const id = uid();
  return (<g><defs><filter id={id} filterUnits="userSpaceOnUse" x={x - 3200} y={y - 300} width={6400} height={700}><feFlood floodColor="#050201" /><feComposite in2="SourceAlpha" operator="in" /><feGaussianBlur stdDeviation={blur} /></filter></defs>
    {/* filter di luar transformasi: transform membalik sumbu y, region filter harus tetap di ruang biasa */}
    <g opacity={op} filter={`url(#${id})`}><g transform={`translate(${x} ${y}) matrix(1 0 ${arah * 2.6} ${-panjang} 0 0) translate(${-x} ${-y})`}>{children}</g></g></g>);
};

/** Bayangan raksasa di dinding: isi diperbesar k kali dari titik kaki menjauhi lampu (lx), sangat kabur. */
export const BayangDinding: React.FC<{ lx: number; kaki: number; k?: number; blur?: number; op?: number; geser?: number; children: React.ReactNode }> = ({ lx, kaki, k = 1.8, blur = 16, op = 0.7, geser = 0, children }) => {
  const id = uid();
  return (<g><defs><filter id={id} x="-60%" y="-60%" width="220%" height="220%"><feFlood floodColor="#090302" /><feComposite in2="SourceAlpha" operator="in" /><feGaussianBlur stdDeviation={blur} /></filter></defs>
    <g opacity={op} filter={`url(#${id})`} transform={`translate(${geser} 0) translate(${lx} ${kaki}) scale(${k}) translate(${-lx} ${-kaki})`}>{children}</g></g>);
};

/** Pita kabut tipis yang bergeser pelan */
export const Kabut: React.FC<{ y: number; c: string; op?: number; t: number; tebal?: number; W?: number }> = ({ y, c, op = 0.3, t, tebal = 90, W = 1080 }) => {
  const id = uid();
  return (<g><defs><filter id={id} x="-10%" y="-200%" width="120%" height="500%"><feGaussianBlur stdDeviation={tebal * 0.45} /></filter></defs>
    <g filter={`url(#${id})`} opacity={op}>{[0, 1, 2, 3].map((i) => { const dx = ((t * (6 + i * 3) + R(i, 4) * W) % (W * 1.6)) - W * 0.3; return <ellipse key={i} cx={dx} cy={y + (R(i, 2) - 0.5) * tebal * 0.6} rx={W * 0.45} ry={tebal * (0.4 + R(i, 7) * 0.3)} fill={c} />; })}
      <rect x={-100} y={y - tebal * 0.25} width={W + 200} height={tebal * 0.5} fill={c} opacity={0.6} /></g></g>);
};

/** Tekstur kain layar kelir: serat halus + noda, ditumpuk dengan multiply */
export const KainLayar: React.FC<{ W?: number; H?: number; op?: number }> = ({ W = 1080, H = 1920, op = 0.18 }) => {
  const id = uid();
  return (<g><defs><filter id={id} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0035 0.02" numOctaves={3} seed={13} /><feColorMatrix type="matrix" values="0 0 0 0 0.22  0 0 0 0 0.1  0 0 0 0 0.05  0 0 0 2.4 -1" /></filter></defs>
    <rect width={W} height={H} filter={`url(#${id})`} opacity={op} style={{ mixBlendMode: 'multiply' }} /></g>);
};

/** Pendar cahaya bulat (untuk matahari, pintu, api) ditambahkan dengan screen */
export const Pendar: React.FC<{ x: number; y: number; r: number; c: string; op?: number }> = ({ x, y, r, c, op = 1 }) => {
  const id = uid();
  return (<g style={{ mixBlendMode: 'screen' }} opacity={op}><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.85} /><stop offset="0.3" stopColor={c} stopOpacity={0.3} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>);
};

/** Garis tepi putih tipis bercahaya untuk tokoh di sampul */
export const TepiCahaya: React.FC<{ tebal?: number; children: React.ReactNode }> = ({ tebal = 3, children }) => {
  const id = uid();
  return (<g><defs><filter id={id} x="-30%" y="-30%" width="160%" height="160%">
    <feMorphology in="SourceAlpha" operator="dilate" radius={tebal} result="d" /><feComposite in="d" in2="SourceAlpha" operator="out" result="r" />
    <feFlood floodColor="#fff6e6" /><feComposite in2="r" operator="in" result="garis" />
    <feGaussianBlur in="garis" stdDeviation={tebal * 2.2} result="glow" />
    <feMerge><feMergeNode in="glow" /><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /><feMergeNode in="garis" /></feMerge></filter></defs>
    <g filter={`url(#${id})`}>{children}</g></g>);
};
