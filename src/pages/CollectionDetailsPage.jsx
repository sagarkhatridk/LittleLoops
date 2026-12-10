import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { categories, getCategoryBySlug } from '../data/categories';
import { getProductsByCategorySlug } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';
import { PageMeta } from '../components/common/PageMeta';
import { FallbackImage } from '../components/common/FallbackImage';

export function CollectionDetailsPage({ isWishlisted, onToggleWishlist }) {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug);

  if (!category) {
    return (
      <section className="py-24 px-5 text-center">
        <PageMeta title="Collection Not Found" />
        <h1 className="font-serif text-4xl text-[#493A33]">
          Collection not found
        </h1>
        <p className="mt-3 text-sm text-[#806D60]">
          We couldn&apos;t find that collection.
        </p>
        <Link
          to="/collections"
          className="mt-7 inline-flex items-center gap-2 bg-[#493A33] px-6 py-3 text-xs uppercase tracking-[0.15em] text-[#F8F3EB] hover:bg-[#B88970] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>View All Collections</span>
        </Link>
      </section>
    );
  }

  const categoryProducts = getProductsByCategorySlug(category.slug);
  const otherCategories = categories.filter((c) => c.slug !== category.slug);

  return (
    <>
      <PageMeta title={category.name} description={category.description} />

      {/* Collection Header */}
      <section className="border-b border-[#E5DACE] bg-[#EFE5D8]/55 py-12 md:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#806D60]">
            <Link to="/" className="hover:text-[#493A33]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#B88970]" />
            <Link to="/collections" className="hover:text-[#493A33]">
              Collections
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#B88970]" />
            <span className="text-[#493A33] font-medium">{category.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B88970]">
                {categoryProducts.length}{' '}
                {categoryProducts.length === 1 ? 'Creation' : 'Creations'}
              </p>
              <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-[#493A33]">
                {category.name}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#806D60]">
                {category.description}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFE5D8] border border-[#E5DACE] rounded-sm">
                <FallbackImage
                  src={category.image}
                  alt={category.name}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Products */}
      <section className="py-12 md:py-20 bg-[#F8F3EB]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10 sm:gap-x-7 sm:gap-y-12">
            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={isWishlisted}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>

          {/* Explore Other Collections */}
          <div className="mt-20 pt-12 border-t border-[#E5DACE]">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#493A33]">
              Explore other collections
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {otherCategories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/collections/${cat.slug}`}
                  className="border border-[#D8CBB8] bg-[#EFE5D8]/40 px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#493A33] hover:border-[#493A33] hover:bg-[#EFE5D8] transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
