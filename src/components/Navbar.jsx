import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import ThemeToggleButton from './ThemeToggleButton';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar({
  cartCount,
  wishlistCount = 0,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bagBumpKey, setBagBumpKey] = useState(0);
  const prevCartCount = useRef(cartCount);
  const lastScrollY = useRef(0);
  const tickingRef = useRef(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (cartCount > prevCartCount.current) {
      setBagBumpKey((prev) => prev + 1);
    }
    prevCartCount.current = cartCount;
  }, [cartCount]);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const updateNavbarState = () => {
      const currentY = Math.max(window.scrollY, 0);
      const delta = currentY - lastScrollY.current;

      setScrolled(currentY > 16);

      if (currentY <= 60) {
        setHiddenOnScroll(false);
      } else if (delta > 3 && currentY > 110) {
        setHiddenOnScroll(true);
      } else if (delta < -3) {
        setHiddenOnScroll(false);
      }

      lastScrollY.current = currentY;
      tickingRef.current = false;
    };

    const handleScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        window.requestAnimationFrame(updateNavbarState);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setHiddenOnScroll(false);
  }, [pathname]);

  const shouldHide = hiddenOnScroll && !mobileOpen;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{
        y: shouldHide ? '-110%' : '0%',
        opacity: 1,
      }}
      transition={{
        y: {
          duration: 0.52,
          ease: [0.22, 1, 0.36, 1],
        },
        opacity: {
          duration: 0.35,
        },
      }}
      style={{ willChange: 'transform' }}
      aria-hidden={shouldHide}
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow] duration-300 ${
        shouldHide ? 'pointer-events-none' : 'pointer-events-auto'
      } ${
        scrolled
          ? 'bg-white/98 dark:bg-[#0E1314]/98 border-b border-[rgba(198,161,91,0.4)] shadow-[0_12px_32px_-16px_rgba(31,30,28,0.22)] dark:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.65)]'
          : 'bg-white dark:bg-[#0C0F10] border-b border-[rgba(31,30,28,0.08)] dark:border-[rgba(245,241,232,0.1)]'
      }`}
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3 sm:gap-6">
          {/* Left Zone: Brand Wordmark & Emblem */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B] shrink-0 block"
              aria-label="Marjani Home"
            >
              <BrandLogo size="md" />
            </Link>
          </motion.div>

          {/* Center Zone: Primary Page Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className="relative py-2 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B]"
              >
                {({ isActive }) => (
                  <motion.span
                    whileHover={{ y: -1 }}
                    transition={{ duration: 0.16 }}
                    className={`inline-block transition-colors duration-200 ${
                      isActive
                        ? 'text-[#1F1E1C] dark:text-[#FAF8F4]'
                        : 'text-[#5C5852] dark:text-[#B7B0A4] hover:text-[#1F1E1C] dark:hover:text-[#FAF8F4]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="marjani-nav-active"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#C6A15B]"
                      />
                    )}
                  </motion.span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Zone: Attractive Daylight/Evening Button, Search, Favorites, Bag & Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div className="hidden sm:block">
              <ThemeToggleButton />
            </div>

            {onOpenSearch && (
              <motion.button
                type="button"
                onClick={onOpenSearch}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Search boutique catalog"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(31,30,28,0.14)] dark:border-white/15 bg-white dark:bg-[#131819] text-[#1F1E1C] dark:text-[#F5F1E8] transition-colors hover:border-[#C6A15B] hover:bg-[#FAF8F4] dark:hover:bg-[#1B2425] cursor-pointer"
              >
                <Search className="h-4 w-4 text-[#5C5852] dark:text-[#C8C1B4]" strokeWidth={1.75} />
              </motion.button>
            )}

            {onOpenWishlist && (
              <motion.button
                type="button"
                onClick={onOpenWishlist}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.94 }}
                aria-label={`Open saved favorites, ${wishlistCount} items`}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(31,30,28,0.14)] dark:border-white/15 bg-white dark:bg-[#131819] text-[#1F1E1C] dark:text-[#F5F1E8] transition-colors hover:border-[#C6A15B] hover:bg-[#FAF8F4] dark:hover:bg-[#1B2425] cursor-pointer"
              >
                <Heart
                  className={`h-4 w-4 ${
                    wishlistCount > 0
                      ? 'fill-[#9F3A2F] text-[#9F3A2F] dark:fill-[#E56B60] dark:text-[#E56B60]'
                      : 'text-[#5C5852] dark:text-[#C8C1B4]'
                  }`}
                  strokeWidth={1.75}
                />
                {wishlistCount > 0 && (
                  <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#233D3D] dark:bg-[#C6A15B] px-1 text-[10px] font-semibold tabular-nums text-white dark:text-[#141311]">
                    {wishlistCount}
                  </span>
                )}
              </motion.button>
            )}

            <motion.button
              key={`bag-btn-${bagBumpKey}`}
              type="button"
              onClick={onOpenCart}
              initial={bagBumpKey > 0 ? { rotate: 0, scale: 1 } : false}
              animate={
                bagBumpKey > 0
                  ? {
                      rotate: [0, -8, 8, -4, 0],
                      scale: [1, 1.12, 0.98, 1.04, 1],
                    }
                  : { rotate: 0, scale: 1 }
              }
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              aria-label={`Open shopping bag, ${cartCount} items`}
              className="relative inline-flex items-center gap-2 rounded-sm border border-[rgba(31,30,28,0.16)] dark:border-[rgba(213,178,110,0.4)] bg-white dark:bg-[#131819] px-3 sm:px-4 h-10 text-sm font-medium text-[#1F1E1C] dark:text-[#F5F1E8] transition-colors duration-150 hover:border-[#C6A15B] hover:bg-[#FAF8F4] dark:hover:bg-[#1B2425] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {bagBumpKey > 0 && (
                <motion.span
                  key={`pop-${bagBumpKey}`}
                  initial={{ opacity: 1, y: 0, scale: 0.7 }}
                  animate={{ opacity: 0, y: -18, scale: 1.15 }}
                  transition={{ duration: 0.75, ease: 'easeOut' }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 right-1 rounded-full bg-[#C6A15B] px-1.5 py-0.5 text-[9px] font-bold text-[#1F1E1C]"
                >
                  +1
                </motion.span>
              )}
              <ShoppingBag className="h-4 w-4 text-[#967534] dark:text-[#D5B26E]" strokeWidth={1.75} />
              <span className="hidden lg:inline">Bag</span>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.7, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className="tabular-nums text-[#233D3D] dark:text-[#E6CB93] font-semibold"
                >
                  ({cartCount})
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(31,30,28,0.14)] dark:border-white/15 text-[#1F1E1C] dark:text-[#F5F1E8] hover:bg-[#FAF8F4] dark:hover:bg-[#1B2425] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Animated Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-[rgba(31,30,28,0.08)] dark:border-white/10 bg-white dark:bg-[#0E1314]"
          >
            <nav aria-label="Mobile navigation" className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05, duration: 0.22 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3 py-3 text-base font-medium rounded-sm transition-colors ${
                        isActive
                          ? 'bg-[#FAF8F4] dark:bg-[#172021] text-[#1F1E1C] dark:text-[#FAF8F4] border-b border-[#C6A15B]'
                          : 'text-[#5C5852] dark:text-[#B7B0A4] hover:bg-[#FAF8F4] dark:hover:bg-[#172021] hover:text-[#1F1E1C] dark:hover:text-[#FAF8F4]'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <span className="text-[#C6A15B]" aria-hidden="true">
                      →
                    </span>
                  </NavLink>
                </motion.div>
              ))}

              <div className="pt-3 mt-2 border-t border-[rgba(31,30,28,0.08)] dark:border-white/10 flex items-center justify-between px-3">
                <span className="text-xs font-medium text-[#5C5852] dark:text-[#B7B0A4]">
                  Theme
                </span>
                <ThemeToggleButton compact />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
