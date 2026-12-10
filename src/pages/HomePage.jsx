import { PageMeta } from '../components/common/PageMeta';
import { HeroSection } from '../components/home/HeroSection';
import { CategorySection } from '../components/home/CategorySection';
import { FeaturedProductsSection } from '../components/home/FeaturedProductsSection';
import { BrandStorySection } from '../components/home/BrandStorySection';
import { CraftsmanshipSection } from '../components/home/CraftsmanshipSection';
import { BestSellersSection } from '../components/home/BestSellersSection';
import { EditorialBannerSection } from '../components/home/EditorialBannerSection';
import { InstagramGallerySection } from '../components/home/InstagramGallerySection';
import { NewsletterSection } from '../components/home/NewsletterSection';

export function HomePage({ isWishlisted, onToggleWishlist }) {
  return (
    <>
      <PageMeta
        title="Little things, made with love"
        description="Little Loops is a handmade crochet boutique offering everlasting flower bouquets, soft toys, crochet bags, accessories, clothing, and home decor."
      />
      <HeroSection />
      <CategorySection />
      <FeaturedProductsSection
        isWishlisted={isWishlisted}
        onToggleWishlist={onToggleWishlist}
      />
      <BrandStorySection />
      <CraftsmanshipSection />
      <BestSellersSection
        isWishlisted={isWishlisted}
        onToggleWishlist={onToggleWishlist}
      />
      <EditorialBannerSection />
      <InstagramGallerySection />
      <NewsletterSection />
    </>
  );
}
