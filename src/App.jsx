import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import IntroSplash from './components/IntroSplash';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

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
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState(null);

  const handleAddToCart = (product, variant) => {
    const chosenVariant = variant || product.variants?.[0] || 'Standard';
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.variant === chosenVariant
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
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateQty = (id, variant, nextQty) => {
    if (nextQty <= 0) {
      handleRemoveItem(id, variant);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.variant === variant
          ? { ...item, quantity: nextQty }
          : item
      )
    );
  };

  const handleRemoveItem = (id, variant) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && item.variant === variant))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <BrowserRouter>
      <ScrollToTop />

      {showIntro && <IntroSplash onFinish={() => setShowIntro(false)} />}

      <div className="min-h-screen flex flex-col bg-white text-[#1F1E1C]">
        <Navbar
          cartCount={totalCount}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<HomePage onReplayIntro={() => setShowIntro(true)} />}
            />
            <Route
              path="/shop"
              element={
                <ShopPage
                  onAddToCart={handleAddToCart}
                  onInspectProduct={(product) => setInspectedProduct(product)}
                />
              }
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route
              path="*"
              element={<HomePage onReplayIntro={() => setShowIntro(true)} />}
            />
          </Routes>
        </main>

        <Footer onReplayIntro={() => setShowIntro(true)} />

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />

        <ProductModal
          product={inspectedProduct}
          onClose={() => setInspectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      </div>
    </BrowserRouter>
  );
}
