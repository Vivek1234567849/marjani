import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar({ cartCount, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[rgba(31,30,28,0.1)]'
          : 'bg-white/92 backdrop-blur-sm border-b border-[rgba(31,30,28,0.06)]'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark & Original Emblem */}
          <Link
            to="/"
            onClick={closeMobile}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B] shrink-0"
            aria-label="Marjani Home"
          >
            <BrandLogo size="md" />
          </Link>

          {/* Zone 2: Separate Page Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `marjani-nav-link text-sm font-medium tracking-wide whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B] ${
                    isActive
                      ? 'text-[#1F1E1C] border-b border-[#C6A15B]'
                      : 'text-[#5C5852]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Shopping Bag + Mobile Menu */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag, ${cartCount} items`}
              className="inline-flex items-center gap-2 rounded-sm border border-[rgba(31,30,28,0.16)] bg-white px-4 py-2 text-sm font-medium text-[#1F1E1C] transition-colors duration-150 hover:border-[#C6A15B] hover:bg-[#FAF8F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#967534]" strokeWidth={1.75} />
              <span>Bag</span>
              <span className="tabular-nums text-[#5C5852]">({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(31,30,28,0.14)] text-[#1F1E1C] hover:bg-[#FAF8F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[rgba(31,30,28,0.08)] bg-white px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-3 text-base font-medium rounded-sm transition-colors ${
                    isActive
                      ? 'bg-[#FAF8F4] text-[#1F1E1C]'
                      : 'text-[#5C5852] hover:bg-[#FAF8F4] hover:text-[#1F1E1C]'
                  }`
                }
              >
                <span>{link.label}</span>
                <span className="text-[#C6A15B]" aria-hidden="true">
                  →
                </span>
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
