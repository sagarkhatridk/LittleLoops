import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getBestSellerProducts } from '../../data/products';
import { ProductCard } from '../products/ProductCard';
import { RevealSection, StaggerGrid, StaggerItem } from '../common/MotionPrimitives';

export function BestSellersSection({ isWishlisted, onToggleWishlist }) {
  const bestSellers = getBestSellerProducts(4);

  return (
    <section className="py-16 md:py-24 bg-[#F8F3EB]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B88970]">
              Most Loved
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#493A33] leading-[1.12]">
              Little favourites
            </h2>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#493A33] hover:text-[#B88970] transition-colors w-fit pb-1 border-b border-[#D8CBB8]"
          >
            <span>Explore All Favourites</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </RevealSection>

        <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-7">
          {bestSellers.map((product) => (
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
