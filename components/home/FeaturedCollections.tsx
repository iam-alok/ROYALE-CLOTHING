'use client';

import ProductGrid from '@/components/product/ProductGrid';
import SectionHeading from './SectionHeading';
import { getFeatured } from '@/lib/catalog';

export default function FeaturedCollections() {
  const products = getFeatured(8);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Editor's Picks"
        title="Featured Collections"
        subtitle="Highest-rated designs, hand-selected by our style team."
        href="/women"
      />
      <ProductGrid products={products} />
    </section>
  );
}
