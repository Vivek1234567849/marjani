import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Plus, Trash2, X } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

export default function WishlistDrawer({
  isOpen,
  onClose,
  items,
  onToggleWishlist,
  onMoveToBag,
  onInspectProduct,
}) {
  const { formatPrice } = useCurrency();
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Saved Favorites"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="flex h-full w-full max-w-md flex-col bg-white dark:bg-[#111718] border-l border-[rgba(31,30,28,0.12)] dark:border-white/12 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(31,30,28,0.08)] dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <Heart className="h-4 w-4 fill-[#967534] text-[#967534] dark:fill-[#E6CB93] dark:text-[#E6CB93]" />
                <h2 className="font-display text-2xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4]">
                  Saved Favorites
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close favorites drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#5C5852] dark:text-[#B7B0A4] hover:bg-[#FAF8F4] dark:hover:bg-[#1B2425] hover:text-[#1F1E1C] dark:hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <Heart className="h-8 w-8 text-[#C6A15B]" strokeWidth={1.5} />
                  <p className="font-display text-2xl text-[#1F1E1C] dark:text-[#FAF8F4]">
                    No favorites saved yet
                  </p>
                  <p className="text-sm text-[#5C5852] dark:text-[#B7B0A4] max-w-xs">
                    Tap the heart icon on any dress or jewelry piece to shortlist your favorites before ordering.
                  </p>
                  <Link
                    to="/shop"
                    onClick={onClose}
                    className="rounded-sm border border-[rgba(31,30,28,0.18)] dark:border-white/20 px-6 py-2.5 text-xs font-medium text-[#1F1E1C] dark:text-[#FAF8F4] hover:border-[#C6A15B] hover:bg-[#FAF8F4] dark:hover:bg-[#1B2425]"
                  >
                    Browse Catalog
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[rgba(31,30,28,0.08)] dark:divide-white/10">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        layout
                        key={item.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        className="py-4 flex gap-4"
                      >
                        <Link
                          to={`/product/${item.id}`}
                          onClick={onClose}
                          className="h-24 w-20 shrink-0 overflow-hidden rounded-sm bg-[#FAF8F4] dark:bg-[#161D1E] border border-[rgba(31,30,28,0.08)] dark:border-white/10 cursor-pointer"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-top"
                          />
                        </Link>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.12em] text-[#967534] dark:text-[#E6CB93]">
                              {item.category}
                            </p>
                            <Link
                              to={`/product/${item.id}`}
                              onClick={onClose}
                              className="block"
                            >
                              <h3 className="font-display text-lg font-medium text-[#1F1E1C] dark:text-[#FAF8F4] hover:text-[#967534] dark:hover:text-[#E6CB93] transition-colors truncate">
                                {item.name}
                              </h3>
                            </Link>
                            <p className="text-xs font-medium tabular-nums text-[#5C5852] dark:text-[#B7B0A4] mt-0.5">
                              {formatPrice(item.price)}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-2">
                            <button
                              type="button"
                              onClick={() => onMoveToBag(item)}
                              className="inline-flex items-center gap-1.5 rounded-sm bg-[#233D3D] dark:bg-[#C6A15B] px-3 py-1.5 text-xs font-medium text-white dark:text-[#141311] hover:bg-[#1B3030] dark:hover:bg-[#E4C78D] transition-colors cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5 text-[#C6A15B] dark:text-[#141311]" />
                              <span>Move to Bag</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleWishlist(item)}
                              aria-label={`Remove ${item.name} from favorites`}
                              className="inline-flex items-center gap-1 text-xs text-[#5C5852] dark:text-[#B7B0A4] hover:text-[#1F1E1C] dark:hover:text-white cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
