'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface GradientBlobProps {
  position?: [number, number, number];
  color?: string;
  scale?: number;
  reduced?: boolean;
  speed?: number;
}

export default function GradientBlob({
  position = [0, 0, 0],
  color = '#7c4dff',
  scale = 2,
  reduced = false,
  speed = 0.6,
}: GradientBlobProps) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reduced || !ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t * speed) * 0.4;
    ref.current.rotation.z = t * 0.1;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <sphereGeometry args={[1, 64, 64]} />
      <MeshDistortMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.25}
        roughness={0.4}
        metalness={0.3}
        transparent
        opacity={0.55}
        distort={reduced ? 0 : 0.45}
        speed={reduced ? 0 : 1.5}
      />
    </mesh>
  );
}
