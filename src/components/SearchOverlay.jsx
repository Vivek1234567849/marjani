import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ALL_CATALOG_ITEMS } from '../data/products';
import { useCurrency } from '../context/CurrencyContext';

export default function SearchOverlay({ isOpen, onClose, onInspectProduct }) {
  const { formatPrice } = useCurrency();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 80);
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? ALL_CATALOG_ITEMS.filter(
        (item) =>
          item.name.toLowerCase().includes(trimmed) ||
          item.category.toLowerCase().includes(trimmed) ||
          item.material.toLowerCase().includes(trimmed)
      ).slice(0, 6)
    : ALL_CATALOG_ITEMS.slice(0, 4);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search Marjani boutique"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-white dark:bg-[#111718] border-b border-[rgba(198,161,91,0.4)] shadow-2xl"
          >
            <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 py-6 space-y-5">
              {/* Search Input Row */}
              <div className="flex items-center gap-3 border-b border-[rgba(31,30,28,0.14)] dark:border-white/15 pb-3">
                <Search className="h-5 w-5 text-[#967534] dark:text-[#E6CB93] shrink-0" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Velvet Suits, Afghani Dresses, Jhumkas, Rings..."
                  className="w-full bg-transparent text-base sm:text-lg text-[#1F1E1C] dark:text-[#FAF8F4] placeholder:text-[#8E8980] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#5C5852] dark:text-[#B7B0A4] hover:bg-[#FAF8F4] dark:hover:bg-[#1B2425] hover:text-[#1F1E1C] dark:hover:text-white cursor-pointer shrink-0"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Quick Suggestions / Live Results */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#5C5852] dark:text-[#B7B0A4]">
                  <span className="uppercase tracking-[0.18em] text-[#967534] dark:text-[#E6CB93] font-medium">
                    {trimmed
                      ? `${matches.length} Matching Pieces`
                      : 'Popular in Boutique'}
                  </span>
                  <Link
                    to="/shop"
                    onClick={onClose}
                    className="inline-flex items-center gap-1 font-medium text-[#233D3D] dark:text-[#E6CB93] hover:text-[#967534] dark:hover:text-white"
                  >
                    <span>Browse Full Shop</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B]" />
                  </Link>
                </div>

                {matches.length === 0 ? (
                  <p className="py-6 text-sm text-[#5C5852] dark:text-[#B7B0A4]">
                    No items found for “{query}”. Try searching “Velvet”, “Afghani”, “Jhumka”, or “Anarkali”.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
                    {matches.map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        onClick={onClose}
                        className="group flex items-center gap-3.5 rounded-sm border border-[rgba(31,30,28,0.08)] dark:border-white/10 bg-[#FAF8F4] dark:bg-[#161D1E] p-2.5 text-left hover:border-[#C6A15B] hover:bg-white dark:hover:bg-[#1B2425] transition-colors cursor-pointer"
                      >
                        <div className="h-16 w-14 shrink-0 overflow-hidden rounded-sm bg-white dark:bg-[#1B2425] border border-[rgba(31,30,28,0.08)] dark:border-white/10">
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] uppercase tracking-[0.14em] text-[#967534] dark:text-[#E6CB93]">
                            {item.category}
                          </p>
                          <p className="font-display text-lg font-medium text-[#1F1E1C] dark:text-[#FAF8F4] group-hover:text-[#967534] dark:group-hover:text-[#E6CB93] truncate">
                            {item.name}
                          </p>
                          <p className="text-xs font-medium tabular-nums text-[#5C5852] dark:text-[#B7B0A4]">
                            {formatPrice(item.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
