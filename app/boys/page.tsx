import CategoryPage from '@/components/category/CategoryPage';
import Footer from '@/components/layout/Footer';

export default function BoysPage() {
  return (
    <main className="overflow-hidden">
      <CategoryPage category="boys" />
      <Footer />
    </main>
  );
}
