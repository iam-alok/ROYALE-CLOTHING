'use client';

import type { SortKey } from '@/types';

interface SortControlProps {
  sort: SortKey;
  onChange: (key: SortKey) => void;
}

const options: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function SortControl({ sort, onChange }: SortControlProps) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-xs uppercase tracking-widest text-white/50">
        Sort
      </label>
      <select
        value={sort}
        onChange={(e) => onChange(e.target.value as SortKey)}
        className="rounded-full border border-white/15 bg-surface px-4 py-2 text-sm text-white outline-none focus:border-accent"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-surface">
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
