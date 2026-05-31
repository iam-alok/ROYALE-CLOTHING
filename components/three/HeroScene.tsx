'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import FloatingGarment from './FloatingGarment';
import Particles from './Particles';
import GradientBlob from './GradientBlob';
import { rafThrottle } from '@/lib/throttle';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// Camera reacts to a throttled, normalized mouse position.
function MouseParallax({ reduced }: { reduced: boolean }) {
  const { camera, gl } = useThree();
  const target = useRef({ x: 0, y: 0 });

  if (!reduced) {
    const handler = rafThrottle((x: number, y: number) => {
      target.current.x = x;
      target.current.y = y;
    });
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      handler(nx, ny);
    };
    gl.domElement.addEventListener('pointermove', onMove);
  }

  useFrame(() => {
    if (reduced) return;
    camera.position.x += (target.current.x * 1.4 - camera.position.x) * 0.05;
    camera.position.y += (-target.current.y * 1.0 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function HeroScene() {
  const reduced = useReducedMotion();

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
      }}
    >
      <Suspense fallback={null}>
        {/* Cinematic lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 6, 4]} intensity={2.2} color="#ffffff" />
        <pointLight position={[-6, -3, 2]} intensity={3} color="#7c4dff" />
        <pointLight position={[6, 4, -3]} intensity={2.4} color="#e8c87e" />
        <spotLight
          position={[0, 8, 4]}
          angle={0.4}
          penumbra={1}
          intensity={1.6}
          color="#b388ff"
        />

        <FloatingGarment reduced={reduced} />
        <GradientBlob position={[-4, -1.5, -3]} color="#7c4dff" scale={2.4} reduced={reduced} />
        <GradientBlob position={[4.5, 2, -4]} color="#b388ff" scale={1.8} reduced={reduced} speed={0.9} />
        <Particles count={1200} reduced={reduced} />

        <Environment preset="city" />
      </Suspense>

      <MouseParallax reduced={reduced} />
    </Canvas>
  );
}
