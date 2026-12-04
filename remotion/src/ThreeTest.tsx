import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useCurrentFrame, useVideoConfig } from 'remotion';

// Uji three.js: kotak kayu berputar dengan lampu hangat.
export const ThreeTest: React.FC = () => {
  const f = useCurrentFrame(), { width, height } = useVideoConfig();
  return (
    <ThreeCanvas width={width} height={height} camera={{ position: [0, 0, 6], fov: 40 }} style={{ background: '#0b0806' }}>
      <ambientLight intensity={0.25} />
      <pointLight position={[3, 3, 4]} intensity={60} color="#f0a647" />
      <mesh rotation={[f / 40, f / 30, 0]}><boxGeometry args={[2, 2, 2]} /><meshStandardMaterial color="#6a4d30" roughness={0.8} /></mesh>
    </ThreeCanvas>
  );
};
