'use client';

import { formatPrice } from '@/lib/format';

interface CartSummaryProps {
  total: number;
}

export default function CartSummary({ total }: CartSummaryProps) {
  const shipping = total > 200 || total === 0 ? 0 : 12;

  return (
    <div className="space-y-3 border-t border-white/10 pt-4">
      <div className="flex justify-between text-sm text-white/60">
        <span>Subtotal</span>
        <span>{formatPrice(total)}</span>
      </div>
      <div className="flex justify-between text-sm text-white/60">
        <span>Shipping</span>
        <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
      </div>
      <div className="flex justify-between border-t border-white/10 pt-3 text-base font-semibold text-white">
        <span>Total</span>
        <span>{formatPrice(total + shipping)}</span>
      </div>
    </div>
  );
}
