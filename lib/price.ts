import type { Product } from '@/types';

// Effective unit price = discountPrice when present, else list price.
export const effectiveUnitPrice = (p: Product): number =>
  p.discountPrice ?? p.price;
