import SectionHeading from '@/components/home/SectionHeading';
import ProductCard from '@/components/product/ProductCard';
import { getSimilar } from '@/lib/catalog';
import type { Product } from '@/types';

export default function SimilarProducts({ product }: { product: Product }) {
  const similar = getSimilar(product, 4);

  if (similar.length === 0) return null;

  return (
    <section className="mt-20">
      <SectionHeading eyebrow="You May Also Like" title="Similar Products" />
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {similar.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
