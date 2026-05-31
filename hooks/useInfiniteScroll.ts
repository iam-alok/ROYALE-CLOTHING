'use client';

import { useEffect, useRef, useState } from 'react';

export function useInfiniteScroll(total: number, pageSize = 8) {
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const hasMore = visibleCount < total;

  useEffect(() => {
    setVisibleCount(Math.min(pageSize, total) || pageSize);
  }, [total, pageSize]);

  useEffect(() => {
    if (!hasMore) return;
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((c) => Math.min(c + pageSize, total));
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, pageSize, total]);

  return { visibleCount, sentinelRef, hasMore };
}
