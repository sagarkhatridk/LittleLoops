import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'little_loops_wishlist';

export function useWishlist() {
  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [wishlistIds]);

  // Sync across tabs/components via custom event
  useEffect(() => {
    const handleSync = (event) => {
      if (Array.isArray(event.detail)) {
        setWishlistIds(event.detail);
      }
    };
    window.addEventListener('little-loops-wishlist-sync', handleSync);
    return () => window.removeEventListener('little-loops-wishlist-sync', handleSync);
  }, []);

  const toggleWishlist = useCallback((productId) => {
    setWishlistIds((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      window.dispatchEvent(new CustomEvent('little-loops-wishlist-sync', { detail: next }));
      return next;
    });
  }, []);

  const isWishlisted = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const clearWishlist = useCallback(() => {
    setWishlistIds([]);
    window.dispatchEvent(new CustomEvent('little-loops-wishlist-sync', { detail: [] }));
  }, []);

  return {
    wishlistIds,
    wishlistCount: wishlistIds.length,
    toggleWishlist,
    isWishlisted,
    clearWishlist,
  };
}
