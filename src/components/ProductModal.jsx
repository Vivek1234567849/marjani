import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Heart, Play, Plus, Ruler, Sparkles, X } from 'lucide-react';
import { ALL_CATALOG_ITEMS, getCareInstructions } from '../data/products';
import { useCurrency } from '../context/CurrencyContext';

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
  isWishlisted = false,
  onToggleWishlist,
}) {
  const { formatPrice } = useCurrency();
  const [selectedVariant, setSelectedVariant] = useState(
    product?.variants?.[0] || ''
  );
  const [activeTab, setActiveTab] = useState('details');
  const [customNotes, setCustomNotes] = useState('');
  const [showTailoring, setShowTailoring] = useState(false);
  const [added, setAdded] = useState(false);
  const [pairingAdded, setPairingAdded] = useState(false);
  const [activeAngleIdx, setActiveAngleIdx] = useState(0);

  const baseAngles =
    product?.images?.length > 0
      ? product.images.map((img) => ({ ...img, type: 'image' }))
      : product
      ? [{ src: product.image, label: 'Front', type: 'image' }]
      : [];
  const angles = product?.videoSrc
    ? [
        ...baseAngles,
        {
          src: product.videoSrc,
          poster: product.image,
          label: 'Video',
          type: 'video',
        },
      ]
    : baseAngles;

  useEffect(() => {
    if (product?.variants?.length) {
      setSelectedVariant(product.variants[0]);
      setActiveTab('details');
      setCustomNotes('');
      setShowTailoring(product.variants[0] === 'Custom Fit');
      setAdded(false);
      setPairingAdded(false);
      setActiveAngleIdx(0);
      if (product.images?.length) {
        product.images.forEach((angle) => {
          if (angle.src) {
            const img = new window.Image();
            img.decoding = 'sync';
            img.src = angle.src;
          }
        });
      }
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
      ? ALL_CATALOG_ITEMS.find((p) => p.id === 'obsidian-stone-filigree-earrings') ||
        ALL_CATALOG_ITEMS.find((p) => p.id === 'turquoise-ghungroo-statement-ring')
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
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-sm bg-white dark:bg-[#111718] border border-[rgba(31,30,28,0.12)] dark:border-[rgba(213,178,110,0.3)] shadow-2xl grid grid-cols-1 md:grid-cols-2"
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
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-white/95 dark:bg-[#182021] text-[#1F1E1C] dark:text-[#FAF8F4] border border-[rgba(31,30,28,0.12)] dark:border-white/15 hover:border-[#C6A15B] cursor-pointer"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isWishlisted ? 'fill-[#9F3A2F] text-[#9F3A2F] dark:fill-[#E56B60] dark:text-[#E56B60]' : ''
                    }`}
                  />
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close product preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-white/95 dark:bg-[#182021] text-[#1F1E1C] dark:text-[#FAF8F4] border border-[rgba(31,30,28,0.12)] dark:border-white/15 hover:bg-[#FAF8F4] dark:hover:bg-[#233D3D] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-[#FAF8F4] dark:bg-[#161D1E] flex flex-col justify-between p-4 gap-3">
              <div className="relative aspect-[3/4] w-full overflow-hidden flex items-center justify-center bg-[#FAF8F4] dark:bg-[#161D1E]">
                {angles[activeAngleIdx]?.type === 'video' ? (
                  <video
                    src={angles[activeAngleIdx].src}
                    poster={angles[activeAngleIdx].poster}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover block bg-black"
                  />
                ) : (
                  <img
                    src={angles[activeAngleIdx]?.src || product.image}
                    alt={`${product.name} — ${angles[activeAngleIdx]?.label || 'View'}`}
                    referrerPolicy="no-referrer"
                    style={
                      angles[activeAngleIdx]?.zoom > 1
                        ? {
                            transformOrigin: angles[activeAngleIdx].origin,
                            transform: `scale(${angles[activeAngleIdx].zoom})`,
                          }
                        : undefined
                    }
                    className="h-full w-full object-cover object-top block transition-transform duration-300"
                  />
                )}
              </div>

              {angles.length > 1 && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {angles.map((angle, idx) => (
                    <button
                      key={`qv-angle-${idx}`}
                      type="button"
                      onClick={() => setActiveAngleIdx(idx)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] uppercase border transition-colors cursor-pointer ${
                        idx === activeAngleIdx
                          ? 'border-[#C6A15B] bg-[#233D3D] dark:bg-[#C6A15B] text-white dark:text-[#141311]'
                          : 'border-[rgba(31,30,28,0.14)] dark:border-white/15 text-[#5C5852] dark:text-[#B7B0A4] hover:border-[#C6A15B]'
                      }`}
                    >
                      {angle.type === 'video' && (
                        <Play className="h-2.5 w-2.5 fill-current" />
                      )}
                      <span>{angle.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs text-[#5C5852] dark:text-[#B7B0A4]">
                  <span>{product.category}</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#C6A15B]">
                    ·
                  </span>
                  <span>{product.tag}</span>
                </p>

                <h3
                  id="product-modal-title"
                  className="font-display text-2xl sm:text-3xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4] leading-tight"
                >
                  {product.name}
                </h3>

                <p className="text-xl font-medium tabular-nums text-[#1F1E1C] dark:text-[#E6CB93]">
                  {formatPrice(product.price)}
                </p>

                {/* Details | Fabric & Care Tab Switcher */}
                <div
                  role="tablist"
                  aria-label="Product information tabs"
                  className="flex border-b border-[rgba(31,30,28,0.1)] dark:border-white/12 gap-6 pt-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'details'}
                    onClick={() => setActiveTab('details')}
                    className={`pb-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors border-b-2 -mb-[1px] cursor-pointer ${
                      activeTab === 'details'
                        ? 'border-[#C6A15B] text-[#1F1E1C] dark:text-[#FAF8F4]'
                        : 'border-transparent text-[#5C5852] dark:text-[#B7B0A4] hover:text-[#1F1E1C] dark:hover:text-white'
                    }`}
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'care'}
                    onClick={() => setActiveTab('care')}
                    className={`pb-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors border-b-2 -mb-[1px] cursor-pointer ${
                      activeTab === 'care'
                        ? 'border-[#C6A15B] text-[#1F1E1C] dark:text-[#FAF8F4]'
                        : 'border-transparent text-[#5C5852] dark:text-[#B7B0A4] hover:text-[#1F1E1C] dark:hover:text-white'
                    }`}
                  >
                    Fabric &amp; Care
                  </button>
                </div>

                {activeTab === 'care' ? (
                  <div className="space-y-3 pt-1">
                    <div className="rounded-sm bg-[#FAF8F4] dark:bg-[#161D1E] border border-[rgba(31,30,28,0.08)] dark:border-white/10 p-4 space-y-2.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#967534] dark:text-[#E6CB93]">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Marjani Care Guide</span>
                      </div>
                      <ul className="space-y-2 text-xs leading-relaxed text-[#5C5852] dark:text-[#C8C1B4]">
                        {getCareInstructions(product.category).map((tip, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C6A15B] shrink-0"
                            />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-xs text-[#5C5852] dark:text-[#B7B0A4]">
                      Finish &amp; Material:{' '}
                      <span className="text-[#1F1E1C] dark:text-[#FAF8F4]">{product.material}</span>
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="text-sm leading-relaxed text-[#5C5852] dark:text-[#C8C1B4]">
                      {product.description}
                    </p>

                    <p className="text-xs text-[#5C5852] dark:text-[#B7B0A4]">
                      Finish &amp; Material:{' '}
                      <span className="text-[#1F1E1C] dark:text-[#FAF8F4]">{product.material}</span>
                    </p>

                {product.variants?.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="block text-xs font-medium text-[#1F1E1C] dark:text-[#FAF8F4]">
                        Select Option
                      </span>

                      {isApparel && (
                        <button
                          type="button"
                          onClick={() => setShowTailoring((prev) => !prev)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#967534] dark:text-[#E6CB93] hover:text-[#1F1E1C] dark:hover:text-white cursor-pointer"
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
                                ? 'border-[#233D3D] dark:border-[#C6A15B] bg-[#233D3D] dark:bg-[#C6A15B] text-white dark:text-[#141311]'
                                : 'border-[rgba(31,30,28,0.16)] dark:border-white/15 bg-white dark:bg-[#161D1E] text-[#1F1E1C] dark:text-[#FAF8F4] hover:border-[#C6A15B]'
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
                          className="block text-[11px] font-medium text-[#233D3D] dark:text-[#E6CB93]"
                        >
                          Custom Measurements (sent directly to WhatsApp order)
                        </label>
                        <input
                          id="custom-tailoring-input"
                          type="text"
                          value={customNotes}
                          onChange={(e) => setCustomNotes(e.target.value)}
                          placeholder='e.g. Chest 38", Waist 32", Length 50", Sleeve 22"'
                          className="w-full rounded-sm border border-[rgba(198,161,91,0.5)] bg-[#FAF8F4] dark:bg-[#161D1E] px-3 py-2 text-xs text-[#1F1E1C] dark:text-[#FAF8F4] placeholder:text-[#8E8980] focus:border-[#233D3D] dark:focus:border-[#E6CB93] focus:outline-none"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Complete the Look Pairing Recommendation */}
                {pairingItem && pairingItem.id !== product.id && (
                  <div className="pt-3 border-t border-[rgba(31,30,28,0.08)] dark:border-white/10 space-y-2">
                    <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#967534] dark:text-[#E6CB93]">
                      Complete the Look
                    </p>
                    <div className="flex items-center justify-between gap-3 rounded-sm bg-[#FAF8F4] dark:bg-[#161D1E] border border-[rgba(31,30,28,0.08)] dark:border-white/10 p-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={pairingItem.image}
                          alt={pairingItem.name}
                          referrerPolicy="no-referrer"
                          className="h-12 w-10 object-contain bg-white dark:bg-[#1B2425] rounded-sm border border-[rgba(31,30,28,0.08)] dark:border-white/10 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#1F1E1C] dark:text-[#FAF8F4] truncate">
                            {pairingItem.name}
                          </p>
                          <p className="text-[11px] tabular-nums text-[#5C5852] dark:text-[#B7B0A4]">
                            {formatPrice(pairingItem.price)}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleAddPairing}
                        className={`inline-flex items-center gap-1 rounded-sm px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          pairingAdded
                            ? 'bg-[#C6A15B] text-[#1F1E1C]'
                            : 'bg-white dark:bg-[#111718] border border-[rgba(31,30,28,0.16)] dark:border-white/15 text-[#1F1E1C] dark:text-[#FAF8F4] hover:border-[#C6A15B]'
                        }`}
                      >
                        {pairingAdded ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>Paired</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3 w-3 text-[#967534] dark:text-[#E6CB93]" />
                            <span>Pair</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
                  </>
                )}
              </div>

              <div className="space-y-2.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAdd}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#233D3D] dark:bg-[#C6A15B] px-6 py-3.5 text-sm font-semibold text-white dark:text-[#141311] transition-colors hover:bg-[#1B3030] dark:hover:bg-[#E4C78D] cursor-pointer"
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4 text-[#C6A15B] dark:text-[#141311]" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>
                      Add to Bag — {formatPrice(product.price)}
                    </span>
                  )}
                </motion.button>

                <Link
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium tracking-[0.14em] uppercase text-[#5C5852] dark:text-[#E6CB93] hover:text-[#1F1E1C] dark:hover:text-white transition-colors"
                >
                  <span>View Full Details &amp; Gallery</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B]" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
