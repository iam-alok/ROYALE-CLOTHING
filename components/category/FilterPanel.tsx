'use client';

import { PRODUCT_TYPES } from '@/data/products';
import type { FilterState, ProductType } from '@/types';

interface FilterPanelProps {
  filter: FilterState;
  bounds: { min: number; max: number };
  onChange: (next: FilterState) => void;
}

export default function FilterPanel({ filter, bounds, onChange }: FilterPanelProps) {
  const toggleType = (type: ProductType) => {
    const types = filter.types.includes(type)
      ? filter.types.filter((t) => t !== type)
      : [...filter.types, type];
    onChange({ ...filter, types });
  };

  return (
    <aside className="glass h-fit rounded-xl2 p-5">
      <h3 className="font-display text-lg text-white">Filters</h3>

      {/* Type filter */}
      <div className="mt-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent/80">
          Product Type
        </p>
        <div className="flex flex-wrap gap-2">
          {PRODUCT_TYPES.map((type) => {
            const active = filter.types.includes(type);
            return (
              <button
                key={type}
                onClick={() => toggleType(type)}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  active
                    ? 'border-accent bg-accent/20 text-white shadow-neon'
                    : 'border-white/15 text-white/65 hover:border-white/35'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price filter */}
      <div className="mt-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent/80">
          Max Price: ${filter.maxPrice}
        </p>
        <input
          type="range"
          min={bounds.min}
          max={bounds.max}
          value={filter.maxPrice}
          onChange={(e) =>
            onChange({ ...filter, maxPrice: Number(e.target.value) })
          }
          className="w-full accent-[#7c4dff]"
        />
        <div className="mt-1 flex justify-between text-xs text-white/45">
          <span>${bounds.min}</span>
          <span>${bounds.max}</span>
        </div>
      </div>

      <button
        onClick={() =>
          onChange({ types: [], minPrice: bounds.min, maxPrice: bounds.max })
        }
        className="mt-6 w-full rounded-full border border-white/15 py-2 text-xs text-white/70 hover:border-accent hover:text-white"
      >
        Reset Filters
      </button>
    </aside>
  );
}
