import React from 'react';
import { lag, ease, handheld } from './life';

/** Kamera yang mengikuti subjek. follow(t) = posisi dunia subjek [x,y]. Gerak dihaluskan (lag), melihat sedikit
 *  ke depan arah gerak (lead), zoom bisa dianimasikan lewat zoom(t), plus getar tangan-bebas opsional.
 *  Anak digambar di koordinat DUNIA; layar W×H dengan subjek di (cx,cy). */
export const Cam: React.FC<{
  t: number; W: number; H: number; follow: (t: number) => [number, number];
  zoom?: (t: number) => number; tau?: number; lead?: number; cx?: number; cy?: number; shake?: number;
  children: (cam: { x: number; y: number; z: number }) => React.ReactNode;
}> = ({ t, W, H, follow, zoom = () => 1, tau = 0.45, lead = 0.6, cx = 0.45, cy = 0.62, shake = 0.6, children }) => {
  const fx = (u: number) => follow(u)[0], fy = (u: number) => follow(u)[1];
  const vx = (fx(t + 0.15) - fx(t - 0.15)) / 0.3;
  const x = lag(fx, t, tau) + vx * lead * 0.5, y = lag(fy, t, tau * 1.4);
  const z = lag(zoom, t, 0.35), h = handheld(t, shake);
  return (<g transform={`translate(${W * cx + h.x} ${H * cy + h.y}) rotate(${h.r}) scale(${z}) translate(${-x} ${-y})`}>{children({ x, y, z })}</g>);
};
export { ease };
