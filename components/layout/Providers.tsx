'use client';

import { ReactNode } from 'react';

// Hydration-safe wrapper. The Zustand store already guards persistence,
// so this primarily exists as a single client boundary for app chrome.
export default function Providers({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
