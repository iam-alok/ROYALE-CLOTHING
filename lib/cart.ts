import { effectiveUnitPrice } from './price';
import type { CartItem, Product, LineKey } from '@/types';

export const lineKey = (id: string, size: string, color: string): LineKey =>
  `${id}__${size}__${color}`;

const keyOf = (it: CartItem) => lineKey(it.product.id, it.size, it.color);

// Dedupe by (id,size,color): increment quantity instead of duplicating.
export function addItem(
  items: CartItem[],
  p: Product,
  size: string,
  color: string,
  qty = 1
): CartItem[] {
  const k = lineKey(p.id, size, color);
  const idx = items.findIndex((it) => keyOf(it) === k);
  if (idx === -1) return [...items, { product: p, size, color, quantity: qty }];
  return items.map((it, i) =>
    i === idx ? { ...it, quantity: it.quantity + qty } : it
  );
}

export function removeItem(
  items: CartItem[],
  id: string,
  size: string,
  color: string
): CartItem[] {
  const k = lineKey(id, size, color);
  return items.filter((it) => keyOf(it) !== k);
}

export function incQty(
  items: CartItem[],
  id: string,
  size: string,
  color: string
): CartItem[] {
  const k = lineKey(id, size, color);
  return items.map((it) =>
    keyOf(it) === k ? { ...it, quantity: it.quantity + 1 } : it
  );
}

// Never drop below 1.
export function decQty(
  items: CartItem[],
  id: string,
  size: string,
  color: string
): CartItem[] {
  const k = lineKey(id, size, color);
  return items.map((it) =>
    keyOf(it) === k ? { ...it, quantity: Math.max(1, it.quantity - 1) } : it
  );
}

export const cartTotal = (items: CartItem[]): number =>
  items.reduce(
    (sum, it) => sum + effectiveUnitPrice(it.product) * it.quantity,
    0
  );

// Distinct line items.
export const cartCount = (items: CartItem[]): number => items.length;

// Total units across all line items.
export const cartUnits = (items: CartItem[]): number =>
  items.reduce((n, it) => n + it.quantity, 0);
