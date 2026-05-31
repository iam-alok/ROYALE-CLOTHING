'use client';

import { useRef, useState, useCallback } from 'react';
import { rafThrottle } from '@/lib/throttle';
import { useReducedMotion } from './useReducedMotion';

interface Tilt {
  rotateX: number;
  rotateY: number;
}

export function useTilt(max = 12) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState<Tilt>({ rotateX: 0, rotateY: 0 });
  const reduced = useReducedMotion();

  const update = useCallback(
    rafThrottle((clientX: number, clientY: number) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      setTilt({
        rotateX: (0.5 - py) * max * 2,
        rotateY: (px - 0.5) * max * 2,
      });
    }),
    [max]
  );

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (reduced) return;
      update(e.clientX, e.clientY);
    },
    [reduced, update]
  );

  const onMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0 });
  }, []);

  return { ref, tilt, onMouseMove, onMouseLeave, disabled: reduced };
}
