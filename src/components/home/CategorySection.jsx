import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '../../data/categories';
import { RevealSection, StaggerGrid, StaggerItem } from '../common/MotionPrimitives';
import { FallbackImage } from '../common/FallbackImage';

export function CategorySection() {
  return (
    <section className="py-16 md:py-24 bg-[#F8F3EB]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-14">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B88970]">
              Collections
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#493A33] leading-[1.12]">
              Find your little something
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#806D60] leading-relaxed">
            Explore our handmade collections, thoughtfully created for every little
            moment.
          </p>
        </RevealSection>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category) => (
            <StaggerItem key={category.id}>
              <Link
                to={`/collections/${category.slug}`}
                className="group block focus-visible:outline-[#B88970]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFE5D8] border border-[#E5DACE] rounded-sm">
                  <FallbackImage
                    src={category.image}
                    alt={`${category.name} — handmade crochet collection`}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#493A33]/65 via-[#493A33]/10 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />
                  <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between text-[#FFFDF9]">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-[26px] font-medium leading-tight">
                        {category.name}
                      </h3>
                      <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#F8F3EB]/90 group-hover:text-white">
                        <span>Explore</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
