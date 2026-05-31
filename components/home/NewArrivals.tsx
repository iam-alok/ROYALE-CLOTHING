'use client';

import ProductCarousel from '@/components/product/ProductCarousel';
import SectionHeading from './SectionHeading';
import { getNewArrivals } from '@/lib/catalog';

export default function NewArrivals() {
  const products = getNewArrivals(10);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Just Landed"
        title="New Arrivals"
        subtitle="Fresh drops added to the vault. Be the first to wear them."
        href="/men"
      />
      <ProductCarousel products={products} />
    </section>
  );
}
