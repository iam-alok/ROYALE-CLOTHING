'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useTilt } from '@/hooks/useTilt';
import { useStore } from '@/store/useStore';
import { useHydrated } from '@/hooks/useHydrated';
import RatingStars from './RatingStars';
import PriceTag from './PriceTag';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { ref, tilt, onMouseMove, onMouseLeave, disabled } = useTilt(10);
  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const wishlist = useStore((s) => s.wishlist);
  const hydrated = useHydrated();

  const wished = hydrated && wishlist.includes(product.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[0], 1);
    useStore.getState().openCart();
  };

  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      style={{
        transform: disabled
          ? undefined
          : `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transformStyle: 'preserve-3d',
      }}
      className="group relative"
    >
      <Link href={`/product/${product.id}`} className="block">
        <div className="glass overflow-hidden rounded-xl2 p-3 transition-shadow duration-300 group-hover:shadow-neon">
          {/* Image */}
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Badges */}
            <div className="absolute left-3 top-3 flex flex-col gap-2">
              {product.trending && (
                <span className="rounded-full bg-gold-gradient px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black shadow-gold">
                  Trending
                </span>
              )}
              {product.onSale && (
                <span className="rounded-full bg-accent-gradient px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-neon">
                  Sale
                </span>
              )}
            </div>

            {/* Wishlist */}
            <button
              aria-label="Toggle wishlist"
              onClick={handleWish}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md transition-colors hover:bg-black/70"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill={wished ? '#b388ff' : 'none'}
                stroke={wished ? '#b388ff' : 'white'}
                strokeWidth="2"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
              </svg>
            </button>

            {/* Add to cart on hover */}
            <div className="absolute inset-x-3 bottom-3 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <button
                onClick={handleAdd}
                className="w-full rounded-full bg-white/90 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-white"
              >
                Add to Cart
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="mt-4 space-y-2 px-1 pb-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] uppercase tracking-widest text-accent/80">
                {product.type}
              </p>
              <RatingStars rating={product.rating} size={12} showValue={false} />
            </div>
            <h3 className="truncate font-display text-base text-white">
              {product.name}
            </h3>
            <PriceTag product={product} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
