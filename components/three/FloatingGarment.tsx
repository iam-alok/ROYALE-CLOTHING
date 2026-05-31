'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface FloatingGarmentProps {
  reduced?: boolean;
}

export default function FloatingGarment({ reduced = false }: FloatingGarmentProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reduced || !group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = t * 0.25;
  });

  const content = (
    <group ref={group}>
      {/* Central abstract garment form: a torus knot reads as flowing fabric */}
      <mesh castShadow>
        <torusKnotGeometry args={[1.1, 0.34, 220, 36]} />
        <MeshDistortMaterial
          color="#7c4dff"
          emissive="#3a1d8a"
          emissiveIntensity={0.4}
          roughness={0.18}
          metalness={0.85}
          distort={reduced ? 0 : 0.3}
          speed={reduced ? 0 : 1.6}
        />
      </mesh>

      {/* Orbiting accent ring */}
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.2, 0.02, 16, 120]} />
        <meshStandardMaterial
          color="#e8c87e"
          emissive="#e8c87e"
          emissiveIntensity={0.6}
          metalness={1}
          roughness={0.2}
        />
      </mesh>

      {/* Floating satellite spheres */}
      {[
        [2.6, 0.6, 0],
        [-2.4, -0.4, 0.8],
        [0.4, 1.9, -1.2],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshStandardMaterial
            color="#b388ff"
            emissive="#b388ff"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </group>
  );

  if (reduced) return content;

  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.1}>
      {content}
    </Float>
  );
}
