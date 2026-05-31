'use client';

import LoadingScreen from '@/components/ui/LoadingScreen';

export default function Loader3D() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-base/60">
      <LoadingScreen label="ROYALE" />
    </div>
  );
}
