import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';
import { RevealSection, StaggerGrid, StaggerItem } from '../components/common/MotionPrimitives';
import { FallbackImage } from '../components/common/FallbackImage';

const PROCESS_STEPS = [
  {
    step: 'Step 01',
    title: 'A little inspiration.',
    description:
      'Every piece starts with a quiet mood—soft morning colours, a favourite flower, or a comforting texture we want to hold onto.',
    image: '/images/craft-materials.jpg',
    alt: 'Soft pastel and cream yarn skeins with wooden crochet hooks',
  },
  {
    step: 'Step 02',
    title: 'Stitch by stitch.',
    description:
      'Loops are shaped slowly by hand with patience and care. Nothing is rushed; every petal, ear, and border is worked one stitch at a time.',
    image: '/images/craft-hands.jpg',
    alt: 'Hands crocheting a cream cotton flower',
  },
  {
    step: 'Step 03',
    title: 'A creation made with love.',
    description:
      'Finished with neat seams and gentle detailing, each piece is ready to brighten a desk, soften a room, or become a personal gift.',
    image: '/images/hero-bouquet.jpg',
    alt: 'Finished handmade crochet flower bouquet wrapped in kraft paper',
  },
];

const PHILOSOPHY = [
  {
    title: 'Thoughtfully Handmade',
    body: 'We believe objects made by hand carry a warmth that machines cannot imitate. Every creation is shaped with intention from first loop to final knot.',
  },
  {
    title: 'Uniquely Created',
    body: 'Small-batch handcrafting means gentle, natural variations in stitch and form—making each bouquet, plush companion, and accessory subtly its own.',
  },
  {
    title: 'Made With Love',
    body: 'Little Loops celebrates unhurried creativity and the joy of giving something lasting, tactile, and heartfelt.',
  },
];

export function OurStoryPage() {
  return (
    <>
      <PageMeta
        title="Our Story"
        description="Every stitch has a story. Discover the handmade crochet philosophy and making process behind Little Loops."
      />

      {/* 1. Editorial Hero */}
      <section className="border-b border-[#E5DACE] bg-[#EFE5D8]/55 py-14 md:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <RevealSection className="lg:col-span-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B88970]">
                Our Story
              </p>
              <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] text-[#493A33]">
                Every stitch has a{' '}
                <span className="italic font-normal text-[#806D60]">story.</span>
              </h1>
              <p className="mt-6 text-base sm:text-[17px] leading-[1.75] text-[#806D60] max-w-xl">
                Little Loops was imagined as a quiet corner for handmade crochet—a
                place where simple yarn, soft colours, and unhurried craft come
                together into keepsakes for everyday life.
              </p>
            </RevealSection>

            <RevealSection delay={0.1} className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F8F3EB] border border-[#E5DACE] rounded-sm">
                <FallbackImage
                  src="/images/craft-hands.jpg"
                  alt="Artisan hands crocheting in warm morning daylight"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 2. Brand Introduction */}
      <section className="py-16 md:py-24 bg-[#F8F3EB]">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <RevealSection>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B88970]">
              Why Handmade Matters
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#493A33] leading-snug">
              Little things, made slowly.
            </h2>
            <p className="mt-5 text-base leading-[1.8] text-[#806D60]">
              In a fast-moving world, crochet invites us to pause. A single flower
              petal or tiny teddy bear takes dozens of careful stitches, turning
              humble strands of yarn into something enduring. Whether it sits on a
              sunny windowsill or travels inside an everyday tote, each piece is
              crafted to bring a quiet smile.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* 3. Three-Step Making Process */}
      <section className="py-16 md:py-24 bg-[#EFE5D8]/60 border-y border-[#E5DACE]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <RevealSection className="mb-12 md:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B88970]">
              The Making Process
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#493A33]">
              From a single loop to your hands
            </h2>
          </RevealSection>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROCESS_STEPS.map((item) => (
              <StaggerItem key={item.step} className="flex flex-col">
                <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#F8F3EB] border border-[#E5DACE] rounded-sm">
                  <FallbackImage
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-5 text-xs uppercase tracking-[0.16em] text-[#B88970]">
                  {item.step}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#493A33]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#806D60]">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. Craftsmanship Gallery */}
      <section className="py-16 md:py-24 bg-[#F8F3EB]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <RevealSection className="mb-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B88970]">
              Studio Textures
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#493A33]">
              Details in every loop
            </h2>
          </RevealSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="aspect-[4/5] overflow-hidden border border-[#E5DACE] bg-[#EFE5D8] rounded-sm">
              <FallbackImage
                src="/images/craft-stitching.jpg"
                alt="Close-up crochet stitching texture"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden border border-[#E5DACE] bg-[#EFE5D8] rounded-sm">
              <FallbackImage
                src="/images/cat-bouquets.jpg"
                alt="Handmade crochet flower bouquet in ceramic vase"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden border border-[#E5DACE] bg-[#EFE5D8] rounded-sm">
              <FallbackImage
                src="/images/cat-toys.jpg"
                alt="Crochet bunny and teddy bear on linen"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden border border-[#E5DACE] bg-[#EFE5D8] rounded-sm">
              <FallbackImage
                src="/images/cat-clothing.jpg"
                alt="Folded handmade oatmeal crochet cardigan"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Brand Philosophy & 6. CTA */}
      <section className="py-16 md:py-24 bg-[#EFE5D8] border-t border-[#E5DACE]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-14 border-b border-[#DFD2C3]">
            {PHILOSOPHY.map((item, idx) => (
              <RevealSection key={item.title} delay={idx * 0.08}>
                <h3 className="font-serif text-2xl sm:text-[28px] font-medium text-[#493A33]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#806D60]">
                  {item.body}
                </p>
              </RevealSection>
            ))}
          </div>

          <RevealSection className="pt-14 text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#493A33]">
              Ready to find your favourite piece?
            </h2>
            <div className="mt-7">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 bg-[#493A33] px-8 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#F8F3EB] hover:bg-[#B88970] transition-colors duration-300"
              >
                <span>Explore Our Creations</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}
