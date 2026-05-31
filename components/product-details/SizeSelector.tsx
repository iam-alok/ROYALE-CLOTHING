'use client';

interface SizeSelectorProps {
  sizes: string[];
  selected: string | null;
  onSelect: (size: string) => void;
}

export default function SizeSelector({ sizes, selected, onSelect }: SizeSelectorProps) {
  return (
    <div>
      <p className="mb-3 text-sm font-medium text-white/80">Size</p>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const active = selected === size;
          return (
            <button
              key={size}
              onClick={() => onSelect(size)}
              className={`min-w-[3rem] rounded-xl border px-4 py-2.5 text-sm transition-colors ${
                active
                  ? 'border-accent bg-accent/20 text-white shadow-neon'
                  : 'border-white/15 text-white/70 hover:border-white/40'
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}
