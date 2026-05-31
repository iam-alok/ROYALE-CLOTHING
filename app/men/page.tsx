import CategoryPage from '@/components/category/CategoryPage';
import Footer from '@/components/layout/Footer';

export default function MenPage() {
  return (
    <main className="overflow-hidden">
      <CategoryPage category="men" />
      <Footer />
    </main>
  );
}
