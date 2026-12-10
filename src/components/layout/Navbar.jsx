import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Heart, Menu, X } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/collections', label: 'Collections' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar({ wishlistCount, onOpenWishlist }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
      setSearchQuery('');
    } else {
      navigate('/shop');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DACE] bg-[#F8F3EB]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 sm:h-20 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Brand Wordmark */}
        <div className="flex items-center">
          <BrandMark />
        </div>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[13px] uppercase tracking-[0.15em] transition-colors ${
                  isActive
                    ? 'text-[#493A33] font-medium after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#B88970]'
                    : 'text-[#806D60] hover:text-[#493A33]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Search, Wishlist, Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={searchOpen ? 'Close search' : 'Search products'}
            aria-expanded={searchOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#493A33] hover:bg-[#EFE5D8] transition-colors"
          >
            {searchOpen ? (
              <X className="h-[18px] w-[18px]" strokeWidth={1.6} />
            ) : (
              <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist, ${wishlistCount} items`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#493A33] hover:bg-[#EFE5D8] transition-colors"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.6} />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B88970] px-1 text-[10px] font-medium text-white tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full text-[#493A33] hover:bg-[#EFE5D8] transition-colors"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.6} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#E5DACE] bg-[#EFE5D8]/60"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-2xl items-center gap-3 px-5 py-3.5 sm:px-8"
            >
              <Search className="h-4 w-4 shrink-0 text-[#806D60]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search bouquets, teddy bears, crochet bags..."
                aria-label="Search Little Loops products"
                autoFocus
                className="w-full bg-transparent text-sm text-[#493A33] placeholder:text-[#806D60]/70 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-[#493A33] px-4 py-1.5 text-xs uppercase tracking-[0.14em] text-[#F8F3EB] hover:bg-[#B88970] transition-colors"
              >
                Search
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#E5DACE] bg-[#F8F3EB] lg:hidden"
          >
            <div className="flex flex-col px-6 py-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `py-1.5 font-serif text-2xl transition-colors ${
                      isActive ? 'text-[#B88970] italic' : 'text-[#493A33]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
