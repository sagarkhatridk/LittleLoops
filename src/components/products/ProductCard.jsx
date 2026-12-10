import { Link } from 'react-router-dom';
import { Heart, ArrowUpRight } from 'lucide-react';
import { formatPriceINR } from '../../data/products';
import { FallbackImage } from '../common/FallbackImage';

export function ProductCard({ product, isWishlisted, onToggleWishlist }) {
  const wishlisted = isWishlisted(product.id);

  const badgeLabel = product.isBestSeller
    ? 'Best Seller'
    : product.isNew
    ? 'New'
    : null;

  const badgeStyle = product.isBestSeller
    ? 'bg-[#F8F3EB]/95 text-[#493A33] border-[#E5DACE]'
    : 'bg-[#87917A]/95 text-white border-[#87917A]';

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFE5D8] border border-[#E5DACE]/80 rounded-sm">
        <Link
          to={`/products/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <FallbackImage
            src={product.images?.[0]}
            alt={`${product.name} — handmade ${product.category.toLowerCase()}`}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {badgeLabel && (
          <span
            className={`pointer-events-none absolute top-3 left-3 border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] rounded-xs ${badgeStyle}`}
          >
            {badgeLabel}
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onToggleWishlist(product.id);
          }}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
            wishlisted
              ? 'bg-[#B88970] border-[#B88970] text-white'
              : 'bg-[#F8F3EB]/90 border-[#E5DACE] text-[#493A33] hover:bg-white hover:border-[#B88970]'
          }`}
        >
          <Heart
            className={`h-4 w-4 transition-transform duration-300 ${
              wishlisted ? 'fill-current scale-110' : ''
            }`}
            strokeWidth={1.6}
          />
        </button>

        <Link
          to={`/products/${product.slug}`}
          className="hidden sm:flex items-center justify-center gap-1.5 absolute inset-x-3 bottom-3 bg-[#F8F3EB]/95 border border-[#E5DACE] py-2.5 text-xs uppercase tracking-[0.14em] text-[#493A33] opacity-0 translate-y-1.5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-white rounded-xs"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#B88970]" />
        </Link>
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#806D60]">
            {product.category}
          </p>
          <h3 className="mt-1 font-serif text-lg sm:text-xl font-medium text-[#493A33] leading-snug">
            <Link
              to={`/products/${product.slug}`}
              className="hover:text-[#B88970] transition-colors"
            >
              {product.name}
            </Link>
          </h3>
        </div>
        <p className="shrink-0 pt-5 text-sm sm:text-[15px] font-medium tabular-nums text-[#493A33]">
          {formatPriceINR(product.price)}
        </p>
      </div>
    </article>
  );
}
