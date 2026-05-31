'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import GradientBlob from './GradientBlob';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function BlobCanvas() {
  const reduced = useReducedMotion();

  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#7c4dff" />
        <pointLight position={[-5, -3, 2]} intensity={1.6} color="#e8c87e" />
        <GradientBlob position={[-3, 1, 0]} color="#7c4dff" scale={2.6} reduced={reduced} />
        <GradientBlob position={[3.5, -1.5, -1]} color="#b388ff" scale={2} reduced={reduced} speed={0.8} />
      </Suspense>
    </Canvas>
  );
}
