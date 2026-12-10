import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, Trash2, ArrowRight } from 'lucide-react';
import { products, formatPriceINR } from '../../data/products';
import { FallbackImage } from '../common/FallbackImage';

export function WishlistDrawer({
  isOpen,
  onClose,
  wishlistIds,
  onToggleWishlist,
  onClearWishlist,
}) {
  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#493A33]/35 backdrop-blur-[1px]"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-[#F8F3EB] border-l border-[#E5DACE]"
            role="dialog"
            aria-modal="true"
            aria-label="Your Wishlist"
          >
            <div className="flex items-center justify-between border-b border-[#E5DACE] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <Heart className="h-4 w-4 text-[#B88970]" strokeWidth={1.7} />
                <h2 className="font-serif text-2xl font-medium text-[#493A33]">
                  Saved Favourites
                </h2>
                <span className="text-xs text-[#806D60] tabular-nums">
                  ({savedProducts.length})
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="p-2 text-[#806D60] hover:text-[#493A33] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {savedProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE5D8] text-[#B88970]">
                    <Heart className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <p className="font-serif text-2xl text-[#493A33]">
                    Your wishlist is waiting
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#806D60] leading-relaxed">
                    Tap the heart on any handmade piece to keep your favourites close.
                  </p>
                  <Link
                    to="/shop"
                    onClick={onClose}
                    className="mt-6 inline-flex items-center gap-2 border border-[#493A33] px-5 py-2.5 text-xs uppercase tracking-[0.15em] text-[#493A33] hover:bg-[#493A33] hover:text-[#F8F3EB] transition-colors"
                  >
                    <span>Explore Shop</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E5DACE]">
                  {savedProducts.map((item) => (
                    <li key={item.id} className="flex gap-4 py-4 first:pt-0">
                      <Link
                        to={`/products/${item.slug}`}
                        onClick={onClose}
                        className="h-24 w-20 shrink-0 overflow-hidden bg-[#EFE5D8] border border-[#E5DACE] rounded-xs"
                      >
                        <FallbackImage
                          src={item.images?.[0]}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.14em] text-[#806D60]">
                            {item.category}
                          </p>
                          <Link
                            to={`/products/${item.slug}`}
                            onClick={onClose}
                            className="mt-0.5 block font-serif text-lg font-medium text-[#493A33] hover:text-[#B88970] truncate"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-sm font-medium text-[#493A33] tabular-nums">
                            {formatPriceINR(item.price)}
                          </p>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <Link
                            to={`/products/${item.slug}`}
                            onClick={onClose}
                            className="text-xs uppercase tracking-[0.12em] text-[#B88970] hover:text-[#493A33] transition-colors"
                          >
                            View Piece
                          </Link>
                          <button
                            type="button"
                            onClick={() => onToggleWishlist(item.id)}
                            aria-label={`Remove ${item.name} from wishlist`}
                            className="inline-flex items-center gap-1 text-xs text-[#806D60] hover:text-[#493A33] transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {savedProducts.length > 0 && (
              <div className="border-t border-[#E5DACE] bg-[#EFE5D8]/60 px-6 py-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={onClearWishlist}
                  className="text-xs uppercase tracking-[0.12em] text-[#806D60] hover:text-[#493A33] transition-colors"
                >
                  Clear All
                </button>
                <Link
                  to="/shop"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 bg-[#493A33] px-5 py-2.5 text-xs uppercase tracking-[0.15em] text-[#F8F3EB] hover:bg-[#B88970] transition-colors"
                >
                  <span>Continue Browsing</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
