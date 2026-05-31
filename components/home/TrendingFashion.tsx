'use client';

import ProductCarousel from '@/components/product/ProductCarousel';
import SectionHeading from './SectionHeading';
import { getTrending } from '@/lib/catalog';

export default function TrendingFashion() {
  const products = getTrending(10);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="What's Hot"
        title="Trending Fashion"
        subtitle="The pieces everyone is talking about, moving fast off the rails."
        href="/men?sort=featured"
      />
      <ProductCarousel products={products} autoplay />
    </section>
  );
}
