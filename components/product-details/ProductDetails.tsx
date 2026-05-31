'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import RatingStars from '@/components/product/RatingStars';
import PriceTag from '@/components/product/PriceTag';
import NeonButton from '@/components/ui/NeonButton';
import ZoomGallery from './ZoomGallery';
import SizeSelector from './SizeSelector';
import ColorSelector from './ColorSelector';
import QuantitySelector from './QuantitySelector';
import DeliveryInfo from './DeliveryInfo';
import Reviews from './Reviews';
import SimilarProducts from './SimilarProducts';
import type { Product } from '@/types';

export default function ProductDetails({ product }: { product: Product }) {
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');

  const addToCart = useStore((s) => s.addToCart);
  const openCart = useStore((s) => s.openCart);

  const validate = () => {
    if (!size || !color) {
      setError('Please select a size and color first.');
      return false;
    }
    setError('');
    return true;
  };

  const handleAdd = () => {
    if (!validate()) return;
    addToCart(product, size!, color!, qty);
    openCart();
  };

  const handleBuyNow = () => {
    if (!validate()) return;
    addToCart(product, size!, color!, qty);
    openCart();
  };

  return (
    <div className="pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-xs text-white/40">
          <Link href="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link href={`/${product.category[0]}`} className="capitalize hover:text-white">
            {product.category[0]}
          </Link>
          <span>/</span>
          <span className="text-white/70">{product.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Gallery */}
          <ZoomGallery images={product.images} name={product.name} />

          {/* Info */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent/80">
              {product.type}
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-4">
              <RatingStars rating={product.rating} />
            </div>

            <div className="mt-6">
              <PriceTag product={product} size="lg" />
            </div>

            <p className="mt-6 leading-relaxed text-white/65">
              {product.description}
            </p>

            <div className="mt-8 space-y-6">
              <SizeSelector sizes={product.sizes} selected={size} onSelect={setSize} />
              <ColorSelector colors={product.colors} selected={color} onSelect={setColor} />
              <QuantitySelector quantity={qty} onChange={setQty} />
            </div>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 rounded-xl border border-accent/40 bg-accent/10 px-4 py-2.5 text-sm text-accent"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <NeonButton variant="solid" className="flex-1" onClick={handleAdd}>
                Add to Cart
              </NeonButton>
              <NeonButton variant="gold" className="flex-1" onClick={handleBuyNow}>
                Buy Now
              </NeonButton>
            </div>

            <DeliveryInfo />
          </div>
        </div>

        <Reviews productId={product.id} rating={product.rating} />
        <SimilarProducts product={product} />
      </div>
    </div>
  );
}
