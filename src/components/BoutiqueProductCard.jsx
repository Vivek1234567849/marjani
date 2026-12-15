import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Eye, Heart, Plus } from 'lucide-react';
import { BRAND } from '../data/products';

/**
 * BoutiqueProductCard
 * Animated editorial fashion card: clean 3:4 frame, staggered reveal,
 * multi-layer hover lift + smooth zoom + golden sheen + sliding Quick Add bar + Wishlist toggle.
 */
export default function BoutiqueProductCard({
  item,
  index = 0,
  isWishlisted = false,
  onToggleWishlist,
  onAddToCart,
  onInspectProduct,
}) {
  const [activeSwatchIdx, setActiveSwatchIdx] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  const selectedVariant =
    item.swatches?.[activeSwatchIdx]?.label || item.variants?.[0] || 'Standard';

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    onAddToCart(item, selectedVariant);
    setIsAdded(true);
    window.setTimeout(() => setIsAdded(false), 1300);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -5 }}
      className="group flex flex-col"
    >
      {/* Studio Image Frame with Golden Hover Border & Zoom */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#FAF8F4] border border-[rgba(31,30,28,0.08)] transition-all duration-300 group-hover:border-[#C6A15B]/70 group-hover:shadow-[0_20px_40px_-22px_rgba(31,30,28,0.24)]">
        <button
          type="button"
          onClick={() => onInspectProduct(item)}
          className="block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
          aria-label={`Inspect ${item.name}`}
        >
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain bg-[#FAF8F4] block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        </button>

        {/* Subtle Dark Contrast Wash on Bottom Edge when Hovered */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Crisp Rectangular Tag */}
        {item.tag && (
          <span className="pointer-events-none absolute left-2.5 bottom-2.5 bg-[#1F1E1C] px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] uppercase text-white group-hover:opacity-0 transition-opacity duration-200">
            {item.tag}
          </span>
        )}

        {/* Wishlist Heart Button */}
        {onToggleWishlist && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.88 }}
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(item);
            }}
            aria-label={
              isWishlisted
                ? `Remove ${item.name} from favorites`
                : `Save ${item.name} to favorites`
            }
            aria-pressed={isWishlisted}
            className={`absolute left-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center bg-white/95 border border-[rgba(31,30,28,0.12)] transition-all duration-200 hover:border-[#C6A15B] cursor-pointer ${
              isWishlisted
                ? 'opacity-100 text-[#9F3A2F]'
                : 'opacity-90 sm:opacity-0 sm:group-hover:opacity-100 text-[#1F1E1C]'
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-[#9F3A2F]' : ''}`}
              strokeWidth={1.75}
            />
          </motion.button>
        )}

        {/* Quick View Icon */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => onInspectProduct(item)}
          aria-label={`Quick view ${item.name}`}
          className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center bg-white/95 text-[#1F1E1C] border border-[rgba(31,30,28,0.12)] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 hover:border-[#C6A15B] cursor-pointer"
        >
          <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
        </motion.button>

        {/* Hover Quick Add Strip */}
        <button
          type="button"
          onClick={handleQuickAdd}
          className={`absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer sm:translate-y-full sm:group-hover:translate-y-0 ${
            isAdded
              ? 'bg-[#C6A15B] text-[#1F1E1C] translate-y-0'
              : 'bg-[#233D3D]/95 text-white hover:bg-[#1B3030]'
          }`}
        >
          {isAdded ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Added to Bag</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5 text-[#C6A15B]" />
              <span>Quick Add</span>
            </>
          )}
        </button>
      </div>

      {/* Centered Editorial Caption, Price & Interactive Swatches */}
      <div className="pt-3.5 pb-1 text-center space-y-1.5 px-1">
        <button
          type="button"
          onClick={() => onInspectProduct(item)}
          className="block w-full text-center cursor-pointer"
        >
          <h3 className="font-display text-lg sm:text-xl font-medium text-[#1F1E1C] leading-snug group-hover:text-[#967534] transition-colors truncate">
            {item.name}
          </h3>
        </button>

        <p className="text-xs sm:text-sm font-medium tabular-nums text-[#5C5852]">
          ${item.price.toFixed(2)} {BRAND.currency}
        </p>

        {item.swatches?.length > 0 && (
          <div
            className="flex items-center justify-center gap-1.5 pt-1"
            role="group"
            aria-label={`Color options for ${item.name}`}
          >
            {item.swatches.map((swatch, idx) => {
              const active = idx === activeSwatchIdx;
              return (
                <motion.button
                  key={swatch.label}
                  type="button"
                  whileHover={{ scale: 1.25 }}
                  whileTap={{ scale: 0.9 }}
                  title={swatch.label}
                  aria-label={`Select ${swatch.label}`}
                  aria-pressed={active}
                  onClick={() => setActiveSwatchIdx(idx)}
                  className={`h-3.5 w-3.5 rounded-full transition-shadow cursor-pointer ${
                    active
                      ? 'ring-1 ring-[#1F1E1C] ring-offset-2'
                      : 'border border-[rgba(31,30,28,0.22)]'
                  }`}
                  style={{ backgroundColor: swatch.color }}
                />
              );
            })}
          </div>
        )}
      </div>
    </motion.article>
  );
}
