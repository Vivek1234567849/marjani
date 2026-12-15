import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Heart, Plus, Ruler, X } from 'lucide-react';
import { ALL_CATALOG_ITEMS, BRAND } from '../data/products';

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
  isWishlisted = false,
  onToggleWishlist,
}) {
  const [selectedVariant, setSelectedVariant] = useState(
    product?.variants?.[0] || ''
  );
  const [customNotes, setCustomNotes] = useState('');
  const [showTailoring, setShowTailoring] = useState(false);
  const [added, setAdded] = useState(false);
  const [pairingAdded, setPairingAdded] = useState(false);

  useEffect(() => {
    if (product?.variants?.length) {
      setSelectedVariant(product.variants[0]);
      setCustomNotes('');
      setShowTailoring(product.variants[0] === 'Custom Fit');
      setAdded(false);
      setPairingAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  const isApparel =
    product &&
    ['Traditional Dresses', 'Velvet Suits', 'Co-ord Sets'].includes(
      product.category
    );

  // Suggest complementary pairing (jewelry for apparel, dress for jewelry)
  const pairingItem = product
    ? isApparel
      ? ALL_CATALOG_ITEMS.find((p) => p.id === 'kundan-pearl-jhumkas') ||
        ALL_CATALOG_ITEMS.find((p) => p.id === 'afghani-ghungroo-ring')
      : ALL_CATALOG_ITEMS.find((p) => p.id === 'midnight-coin-afghani-gown')
    : null;

  const handleVariantSelect = (variant) => {
    setSelectedVariant(variant);
    if (variant === 'Custom Fit') {
      setShowTailoring(true);
    }
  };

  const handleAdd = () => {
    if (!product) return;
    onAddToCart(product, selectedVariant, customNotes.trim());
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
      onClose();
    }, 650);
  };

  const handleAddPairing = () => {
    if (!pairingItem) return;
    onAddToCart(pairingItem, pairingItem.variants?.[0] || 'Standard');
    setPairingAdded(true);
    window.setTimeout(() => setPairingAdded(false), 1600);
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-sm bg-white border border-[rgba(31,30,28,0.12)] shadow-2xl grid grid-cols-1 md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute right-3 top-3 z-10 flex items-center gap-2">
              {onToggleWishlist && (
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product)}
                  aria-label={
                    isWishlisted
                      ? `Remove ${product.name} from favorites`
                      : `Save ${product.name} to favorites`
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-white/95 text-[#1F1E1C] border border-[rgba(31,30,28,0.12)] hover:border-[#C6A15B] cursor-pointer"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isWishlisted ? 'fill-[#9F3A2F] text-[#9F3A2F]' : ''
                    }`}
                  />
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close product preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-white/95 text-[#1F1E1C] border border-[rgba(31,30,28,0.12)] hover:bg-[#FAF8F4] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-[#FAF8F4] aspect-[3/4] md:aspect-auto md:h-full flex items-center justify-center p-4">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain block max-h-[500px]"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs text-[#5C5852]">
                  <span>{product.category}</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#C6A15B]">
                    ·
                  </span>
                  <span>{product.tag}</span>
                </p>

                <h3
                  id="product-modal-title"
                  className="font-display text-2xl sm:text-3xl font-medium text-[#1F1E1C] leading-tight"
                >
                  {product.name}
                </h3>

                <p className="text-xl font-medium tabular-nums text-[#1F1E1C]">
                  ${product.price.toFixed(2)} {BRAND.currency}
                </p>

                <p className="text-sm leading-relaxed text-[#5C5852]">
                  {product.description}
                </p>

                <p className="text-xs text-[#5C5852]">
                  Finish &amp; Material:{' '}
                  <span className="text-[#1F1E1C]">{product.material}</span>
                </p>

                {product.variants?.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="block text-xs font-medium text-[#1F1E1C]">
                        Select Option
                      </span>

                      {isApparel && (
                        <button
                          type="button"
                          onClick={() => setShowTailoring((prev) => !prev)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#967534] hover:text-[#1F1E1C] cursor-pointer"
                        >
                          <Ruler className="h-3 w-3" />
                          <span>
                            {showTailoring
                              ? 'Hide Custom Measurements'
                              : 'Add Custom Measurements'}
                          </span>
                        </button>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((variant) => {
                        const active = selectedVariant === variant;
                        return (
                          <button
                            key={variant}
                            type="button"
                            onClick={() => handleVariantSelect(variant)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                              active
                                ? 'border-[#233D3D] bg-[#233D3D] text-white'
                                : 'border-[rgba(31,30,28,0.16)] bg-white text-[#1F1E1C] hover:border-[#C6A15B]'
                            }`}
                          >
                            {variant}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Optional Custom Tailoring Notes */}
                <AnimatePresence>
                  {isApparel && showTailoring && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-1 space-y-1.5">
                        <label
                          htmlFor="custom-tailoring-input"
                          className="block text-[11px] font-medium text-[#233D3D]"
                        >
                          Custom Measurements (sent directly to WhatsApp order)
                        </label>
                        <input
                          id="custom-tailoring-input"
                          type="text"
                          value={customNotes}
                          onChange={(e) => setCustomNotes(e.target.value)}
                          placeholder='e.g. Chest 38", Waist 32", Length 50", Sleeve 22"'
                          className="w-full rounded-sm border border-[rgba(198,161,91,0.5)] bg-[#FAF8F4] px-3 py-2 text-xs text-[#1F1E1C] placeholder:text-[#8E8980] focus:border-[#233D3D] focus:outline-none"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Complete the Look Pairing Recommendation */}
                {pairingItem && pairingItem.id !== product.id && (
                  <div className="pt-3 border-t border-[rgba(31,30,28,0.08)] space-y-2">
                    <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#967534]">
                      Complete the Look
                    </p>
                    <div className="flex items-center justify-between gap-3 rounded-sm bg-[#FAF8F4] border border-[rgba(31,30,28,0.08)] p-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={pairingItem.image}
                          alt={pairingItem.name}
                          referrerPolicy="no-referrer"
                          className="h-12 w-10 object-contain bg-white rounded-sm border border-[rgba(31,30,28,0.08)] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#1F1E1C] truncate">
                            {pairingItem.name}
                          </p>
                          <p className="text-[11px] tabular-nums text-[#5C5852]">
                            ${pairingItem.price.toFixed(2)} {BRAND.currency}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleAddPairing}
                        className={`inline-flex items-center gap-1 rounded-sm px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          pairingAdded
                            ? 'bg-[#C6A15B] text-[#1F1E1C]'
                            : 'bg-white border border-[rgba(31,30,28,0.16)] text-[#1F1E1C] hover:border-[#C6A15B]'
                        }`}
                      >
                        {pairingAdded ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>Paired</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3 w-3 text-[#967534]" />
                            <span>Pair</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={handleAdd}
                className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#233D3D] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1B3030] cursor-pointer"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4 text-[#C6A15B]" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <span>
                    Add to Bag — ${product.price.toFixed(2)} {BRAND.currency}
                  </span>
                )}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
