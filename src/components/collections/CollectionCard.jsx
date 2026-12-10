import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FallbackImage } from '../common/FallbackImage';

export function CollectionCard({ category, productCount }) {
  return (
    <Link
      to={`/collections/${category.slug}`}
      className="group flex flex-col border border-[#E5DACE] bg-[#EFE5D8]/35 rounded-sm overflow-hidden transition-colors hover:border-[#B88970]/60"
    >
      <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#EFE5D8]">
        <FallbackImage
          src={category.image}
          alt={category.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#B88970]">
            {productCount} {productCount === 1 ? 'Creation' : 'Creations'}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium text-[#493A33]">
            {category.name}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#806D60]">
            {category.shortDescription}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#E5DACE] inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#493A33] group-hover:text-[#B88970] transition-colors">
          <span>Explore Collection</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
