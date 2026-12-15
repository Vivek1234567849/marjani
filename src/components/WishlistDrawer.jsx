import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Plus, Trash2, X } from 'lucide-react';
import { BRAND } from '../data/products';

export default function WishlistDrawer({
  isOpen,
  onClose,
  items,
  onToggleWishlist,
  onMoveToBag,
  onInspectProduct,
}) {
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
            className="flex h-full w-full max-w-md flex-col bg-white border-l border-[rgba(31,30,28,0.12)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(31,30,28,0.08)]">
              <div className="flex items-center gap-2.5">
                <Heart className="h-4 w-4 fill-[#967534] text-[#967534]" />
                <h2 className="font-display text-2xl font-medium text-[#1F1E1C]">
                  Saved Favorites
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close favorites drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#5C5852] hover:bg-[#FAF8F4] hover:text-[#1F1E1C] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <Heart className="h-8 w-8 text-[#C6A15B]" strokeWidth={1.5} />
                  <p className="font-display text-2xl text-[#1F1E1C]">
                    No favorites saved yet
                  </p>
                  <p className="text-sm text-[#5C5852] max-w-xs">
                    Tap the heart icon on any dress or jewelry piece to shortlist your favorites before ordering.
                  </p>
                  <Link
                    to="/shop"
                    onClick={onClose}
                    className="rounded-sm border border-[rgba(31,30,28,0.18)] px-6 py-2.5 text-xs font-medium text-[#1F1E1C] hover:border-[#C6A15B] hover:bg-[#FAF8F4]"
                  >
                    Browse Catalog
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[rgba(31,30,28,0.08)]">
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
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onInspectProduct(item);
                          }}
                          className="h-24 w-20 shrink-0 overflow-hidden rounded-sm bg-[#FAF8F4] border border-[rgba(31,30,28,0.08)] cursor-pointer"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-contain"
                          />
                        </button>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.12em] text-[#967534]">
                              {item.category}
                            </p>
                            <h3 className="font-display text-lg font-medium text-[#1F1E1C] truncate">
                              {item.name}
                            </h3>
                            <p className="text-xs font-medium tabular-nums text-[#5C5852] mt-0.5">
                              ${item.price.toFixed(2)} {BRAND.currency}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-2">
                            <button
                              type="button"
                              onClick={() => onMoveToBag(item)}
                              className="inline-flex items-center gap-1.5 rounded-sm bg-[#233D3D] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1B3030] transition-colors cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5 text-[#C6A15B]" />
                              <span>Move to Bag</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleWishlist(item)}
                              aria-label={`Remove ${item.name} from favorites`}
                              className="inline-flex items-center gap-1 text-xs text-[#5C5852] hover:text-[#1F1E1C] cursor-pointer"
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
