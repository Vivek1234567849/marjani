import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { CurrencyProvider } from './context/CurrencyContext';
import { ThemeProvider } from './context/ThemeContext';
import AnnouncementBar from './components/AnnouncementBar';
import IntroSplash from './components/IntroSplash';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import SearchOverlay from './components/SearchOverlay';
import PromoOfferTab from './components/PromoOfferTab';
import AddToBagToast from './components/AddToBagToast';
import ProductModal from './components/ProductModal';
import SizeGuideModal from './components/SizeGuideModal';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

const WISHLIST_STORAGE_KEY = 'marjani_wishlist_v1';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [promoCode, setPromoCode] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState(null);
  const [addedToastEvent, setAddedToastEvent] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistItems)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistItems]);

  const handleAddToCart = (product, variant, customNote = '') => {
    const chosenVariant = variant || product.variants?.[0] || 'Standard';
    const trimmedNote = (customNote || '').trim();

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.id === product.id &&
          item.variant === chosenVariant &&
          (item.customNote || '') === trimmedNote
      );
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          videoSrc: product.videoSrc,
          variant: chosenVariant,
          customNote: trimmedNote,
          quantity: 1,
        },
      ];
    });

    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setAddedToastEvent({
      id: product.id,
      name: product.name,
      image: product.image,
      videoSrc: product.videoSrc,
      variant: chosenVariant,
      timestamp: Date.now(),
    });
    toastTimerRef.current = window.setTimeout(() => {
      setAddedToastEvent(null);
    }, 2900);
  };

  const handleUpdateQty = (id, variant, nextQty, customNote = '') => {
    if (nextQty <= 0) {
      handleRemoveItem(id, variant, customNote);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id &&
        item.variant === variant &&
        (item.customNote || '') === (customNote || '')
          ? { ...item, quantity: nextQty }
          : item
      )
    );
  };

  const handleRemoveItem = (id, variant, customNote = '') => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.id === id &&
            item.variant === variant &&
            (item.customNote || '') === (customNote || '')
          )
      )
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleToggleWishlist = (product) => {
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [product, ...prev];
    });
  };

  const handleMoveWishlistToBag = (product) => {
    handleAddToCart(product, product.variants?.[0] || 'Standard');
    setWishlistItems((prev) => prev.filter((item) => item.id !== product.id));
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  };

  const wishlistIds = wishlistItems.map((item) => item.id);
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <ThemeProvider>
      <CurrencyProvider>
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            <ScrollToTop />

            {showIntro && <IntroSplash onFinish={() => setShowIntro(false)} />}

            <div className="min-h-screen flex flex-col bg-white dark:bg-[#0C0F10] text-[#1F1E1C] dark:text-[#F5F1E8] transition-colors duration-300">
          <AnnouncementBar />

          <Navbar
            cartCount={totalCount}
            wishlistCount={wishlistItems.length}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenWishlist={() => setIsWishlistOpen(true)}
            onOpenSearch={() => setIsSearchOpen(true)}
          />

          <main className="flex-1">
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    onReplayIntro={() => setShowIntro(true)}
                    onAddToCart={handleAddToCart}
                    onInspectProduct={(product) => setInspectedProduct(product)}
                    wishlistIds={wishlistIds}
                    onToggleWishlist={handleToggleWishlist}
                  />
                }
              />
              <Route
                path="/shop"
                element={
                  <ShopPage
                    onAddToCart={handleAddToCart}
                    onInspectProduct={(product) => setInspectedProduct(product)}
                    onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
                    wishlistIds={wishlistIds}
                    onToggleWishlist={handleToggleWishlist}
                  />
                }
              />
              <Route
                path="/product/:id"
                element={
                  <ProductDetailPage
                    onAddToCart={handleAddToCart}
                    onInspectProduct={(product) => setInspectedProduct(product)}
                    onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
                    wishlistIds={wishlistIds}
                    onToggleWishlist={handleToggleWishlist}
                  />
                }
              />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route
                path="*"
                element={
                  <HomePage
                    onReplayIntro={() => setShowIntro(true)}
                    onAddToCart={handleAddToCart}
                    onInspectProduct={(product) => setInspectedProduct(product)}
                    wishlistIds={wishlistIds}
                    onToggleWishlist={handleToggleWishlist}
                  />
                }
              />
            </Routes>
          </main>

          <Footer
            onReplayIntro={() => setShowIntro(true)}
            onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
          />

          <PromoOfferTab
            promoApplied={Boolean(promoCode)}
            onApplyPromo={(code) => setPromoCode(code)}
          />

          <SearchOverlay
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
            onInspectProduct={(product) => setInspectedProduct(product)}
          />

          <WishlistDrawer
            isOpen={isWishlistOpen}
            onClose={() => setIsWishlistOpen(false)}
            items={wishlistItems}
            onToggleWishlist={handleToggleWishlist}
            onMoveToBag={handleMoveWishlistToBag}
            onInspectProduct={(product) => setInspectedProduct(product)}
          />

          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            items={cartItems}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            promoCode={promoCode}
            onApplyPromo={(code) => setPromoCode(code)}
          />

          <ProductModal
            product={inspectedProduct}
            onClose={() => setInspectedProduct(null)}
            onAddToCart={handleAddToCart}
            isWishlisted={
              inspectedProduct
                ? wishlistIds.includes(inspectedProduct.id)
                : false
            }
            onToggleWishlist={handleToggleWishlist}
          />

          <SizeGuideModal
            isOpen={isSizeGuideOpen}
            onClose={() => setIsSizeGuideOpen(false)}
          />

          <AddToBagToast
            addedEvent={addedToastEvent}
            onDismiss={() => setAddedToastEvent(null)}
            onOpenCart={() => setIsCartOpen(true)}
          />
            </div>
          </BrowserRouter>
        </MotionConfig>
      </CurrencyProvider>
    </ThemeProvider>
  );
}
