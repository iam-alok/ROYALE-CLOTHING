'use client';

interface QuantitySelectorProps {
  quantity: number;
  onChange: (qty: number) => void;
}

export default function QuantitySelector({ quantity, onChange }: QuantitySelectorProps) {
  return (
    <div>
      <p className="mb-3 text-sm font-medium text-white/80">Quantity</p>
      <div className="inline-flex items-center gap-2 rounded-full border border-white/15">
        <button
          aria-label="Decrease quantity"
          onClick={() => onChange(Math.max(1, quantity - 1))}
          className="flex h-10 w-10 items-center justify-center text-lg text-white/70 hover:text-white"
        >
          −
        </button>
        <span className="w-8 text-center text-white">{quantity}</span>
        <button
          aria-label="Increase quantity"
          onClick={() => onChange(quantity + 1)}
          className="flex h-10 w-10 items-center justify-center text-lg text-white/70 hover:text-white"
        >
          +
        </button>
      </div>
    </div>
  );
}
