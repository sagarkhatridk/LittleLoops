import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { useWishlist } from './hooks/useWishlist';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { CollectionDetailsPage } from './pages/CollectionDetailsPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const {
    wishlistIds,
    wishlistCount,
    toggleWishlist,
    isWishlisted,
    clearWishlist,
  } = useWishlist();

  return (
    <Layout
      wishlistIds={wishlistIds}
      wishlistCount={wishlistCount}
      onToggleWishlist={toggleWishlist}
      onClearWishlist={clearWishlist}
    >
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              isWishlisted={isWishlisted}
              onToggleWishlist={toggleWishlist}
            />
          }
        />
        <Route
          path="/shop"
          element={
            <ShopPage
              isWishlisted={isWishlisted}
              onToggleWishlist={toggleWishlist}
            />
          }
        />
        <Route
          path="/products/:slug"
          element={
            <ProductDetailsPage
              isWishlisted={isWishlisted}
              onToggleWishlist={toggleWishlist}
            />
          }
        />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route
          path="/collections/:slug"
          element={
            <CollectionDetailsPage
              isWishlisted={isWishlisted}
              onToggleWishlist={toggleWishlist}
            />
          }
        />
        <Route path="/our-story" element={<OurStoryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
