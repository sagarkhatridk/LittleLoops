import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { ProductCard } from '../components/products/ProductCard';
import { PageMeta } from '../components/common/PageMeta';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export function ShopPage({ isWishlisted, onToggleWishlist }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'all';

  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('newest');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSearchTerm(searchParams.get('q') || '');
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const list = products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.categorySlug === selectedCategory;

      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [searchTerm, selectedCategory, sortBy]);

  const hasActiveFilters =
    searchTerm.trim() !== '' || selectedCategory !== 'all' || sortBy !== 'newest';

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSortBy('newest');
    setSearchParams({});
  };

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    setMobileFiltersOpen(false);
  };

  const FilterPanel = (
    <div className="space-y-8">
      {/* Search inside filters */}
      <div>
        <label
          htmlFor="shop-search"
          className="block text-xs font-medium uppercase tracking-[0.16em] text-[#493A33] mb-3"
        >
          Search Creations
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#806D60]" />
          <input
            id="shop-search"
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tulips, teddy, bag..."
            className="w-full border border-[#D8CBB8] bg-[#F8F3EB] py-2.5 pl-9 pr-3 text-sm text-[#493A33] placeholder:text-[#806D60]/70 focus:border-[#B88970] focus:outline-none"
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#493A33] mb-3">
          Categories
        </h3>
        <ul className="space-y-1.5">
          <li>
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`w-full flex items-center justify-between py-1.5 text-sm transition-colors ${
                selectedCategory === 'all'
                  ? 'font-medium text-[#B88970]'
                  : 'text-[#806D60] hover:text-[#493A33]'
              }`}
            >
              <span>All Creations</span>
              <span className="text-xs tabular-nums">{products.length}</span>
            </button>
          </li>
          {categories.map((cat) => {
            const count = products.filter(
              (p) => p.categorySlug === cat.slug
            ).length;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`w-full flex items-center justify-between py-1.5 text-sm transition-colors ${
                    selectedCategory === cat.slug
                      ? 'font-medium text-[#B88970]'
                      : 'text-[#806D60] hover:text-[#493A33]'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className="text-xs tabular-nums">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={handleClearFilters}
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#806D60] hover:text-[#493A33] transition-colors pt-2 border-t border-[#E5DACE] w-full"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Clear All Filters</span>
        </button>
      )}
    </div>
  );

  return (
    <>
      <PageMeta
        title="Shop All Creations"
        description="Explore Little Loops handmade crochet flower bouquets, soft toys, crochet bags, accessories, clothing, and home decor."
      />

      {/* Page Header */}
      <section className="border-b border-[#E5DACE] bg-[#EFE5D8]/50 py-12 md:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B88970]">
            Boutique Catalogue
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-[#493A33]">
            Find something lovely
          </h1>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-[#806D60] leading-relaxed">
            Explore our collection of thoughtfully handmade crochet creations.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 md:py-16 bg-[#F8F3EB]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          {/* Toolbar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5DACE]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex lg:hidden items-center gap-2 border border-[#D8CBB8] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#493A33] hover:border-[#B88970]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Filters</span>
              </button>
              <p className="text-sm text-[#806D60]">
                Showing{' '}
                <span className="font-medium text-[#493A33] tabular-nums">
                  {filteredProducts.length}
                </span>{' '}
                {filteredProducts.length === 1 ? 'creation' : 'creations'}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="shop-sort"
                className="text-xs uppercase tracking-[0.14em] text-[#806D60]"
              >
                Sort by
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-[#D8CBB8] bg-[#F8F3EB] px-3 py-2 text-sm text-[#493A33] focus:border-[#B88970] focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-28 border border-[#E5DACE] bg-[#EFE5D8]/35 p-6 rounded-sm">
                {FilterPanel}
              </div>
            </aside>

            {/* Product Grid */}
            <div className="lg:col-span-9">
              {filteredProducts.length === 0 ? (
                <div className="border border-[#E5DACE] bg-[#EFE5D8]/40 px-6 py-16 text-center rounded-sm">
                  <p className="font-serif text-3xl text-[#493A33]">
                    No matching creations found
                  </p>
                  <p className="mt-2.5 max-w-md mx-auto text-sm text-[#806D60] leading-relaxed">
                    Try adjusting your search words or clearing the category filter
                    to browse all handmade pieces.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="mt-6 inline-flex items-center gap-2 bg-[#493A33] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#F8F3EB] hover:bg-[#B88970] transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Clear Filters</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10 sm:gap-x-7">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={isWishlisted}
                      onToggleWishlist={onToggleWishlist}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-[#493A33]/35 lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-50 w-full max-w-xs bg-[#F8F3EB] border-r border-[#E5DACE] p-6 overflow-y-auto lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Filter products"
            >
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E5DACE]">
                <h2 className="font-serif text-2xl font-medium text-[#493A33]">
                  Filter Boutique
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="p-2 text-[#806D60] hover:text-[#493A33]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {FilterPanel}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
