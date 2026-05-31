'use client';

import ProductCarousel from '@/components/product/ProductCarousel';
import SectionHeading from './SectionHeading';
import { getStreetwear } from '@/lib/catalog';

export default function StreetwearCollection() {
  const products = getStreetwear(10);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Off The Streets"
        title="Streetwear Collection"
        subtitle="Techwear edges, oversized energy, after-dark attitude."
        href="/men"
      />
      <ProductCarousel products={products} autoplay />
    </section>
  );
}
