'use client';

import ProductGrid from '@/components/product/ProductGrid';
import SectionHeading from './SectionHeading';
import { getOnSale } from '@/lib/catalog';

export default function LimitedEdition() {
  const products = getOnSale(8);

  return (
    <section className="relative overflow-hidden py-20">
      <div className="pointer-events-none absolute inset-0 bg-lux-radial opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="While Stocks Last"
          title="Limited Edition"
          subtitle="Exclusive runs at exclusive prices. Once they're gone, they're gone."
          href="/women"
        />
        <ProductGrid products={products} />
      </div>
    </section>
  );
}
