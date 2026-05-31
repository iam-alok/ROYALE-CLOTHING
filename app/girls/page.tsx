import CategoryPage from '@/components/category/CategoryPage';
import Footer from '@/components/layout/Footer';

export default function GirlsPage() {
  return (
    <main className="overflow-hidden">
      <CategoryPage category="girls" />
      <Footer />
    </main>
  );
}
