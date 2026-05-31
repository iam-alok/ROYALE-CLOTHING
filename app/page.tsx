import Hero from '@/components/home/Hero';
import TrendingFashion from '@/components/home/TrendingFashion';
import PremiumCategories from '@/components/home/PremiumCategories';
import FeaturedCollections from '@/components/home/FeaturedCollections';
import NewArrivals from '@/components/home/NewArrivals';
import FashionBanner from '@/components/home/FashionBanner';
import LimitedEdition from '@/components/home/LimitedEdition';
import StreetwearCollection from '@/components/home/StreetwearCollection';
import MembershipBanner from '@/components/home/MembershipBanner';
import Testimonials from '@/components/home/Testimonials';
import Lookbook from '@/components/home/Lookbook';
import BrandStory from '@/components/home/BrandStory';
import PromoBanner from '@/components/home/PromoBanner';
import InstagramGallery from '@/components/home/InstagramGallery';
import Newsletter from '@/components/home/Newsletter';
import Footer from '@/components/layout/Footer';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      {/* 1. Fullscreen 3D Hero */}
      <Hero />

      {/* 2. Trending Fashion */}
      <ScrollReveal>
        <TrendingFashion />
      </ScrollReveal>

      {/* 3. Premium Categories */}
      <ScrollReveal>
        <PremiumCategories />
      </ScrollReveal>

      {/* 4. Featured Collections */}
      <ScrollReveal>
        <FeaturedCollections />
      </ScrollReveal>

      {/* 5. New Arrivals */}
      <ScrollReveal>
        <NewArrivals />
      </ScrollReveal>

      {/* 6. Fashion Banner */}
      <ScrollReveal>
        <FashionBanner />
      </ScrollReveal>

      {/* 7. Limited Edition */}
      <ScrollReveal>
        <LimitedEdition />
      </ScrollReveal>

      {/* 8. Streetwear Collection */}
      <ScrollReveal>
        <StreetwearCollection />
      </ScrollReveal>

      {/* 9. Premium Membership Banner */}
      <ScrollReveal>
        <MembershipBanner />
      </ScrollReveal>

      {/* 10. Testimonials */}
      <ScrollReveal>
        <Testimonials />
      </ScrollReveal>

      {/* 11. Fashion Lookbook */}
      <ScrollReveal>
        <Lookbook />
      </ScrollReveal>

      {/* 12. Brand Story */}
      <ScrollReveal>
        <BrandStory />
      </ScrollReveal>

      {/* 13. Large Promotional Banner */}
      <ScrollReveal>
        <PromoBanner />
      </ScrollReveal>

      {/* 14. Instagram Style Gallery */}
      <ScrollReveal>
        <InstagramGallery />
      </ScrollReveal>

      {/* 15. Newsletter */}
      <ScrollReveal>
        <Newsletter />
      </ScrollReveal>

      {/* 16. Luxury Footer */}
      <Footer />
    </main>
  );
}
