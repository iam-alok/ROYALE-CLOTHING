import CategoryPage from '@/components/category/CategoryPage';
import Footer from '@/components/layout/Footer';

export default function KidsPage() {
  return (
    <main className="overflow-hidden">
      <CategoryPage category="kids" />
      <Footer />
    </main>
  );
}
