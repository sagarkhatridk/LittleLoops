import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnnouncementBar } from './AnnouncementBar';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WishlistDrawer } from './WishlistDrawer';

export function Layout({
  children,
  wishlistIds,
  wishlistCount,
  onToggleWishlist,
  onClearWishlist,
}) {
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3EB] text-[#493A33]">
      <AnnouncementBar />
      <Navbar
        wishlistCount={wishlistCount}
        onOpenWishlist={() => setWishlistOpen(true)}
      />
      <main className="flex-1">{children}</main>
      <Footer />
      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistIds={wishlistIds}
        onToggleWishlist={onToggleWishlist}
        onClearWishlist={onClearWishlist}
      />
    </div>
  );
}
