import { formatPrice, discountPercent } from '@/lib/format';
import type { Product } from '@/types';

interface PriceTagProps {
  product: Product;
  size?: 'sm' | 'lg';
}

export default function PriceTag({ product, size = 'sm' }: PriceTagProps) {
  const hasDiscount =
    product.discountPrice != null && product.discountPrice < product.price;

  const big = size === 'lg';

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={`font-semibold ${big ? 'text-2xl' : 'text-base'} text-white`}
      >
        {formatPrice(hasDiscount ? product.discountPrice! : product.price)}
      </span>
      {hasDiscount && (
        <>
          <span
            className={`text-white/40 line-through ${big ? 'text-base' : 'text-xs'}`}
          >
            {formatPrice(product.price)}
          </span>
          <span
            className={`rounded-full bg-accent/20 px-2 py-0.5 font-semibold text-accent ${
              big ? 'text-xs' : 'text-[10px]'
            }`}
          >
            -{discountPercent(product.price, product.discountPrice!)}%
          </span>
        </>
      )}
    </div>
  );
}
