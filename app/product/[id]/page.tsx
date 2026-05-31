import { notFound } from 'next/navigation';
import { getProductById, products } from '@/data/products';
import ProductDetails from '@/components/product-details/ProductDetails';
import Footer from '@/components/layout/Footer';

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <main className="overflow-hidden">
      <ProductDetails product={product} />
      <Footer />
    </main>
  );
}
