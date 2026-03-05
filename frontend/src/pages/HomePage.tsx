import { useSEO } from '../lib/seo';
import Hero from '../components/home/Hero';
import DiscountStrip from '../components/home/DiscountStrip';
import FeaturedProducts from '../components/home/FeaturedProducts';
import CategoryTiles from '../components/home/CategoryTiles';
import SizeGuideCallout from '../components/home/SizeGuideCallout';
import NewsletterSignup from '../components/home/NewsletterSignup';

export default function HomePage() {
  useSEO('Upolis | Crafted for the Modern Man', 'Premium menswear for the modern man. Shop our collection of shirts, t-shirts, jeans, and jackets.');

  return (
    <div className="flex flex-col">
      <Hero />
      <DiscountStrip />
      <FeaturedProducts />
      <CategoryTiles />
      <SizeGuideCallout />
      <NewsletterSignup />
    </div>
  );
}
