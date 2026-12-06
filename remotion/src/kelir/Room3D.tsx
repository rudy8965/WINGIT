import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, rx = 1, ry = 1) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; return t;
};
const rnd = (i: number) => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };

const Cam: React.FC<{ f: number; n: number }> = ({ f, n }) => {
  const { camera } = useThree(); const p = f / n, e = p * p * (3 - 2 * p);
  camera.position.set(-0.9 + 1.5 * e, 1.25 - 0.1 * e, 3.4 - 1.9 * e); camera.lookAt(0.2 + 0.8 * e, 1.15, -3); return null;
};
const BLK = <meshBasicMaterial color="#030201" />;
const Wiryo: React.FC<{ t: number }> = ({ t }) => (<group position={[-1.3, 0, -0.4]} rotation={[0, -0.25, 0]}>
  <mesh castShadow position={[-0.1, 0.45, 0]}><boxGeometry args={[0.13, 0.9, 0.16]} />{BLK}</mesh><mesh castShadow position={[0.1, 0.45, 0]}><boxGeometry args={[0.13, 0.9, 0.16]} />{BLK}</mesh>
  <mesh castShadow position={[0, 1.2, 0]} rotation={[0, 0, Math.sin(t * 1.3) * 0.01]}><cylinderGeometry args={[0.2, 0.17, 0.62, 16]} />{BLK}</mesh>
  <group position={[0, 1.6, 0]} rotation={[0, Math.sin(t * 0.5 + 1) * 0.08, Math.sin(t * 0.53 + 1.1) * 0.04]}><mesh castShadow><sphereGeometry args={[0.11, 16, 16]} />{BLK}</mesh><mesh castShadow position={[0, 0.1, 0]}><cylinderGeometry args={[0.095, 0.1, 0.1, 16]} />{BLK}</mesh><mesh castShadow position={[0.08, -0.08, 0]}><sphereGeometry args={[0.06, 12, 12]} />{BLK}</mesh></group>
  <mesh castShadow position={[0.3, 1.25, 0]} rotation={[0, 0, -1.35]}><capsuleGeometry args={[0.045, 0.5, 6, 10]} />{BLK}</mesh>
  <mesh position={[0.58, 1.32, 0]}><sphereGeometry args={[0.05, 12, 12]} /><meshBasicMaterial color="#fff0c0" /></mesh></group>);
const Nenek: React.FC<{ t: number }> = ({ t }) => { const sw = Math.sin(t * 3.4) * 0.5 + 0.5; return (<group position={[0.9, 0, -2.4]} rotation={[0, 0.35, 0]}>
  <mesh castShadow position={[0, 0.5, 0]}><cylinderGeometry args={[0.16, 0.42, 1.0, 20]} />{BLK}</mesh><mesh castShadow position={[0, 1.15, 0]}><cylinderGeometry args={[0.17, 0.2, 0.5, 16]} />{BLK}</mesh>
  <mesh castShadow position={[0, 1.55, 0]}><sphereGeometry args={[0.11, 16, 16]} />{BLK}</mesh><mesh castShadow position={[0, 1.72, -0.03]}><sphereGeometry args={[0.075, 12, 12]} />{BLK}</mesh>
  <group position={[-0.15, 1.35, 0.05]} rotation={[0, 0, 0.6 + sw * 1.6]}><mesh castShadow position={[0, 0.3, 0]}><capsuleGeometry args={[0.04, 0.5, 6, 10]} />{BLK}</mesh><mesh castShadow position={[0, 0.62, 0]}><boxGeometry args={[0.22, 0.1, 0.1]} />{BLK}</mesh></group></group>); };

export const Room3D: React.FC = () => {
  const f = useCurrentFrame(), { fps, durationInFrames: n, width, height } = useVideoConfig(), t = f / fps;
  const wall = useMemo(() => tex(512, 512, (g) => { g.fillStyle = '#c98a40'; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(70,35,8,.35)'; g.lineWidth = 3; for (let i = -8; i < 16; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 512, 512); g.moveTo(i * 32 + 512, 0); g.lineTo(i * 32, 512); g.stroke(); } }, 3, 2), []);
  const floor = useMemo(() => tex(512, 512, (g) => { g.fillStyle = '#4a2c12'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#52321a' : '#3e240f'; g.fillRect(i * 64, 0, 64, 512); g.fillStyle = '#150a04'; g.fillRect(i * 64, 0, 4, 512); for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(20,10,4,.5)'; g.fillRect(i * 64 + 10 + k * 8, rnd(i * 9 + k) * 512, 2, 90); } } }, 3, 4), []);
  return (<AbsoluteFill style={{ background: '#0a0603' }}>
    <ThreeCanvas width={width} height={height} shadows camera={{ fov: 42, position: [-0.9, 1.25, 3.4], near: 0.1, far: 40 }} gl={{ antialias: true }}>
      <color attach="background" args={['#0a0603']} /><fog attach="fog" args={['#120a05', 5, 14]} /><Cam f={f} n={n} />
      <ambientLight intensity={0.35} color="#ffcf90" />
      <pointLight position={[-0.7, 1.35, -0.3]} intensity={9} distance={11} decay={1.4} color="#ffd890" castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.002} />
      <pointLight position={[-2.8, 1.6, -1.8]} intensity={2.2} distance={8} color="#e9a850" />
      <mesh position={[0, 0, -2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[7, 9]} /><meshStandardMaterial map={floor} roughness={1} /></mesh>
      <mesh position={[0, 1.6, -4]} receiveShadow><planeGeometry args={[7, 3.2]} /><meshStandardMaterial map={wall} roughness={1} /></mesh>
      <mesh position={[3.5, 1.6, -2]} rotation={[0, -Math.PI / 2, 0]} receiveShadow><planeGeometry args={[9, 3.2]} /><meshStandardMaterial map={wall} roughness={1} /></mesh>
      <mesh position={[-3.5, 1.6, -2]} rotation={[0, Math.PI / 2, 0]} receiveShadow><planeGeometry args={[9, 3.2]} /><meshStandardMaterial map={wall} roughness={1} /></mesh>
      <mesh position={[0, 3.2, -2]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[7, 9]} /><meshStandardMaterial color="#1a0e06" roughness={1} /></mesh>
      {[-2.6, -1.3, 0, 1.3, 2.6].map((x) => <mesh key={x} position={[x, 3.05, -2]} castShadow><boxGeometry args={[0.14, 0.2, 9]} /><meshStandardMaterial color="#100803" /></mesh>)}
      <mesh position={[-3.48, 1.05, -2.6]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[1.1, 2.1]} /><meshBasicMaterial color="#030201" /></mesh>
      <mesh position={[1.0, 1.25, -3.97]}><circleGeometry args={[0.24, 12]} /><meshBasicMaterial color="#040201" /></mesh>
      <Wiryo t={t} /><Nenek t={t} />
    </ThreeCanvas>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 45%, rgba(0,0,0,.65) 100%)' }} />
  </AbsoluteFill>);
};
