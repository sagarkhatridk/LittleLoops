import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RevealSection } from '../common/MotionPrimitives';
import { FallbackImage } from '../common/FallbackImage';

export function BrandStorySection() {
  return (
    <section className="py-16 md:py-28 bg-[#F8F3EB]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: Craftsmanship Photograph */}
          <RevealSection className="lg:col-span-6">
            <div className="aspect-[4/3.6] w-full overflow-hidden bg-[#EFE5D8] border border-[#E5DACE] rounded-sm">
              <FallbackImage
                src="/images/craft-hands.jpg"
                alt="Artisan hands crocheting a cream cotton flower with a wooden crochet hook"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </RevealSection>

          {/* Right: Editorial Narrative */}
          <RevealSection delay={0.1} className="lg:col-span-6 lg:pl-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B88970]">
              THE ART OF HANDMADE
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[46px] font-medium leading-[1.12] text-[#493A33]">
              More than just a creation.{' '}
              <span className="italic font-normal text-[#806D60]">
                A little piece of love.
              </span>
            </h2>
            <p className="mt-6 text-base leading-[1.75] text-[#806D60] max-w-xl">
              Every crochet piece begins with a simple thread and a little
              imagination. Slowly, stitch by stitch, something special takes shape.
              We celebrate the beauty of handmade creations and the care that goes
              into every detail.
            </p>
            <div className="mt-8">
              <Link
                to="/our-story"
                className="inline-flex items-center gap-2.5 border border-[#493A33] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#493A33] hover:bg-[#493A33] hover:text-[#F8F3EB] transition-colors duration-300"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
