import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { ProductDetailView } from '../components/products/ProductDetailView';
import { ProductCard } from '../components/products/ProductCard';
import { PageMeta } from '../components/common/PageMeta';

export function ProductDetailsPage({ isWishlisted, onToggleWishlist }) {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="py-24 px-5 text-center">
        <PageMeta title="Product Not Found" />
        <h1 className="font-serif text-4xl text-[#493A33]">
          Creation not found
        </h1>
        <p className="mt-3 text-sm text-[#806D60]">
          We couldn&apos;t find the handmade piece you were looking for.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex items-center gap-2 bg-[#493A33] px-6 py-3 text-xs uppercase tracking-[0.15em] text-[#F8F3EB] hover:bg-[#B88970] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Shop</span>
        </Link>
      </section>
    );
  }

  const related = getRelatedProducts(product, 4);

  return (
    <>
      <PageMeta
        title={product.name}
        description={product.shortDescription}
      />
      <ProductDetailView
        product={product}
        isWishlisted={isWishlisted}
        onToggleWishlist={onToggleWishlist}
      />

      {/* Related Products */}
      <section className="py-14 md:py-20 bg-[#EFE5D8]/50 border-t border-[#E5DACE]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B88970]">
                You May Also Love
              </p>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-[#493A33]">
                More handmade pieces
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs uppercase tracking-[0.15em] text-[#493A33] hover:text-[#B88970] border-b border-[#D8CBB8] pb-0.5"
            >
              View Shop
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-7">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isWishlisted={isWishlisted}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
