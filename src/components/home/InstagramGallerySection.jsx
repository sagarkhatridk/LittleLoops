import { Instagram, ArrowUpRight } from 'lucide-react';
import { RevealSection, StaggerGrid, StaggerItem } from '../common/MotionPrimitives';
import { FallbackImage } from '../common/FallbackImage';

const GALLERY_ITEMS = [
  {
    src: '/images/cat-bouquets.jpg',
    alt: 'Crochet lavender and daisy bouquet in ceramic vase',
    aspect: 'aspect-[4/5]',
  },
  {
    src: '/images/prod-little-teddy.jpg',
    alt: 'Handmade crochet caramel teddy bear on wooden stool',
    aspect: 'aspect-square',
  },
  {
    src: '/images/cat-bags.jpg',
    alt: 'Cream crochet tote bag hanging on wooden peg',
    aspect: 'aspect-[4/5]',
  },
  {
    src: '/images/cat-accessories.jpg',
    alt: 'Crochet daisy keychain and scrunchie on ceramic dish',
    aspect: 'aspect-square',
  },
  {
    src: '/images/cat-clothing.jpg',
    alt: 'Folded oatmeal crochet cardigan on wooden bench',
    aspect: 'aspect-[4/5]',
  },
  {
    src: '/images/prod-honey-bunny.jpg',
    alt: 'Handmade crochet cream bunny with sage collar',
    aspect: 'aspect-square',
  },
];

export function InstagramGallerySection() {
  return (
    <section className="py-16 md:py-24 bg-[#F8F3EB]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-14">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B88970]">
              Studio Journal
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#493A33] leading-[1.12]">
              A little peek into our world
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#806D60] max-w-lg">
              Follow along for handmade inspiration and little moments of
              creativity.
            </p>
          </div>

          <a
            href="#instagram-placeholder"
            onClick={(e) => e.preventDefault()}
            className="inline-flex items-center gap-2 border border-[#D8CBB8] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#493A33] hover:border-[#B88970] hover:text-[#B88970] transition-colors w-fit"
            title="Instagram placeholder link"
          >
            <Instagram className="h-4 w-4 text-[#B88970]" />
            <span>@littleloops.studio (placeholder)</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </RevealSection>

        <StaggerGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
          {GALLERY_ITEMS.map((item, idx) => (
            <StaggerItem key={idx}>
              <div
                className={`group overflow-hidden bg-[#EFE5D8] border border-[#E5DACE] rounded-sm ${item.aspect}`}
              >
                <FallbackImage
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
