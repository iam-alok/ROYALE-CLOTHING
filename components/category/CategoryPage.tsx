'use client';

import { useMemo, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { runQuery, filterByCategory, priceBounds, page } from '@/lib/catalog';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import ProductCard from '@/components/product/ProductCard';
import { ProductCardSkeleton } from '@/components/ui/Skeleton';
import FilterPanel from './FilterPanel';
import SortControl from './SortControl';
import SearchBar from './SearchBar';
import EmptyResult from './EmptyResult';
import type { Category, FilterState, SortKey } from '@/types';

const banners: Record<Category, { title: string; img: string; tagline: string }> = {
  men: {
    title: 'Men',
    tagline: 'Sharp tailoring meets street-forward edge.',
    img: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1600&q=80',
  },
  women: {
    title: 'Women',
    tagline: 'Fluid silhouettes, fearless statements.',
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80',
  },
  boys: {
    title: 'Boys',
    tagline: 'Built tough for every adventure.',
    img: 'https://images.unsplash.com/photo-1503944168849-8bf86875bbd8?auto=format&fit=crop&w=1600&q=80',
  },
  girls: {
    title: 'Girls',
    tagline: 'Playful, bright, and beautifully made.',
    img: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=1600&q=80',
  },
  kids: {
    title: 'Kids',
    tagline: 'Soft comfort for little legends.',
    img: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1600&q=80',
  },
};

interface CategoryPageProps {
  category: Category;
  initialSort?: SortKey;
}

export default function CategoryPage({ category, initialSort = 'featured' }: CategoryPageProps) {
  const bounds = useMemo(
    () => priceBounds(filterByCategory(products, category)),
    [category]
  );

  const [filter, setFilter] = useState<FilterState>({
    types: [],
    minPrice: bounds.min,
    maxPrice: bounds.max,
  });
  const [sort, setSort] = useState<SortKey>(initialSort);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Simulate a brief load to show skeletons.
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, [category]);

  const results = useMemo(
    () => runQuery(products, { category, filter, sort, search }),
    [category, filter, sort, search]
  );

  const { visibleCount, sentinelRef, hasMore } = useInfiniteScroll(
    results.length,
    8
  );

  const visible = page(results, 0, visibleCount);
  const banner = banners[category];

  return (
    <div className="pt-24">
      {/* Category banner */}
      <section className="relative mx-auto mb-12 flex h-[42vh] max-w-7xl items-end overflow-hidden rounded-b-xl3 px-4 sm:px-6 lg:px-8">
        <Image src={banner.img} alt={banner.title} fill sizes="100vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/40 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 pb-10"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.4em] text-accent">
            Collection
          </p>
          <h1 className="font-display text-5xl font-bold text-white sm:text-7xl">
            {banner.title}
          </h1>
          <p className="mt-2 text-white/65">{banner.tagline}</p>
        </motion.div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        {/* Controls bar */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <SearchBar value={search} onChange={setSearch} />
          <div className="flex items-center justify-between gap-4">
            <SortControl sort={sort} onChange={setSort} />
            <span className="text-sm text-white/50">
              {results.length} item{results.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          <FilterPanel filter={filter} bounds={bounds} onChange={setFilter} />

          <div>
            {loading ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            ) : results.length === 0 ? (
              <EmptyResult />
            ) : (
              <>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {visible.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>

                {hasMore && (
                  <div
                    ref={sentinelRef}
                    className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
                  >
                    {Array.from({ length: 3 }).map((_, i) => (
                      <ProductCardSkeleton key={`more-${i}`} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
