import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RevealSection } from '../common/MotionPrimitives';
import { FallbackImage } from '../common/FallbackImage';

export function EditorialBannerSection() {
  return (
    <section className="relative overflow-hidden bg-[#493A33]">
      <div className="relative min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] flex items-center">
        <FallbackImage
          src="/images/editorial-gift-banner.jpg"
          alt="Handmade crochet gifts wrapped with twine and dried botanicals on warm linen"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#493A33]/85 via-[#493A33]/55 to-[#493A33]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 py-16 md:py-24">
          <RevealSection className="max-w-xl text-[#FFFDF9]">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#EFE5D8]">
              Thoughtful Gifting
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium leading-[1.1]">
              A gift that feels a little more personal.
            </h2>
            <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#F8F3EB]/90">
              Celebrate special moments with handmade creations made to be
              remembered.
            </p>
            <div className="mt-8">
              <Link
                to="/collections/flower-bouquets"
                className="inline-flex items-center gap-2.5 bg-[#F8F3EB] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#493A33] hover:bg-[#B88970] hover:text-white transition-colors duration-300"
              >
                <span>Explore Gift Ideas</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
