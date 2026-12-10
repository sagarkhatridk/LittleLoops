import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getFeaturedProducts } from '../../data/products';
import { ProductCard } from '../products/ProductCard';
import { RevealSection, StaggerGrid, StaggerItem } from '../common/MotionPrimitives';

export function FeaturedProductsSection({ isWishlisted, onToggleWishlist }) {
  const featured = getFeaturedProducts(6);

  return (
    <section className="py-16 md:py-24 bg-[#EFE5D8]/55 border-y border-[#E5DACE]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-14">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B88970]">
              Featured Pieces
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#493A33] leading-[1.12]">
              Made with a little extra love
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#806D60]">
              Some of our favourite handmade creations.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#493A33] hover:text-[#B88970] transition-colors w-fit pb-1 border-b border-[#D8CBB8]"
          >
            <span>View All Products</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </RevealSection>

        <StaggerGrid className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10 sm:gap-x-7 sm:gap-y-12">
          {featured.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard
                product={product}
                isWishlisted={isWishlisted}
                onToggleWishlist={onToggleWishlist}
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
