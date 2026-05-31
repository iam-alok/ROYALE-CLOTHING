'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { searchCatalog } from '@/lib/catalog';
import ProductCard from '@/components/product/ProductCard';

export default function SearchOverlay() {
  const isSearchOpen = useStore((s) => s.isSearchOpen);
  const closeSearch = useStore((s) => s.closeSearch);
  const [query, setQuery] = useState('');

  const results = useMemo(
    () => (query.trim() ? searchCatalog(query) : []),
    [query]
  );

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="glass-strong fixed inset-0 z-[100] overflow-y-auto"
        >
          <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            <div className="flex items-center gap-4">
              <div className="flex flex-1 items-center gap-3 border-b border-white/15 pb-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#b388ff" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
                </svg>
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for hoodies, sneakers, dresses…"
                  className="w-full bg-transparent font-display text-xl text-white placeholder-white/30 outline-none sm:text-2xl"
                />
              </div>
              <button
                aria-label="Close search"
                onClick={() => {
                  closeSearch();
                  setQuery('');
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full text-white/80 hover:bg-white/10"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="mt-8">
              {query.trim() === '' ? (
                <p className="text-center text-white/40">
                  Start typing to explore the collection.
                </p>
              ) : results.length === 0 ? (
                <p className="text-center text-white/50">
                  No results for “{query}”. Try another search.
                </p>
              ) : (
                <>
                  <p className="mb-5 text-sm text-white/50">
                    {results.length} result{results.length > 1 ? 's' : ''}
                  </p>
                  <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                    {results.map((p) => (
                      <div key={p.id} onClick={() => closeSearch()}>
                        <ProductCard product={p} />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
