import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ChevronRight, ZoomIn, X, Sparkles, Info } from 'lucide-react';
import { formatPriceINR } from '../../data/products';
import { FallbackImage } from '../common/FallbackImage';

export function ProductDetailView({ product, isWishlisted, onToggleWishlist }) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || ''
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setSelectedImageIndex(0);
    setSelectedColor(product.colors?.[0]?.name || '');
    setLightboxOpen(false);
  }, [product]);

  const wishlisted = isWishlisted(product.id);
  const images = product.images?.length ? product.images : [];
  const activeImage = images[selectedImageIndex] || images[0];

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-8 md:py-14">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#806D60] flex-wrap">
        <Link to="/" className="hover:text-[#493A33] transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#B88970]" />
        <Link to="/shop" className="hover:text-[#493A33] transition-colors">
          Shop
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#B88970]" />
        <Link
          to={`/collections/${product.categorySlug}`}
          className="hover:text-[#493A33] transition-colors"
        >
          {product.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#B88970]" />
        <span className="text-[#493A33] font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Main Image + Thumbnails */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#EFE5D8] border border-[#E5DACE] rounded-sm group">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.28 }}
                className="h-full w-full"
              >
                <FallbackImage
                  src={activeImage}
                  alt={`${product.name} view ${selectedImageIndex + 1}`}
                  loading="eager"
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Zoom product image"
              className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-[#F8F3EB]/92 border border-[#E5DACE] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#493A33] hover:bg-white transition-colors"
            >
              <ZoomIn className="h-3.5 w-3.5 text-[#B88970]" />
              <span>Zoom</span>
            </button>
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  aria-label={`Select image ${idx + 1} of ${product.name}`}
                  className={`aspect-square overflow-hidden bg-[#EFE5D8] border rounded-sm transition-all ${
                    selectedImageIndex === idx
                      ? 'border-[#493A33] ring-1 ring-[#493A33]'
                      : 'border-[#E5DACE] opacity-75 hover:opacity-100'
                  }`}
                >
                  <FallbackImage
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details */}
        <div className="lg:col-span-6 lg:pl-4 space-y-6">
          <div>
            <Link
              to={`/collections/${product.categorySlug}`}
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#B88970] hover:text-[#493A33] transition-colors"
            >
              {product.category}
            </Link>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-[#493A33] leading-[1.1]">
              {product.name}
            </h1>
            <p className="mt-3 text-2xl font-medium tabular-nums text-[#493A33]">
              {formatPriceINR(product.price)}
            </p>
          </div>

          <p className="text-base leading-[1.75] text-[#806D60]">
            {product.description}
          </p>

          {/* Colour Options */}
          {product.colors?.length > 0 && (
            <div className="pt-2">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#493A33]">
                Colour:{' '}
                <span className="font-normal text-[#806D60]">{selectedColor}</span>
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs transition-all ${
                        active
                          ? 'border-[#493A33] bg-[#EFE5D8]/70 text-[#493A33] font-medium'
                          : 'border-[#E5DACE] bg-transparent text-[#806D60] hover:border-[#B88970]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-[#493A33]/20"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Wishlist Action */}
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-pressed={wishlisted}
              className={`flex-1 min-w-[220px] inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                wishlisted
                  ? 'bg-[#B88970] text-white'
                  : 'bg-[#493A33] text-[#F8F3EB] hover:bg-[#B88970]'
              }`}
            >
              <Heart
                className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`}
                strokeWidth={1.7}
              />
              <span>{wishlisted ? 'Saved to Wishlist' : 'Save to Wishlist'}</span>
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center border border-[#D8CBB8] px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#493A33] hover:border-[#493A33] transition-colors"
            >
              Inquire About Piece
            </Link>
          </div>

          {/* Materials, Dimensions & Handmade Note */}
          <div className="pt-6 border-t border-[#E5DACE] space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <span className="text-xs uppercase tracking-[0.14em] text-[#806D60]">
                Materials
              </span>
              <span className="sm:col-span-2 text-[#493A33]">
                {product.materials}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <span className="text-xs uppercase tracking-[0.14em] text-[#806D60]">
                Dimensions
              </span>
              <span className="sm:col-span-2 text-[#493A33]">
                {product.dimensions}
              </span>
            </div>
          </div>

          <div className="border border-[#E5DACE] bg-[#EFE5D8]/50 p-4 rounded-sm space-y-2">
            <div className="flex items-start gap-2.5 text-xs text-[#493A33] leading-relaxed">
              <Sparkles className="h-4 w-4 shrink-0 text-[#B88970] mt-0.5" />
              <p>
                <strong>Handmade Note:</strong> Each creation is stitched by hand,
                so gentle variations in stitch texture and size are part of its
                artisan charm.
              </p>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-[#806D60] leading-relaxed pt-1 border-t border-[#E5DACE]/70">
              <Info className="h-4 w-4 shrink-0 text-[#87917A] mt-0.5" />
              <p>
                Portfolio note: Listed products, dimensions, and prices (INR) are
                demonstration data for this frontend showcase.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#493A33]/80 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Zoomed view of ${product.name}`}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close zoom view"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#F8F3EB] text-[#493A33] hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-3xl overflow-hidden bg-[#F8F3EB] border border-[#E5DACE] rounded-sm"
            >
              <FallbackImage
                src={activeImage}
                alt={product.name}
                className="max-h-[85vh] w-auto object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
