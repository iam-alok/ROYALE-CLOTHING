'use client';

import Image from 'next/image';
import { useStore } from '@/store/useStore';
import { effectiveUnitPrice } from '@/lib/price';
import { formatPrice } from '@/lib/format';
import type { CartItem } from '@/types';

export default function CartLineItem({ item }: { item: CartItem }) {
  const increment = useStore((s) => s.incrementQty);
  const decrement = useStore((s) => s.decrementQty);
  const remove = useStore((s) => s.removeFromCart);

  const { product, size, color, quantity } = item;
  const unit = effectiveUnitPrice(product);

  return (
    <div className="flex gap-3 border-b border-white/10 py-4">
      <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden rounded-xl">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-sm font-medium text-white">{product.name}</h4>
          <button
            aria-label="Remove item"
            onClick={() => remove(product.id, size, color)}
            className="text-white/40 transition-colors hover:text-accent"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <p className="mt-0.5 text-xs text-white/50">
          {size} · {color}
        </p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center gap-1 rounded-full border border-white/15">
            <button
              aria-label="Decrease quantity"
              onClick={() => decrement(product.id, size, color)}
              className="flex h-7 w-7 items-center justify-center text-white/70 hover:text-white"
            >
              −
            </button>
            <span className="w-5 text-center text-sm text-white">{quantity}</span>
            <button
              aria-label="Increase quantity"
              onClick={() => increment(product.id, size, color)}
              className="flex h-7 w-7 items-center justify-center text-white/70 hover:text-white"
            >
              +
            </button>
          </div>
          <span className="text-sm font-semibold text-white">
            {formatPrice(unit * quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
