'use client';

import dynamic from 'next/dynamic';
import Loader3D from './Loader3D';

// Three.js / R3F loaded client-only (ssr:false), with a loading screen.
const HeroScene = dynamic(() => import('./HeroScene'), {
  ssr: false,
  loading: () => <Loader3D />,
});

export default function HeroSceneLoader() {
  return <HeroScene />;
}
