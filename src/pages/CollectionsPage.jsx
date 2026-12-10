import { categories } from '../data/categories';
import { getProductsByCategorySlug } from '../data/products';
import { CollectionCard } from '../components/collections/CollectionCard';
import { PageMeta } from '../components/common/PageMeta';
import { RevealSection, StaggerGrid, StaggerItem } from '../components/common/MotionPrimitives';

export function CollectionsPage() {
  return (
    <>
      <PageMeta
        title="Collections"
        description="Browse all six curated handmade crochet collections at Little Loops."
      />

      <section className="border-b border-[#E5DACE] bg-[#EFE5D8]/50 py-12 md:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <RevealSection className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B88970]">
              Curated Worlds
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-[#493A33]">
              Our Collections
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#806D60] leading-relaxed">
              Six thoughtful chapters of handmade crochet — from everlasting
              flower bouquets to gentle soft toys and warm home accents.
            </p>
          </RevealSection>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-[#F8F3EB]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8">
            {categories.map((category) => (
              <StaggerItem key={category.id}>
                <CollectionCard
                  category={category}
                  productCount={getProductsByCategorySlug(category.slug).length}
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
