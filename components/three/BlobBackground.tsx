'use client';

import dynamic from 'next/dynamic';

// A lightweight client-only ambient 3D blob field for section backgrounds.
const BlobCanvas = dynamic(() => import('./BlobCanvas'), { ssr: false });

export default function BlobBackground({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 -z-10 ${className}`}>
      <BlobCanvas />
    </div>
  );
}
