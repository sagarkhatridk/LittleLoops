import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FallbackImage } from '../common/FallbackImage';

const EASE = [0.22, 1, 0.36, 1];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#E5DACE] bg-[#F8F3EB]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-6 lg:pr-6"
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B88970]">
              Handmade Crochet Boutique
            </p>
            <h1 className="mt-4 font-serif text-5xl sm:text-6xl lg:text-[68px] font-medium leading-[1.04] tracking-[-0.015em] text-[#493A33]">
              Little things,{' '}
              <span className="italic font-normal text-[#806D60]">
                made with love.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-base sm:text-[17px] leading-[1.7] text-[#806D60]">
              Discover thoughtfully handmade crochet creations, where every stitch
              carries a little warmth, creativity and joy.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 bg-[#493A33] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F8F3EB] hover:bg-[#B88970] transition-colors duration-300"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/our-story"
                className="inline-flex items-center gap-2 border border-[#D8CBB8] bg-transparent px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#493A33] hover:border-[#493A33] hover:bg-[#EFE5D8]/60 transition-colors duration-300"
              >
                <span>Our Story</span>
              </Link>
            </div>

            <div className="mt-12 pt-7 border-t border-[#E5DACE] grid grid-cols-3 gap-4 max-w-md">
              <div>
                <p className="font-serif text-xl sm:text-2xl text-[#493A33]">100%</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-[#806D60]">
                  Hand-Crocheted
                </p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl text-[#493A33]">6</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-[#806D60]">
                  Curated Collections
                </p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl text-[#493A33]">Small Batch</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-[#806D60]">
                  Crafted Slowly
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Lifestyle Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="relative">
              <div className="aspect-[4/4.6] sm:aspect-[4/4.2] w-full overflow-hidden bg-[#EFE5D8] border border-[#E5DACE] rounded-sm">
                <FallbackImage
                  src="/images/hero-bouquet.jpg"
                  alt="Handmade crochet flower bouquet with blush tulips and cream daisies on warm linen"
                  loading="eager"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Subtle Editorial Caption Card */}
              <div className="hidden sm:block absolute -bottom-5 -left-5 bg-[#F8F3EB] border border-[#E5DACE] px-5 py-4 max-w-[230px]">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#B88970]">
                  Studio Signature
                </p>
                <p className="mt-1 font-serif text-lg leading-snug text-[#493A33]">
                  Everlasting blooms &amp; gentle keepsakes
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
