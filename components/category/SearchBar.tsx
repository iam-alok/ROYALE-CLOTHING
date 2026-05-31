'use client';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="flex flex-1 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 focus-within:border-accent">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8a8aa0" strokeWidth="2">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
      </svg>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search this category…"
        className="w-full bg-transparent text-sm text-white placeholder-white/40 outline-none"
      />
      {value && (
        <button
          aria-label="Clear search"
          onClick={() => onChange('')}
          className="text-white/40 hover:text-white"
        >
          ×
        </button>
      )}
    </div>
  );
}
