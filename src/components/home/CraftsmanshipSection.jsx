import { RevealSection } from '../common/MotionPrimitives';
import { FallbackImage } from '../common/FallbackImage';

const VALUES = [
  {
    number: '01',
    title: 'Thoughtfully Handmade',
    text: 'Every loop is worked by hand at an unhurried pace, honouring the quiet rhythm of traditional crochet.',
  },
  {
    number: '02',
    title: 'Unique Creations',
    text: 'Subtle variations in tension and form make each bouquet, plush toy, and woven piece genuinely one of a kind.',
  },
  {
    number: '03',
    title: 'Made With Love',
    text: 'Designed to bring comfort, warmth, and a personal touch to everyday spaces and meaningful gifts.',
  },
];

export function CraftsmanshipSection() {
  return (
    <section className="py-16 md:py-24 bg-[#EFE5D8] border-y border-[#E5DACE]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <RevealSection className="max-w-2xl mb-12 md:mb-16">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B88970]">
            Craftsmanship
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#493A33] leading-[1.12]">
            Made slowly. Loved forever.
          </h2>
        </RevealSection>

        {/* Editorial 4-photo visual storytelling arrangement */}
        <RevealSection className="grid grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          <div className="col-span-2 lg:col-span-5 flex flex-col gap-4 sm:gap-6">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F8F3EB] border border-[#E5DACE] rounded-sm">
              <FallbackImage
                src="/images/craft-materials.jpg"
                alt="Soft cotton yarn skeins, wooden crochet hooks, and brass scissors on natural linen"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#806D60]">
              Soft yarns, wooden hooks &amp; quiet patience
            </p>
          </div>

          <div className="col-span-1 lg:col-span-4 flex flex-col gap-4 sm:gap-6">
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#F8F3EB] border border-[#E5DACE] rounded-sm">
              <FallbackImage
                src="/images/craft-stitching.jpg"
                alt="Close-up macro of intricate floral crochet stitching"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="col-span-1 lg:col-span-3 flex flex-col justify-between gap-4 sm:gap-6">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F8F3EB] border border-[#E5DACE] rounded-sm">
              <FallbackImage
                src="/images/craft-hands.jpg"
                alt="Hands working a delicate cream crochet flower"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F8F3EB] border border-[#E5DACE] rounded-sm">
              <FallbackImage
                src="/images/cat-decor.jpg"
                alt="Finished handmade crochet cushion and coasters in a sunlit living space"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </RevealSection>

        {/* Three short brand values */}
        <div className="mt-14 pt-12 border-t border-[#DFD2C3] grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {VALUES.map((val, idx) => (
            <RevealSection key={val.title} delay={idx * 0.08}>
              <span className="font-serif text-lg italic text-[#B88970]">
                {val.number}
              </span>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#493A33]">
                {val.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#806D60]">
                {val.text}
              </p>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
