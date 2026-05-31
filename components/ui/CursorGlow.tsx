'use client';

import { useEffect, useRef } from 'react';
import { rafThrottle } from '@/lib/throttle';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const move = rafThrottle((x: number, y: number) => {
      if (ref.current) {
        ref.current.style.transform = `translate(${x - 200}px, ${y - 200}px)`;
      }
    });
    const onMove = (e: PointerEvent) => move(e.clientX, e.clientY);
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 h-[400px] w-[400px] rounded-full opacity-40 blur-[120px]"
      style={{
        background:
          'radial-gradient(circle, rgba(124,77,255,0.5), transparent 70%)',
      }}
    />
  );
}
