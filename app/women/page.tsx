import CategoryPage from '@/components/category/CategoryPage';
import Footer from '@/components/layout/Footer';

export default function WomenPage() {
  return (
    <main className="overflow-hidden">
      <CategoryPage category="women" />
      <Footer />
    </main>
  );
}
