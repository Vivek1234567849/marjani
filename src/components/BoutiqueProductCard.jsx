import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Check, Eye, Heart, Plus } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

/**
 * BoutiqueProductCard
 * Smooth zero-buffer multi-angle fashion card:
 * - Preloads alternate outfit angles via IntersectionObserver before hover
 * - Never hides the active photo until the next angle finishes loading
 * - Clean mouse scrub across Front / Back-Side / Detail angles (left / center / right)
 * - Safe GPU-accelerated subtle 3D tilt without preserve-3d image flicker
 */
export default function BoutiqueProductCard({
  item,
  index = 0,
  isWishlisted = false,
  onToggleWishlist,
  onAddToCart,
  onInspectProduct,
}) {
  const { formatPrice } = useCurrency();
  const [activeSwatchIdx, setActiveSwatchIdx] = useState(0);
  const [isAdded, setIsAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [angleIdx, setAngleIdx] = useState(0);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [loadedSrcs, setLoadedSrcs] = useState({});
  const cardRef = useRef(null);
  const frameRef = useRef(null);

  const angles = useMemo(
    () =>
      item.images?.length > 0
        ? item.images
        : [{ src: item.image, label: 'Front' }],
    [item.images, item.image]
  );

  // Subtle GPU-friendly 3D lift & specular sheen
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 200, damping: 26, mass: 0.35 });
  const sy = useSpring(py, { stiffness: 200, damping: 26, mass: 0.35 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-3.8, 3.8]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [3.8, -3.8]);

  const selectedVariant =
    item.swatches?.[activeSwatchIdx]?.label || item.variants?.[0] || 'Standard';

  const productHref = `/product/${item.id}`;

  // Trigger background angle preload as soon as card approaches the viewport
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '360px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Preload & decode alternate angle URLs once near viewport so hover is instant
  useEffect(() => {
    if (!isNearViewport) return;
    let cancelled = false;

    const uniqueUrls = Array.from(new Set(angles.map((a) => a.src)));
    uniqueUrls.forEach((src) => {
      if (!src || loadedSrcs[src]) return;
      const img = new window.Image();
      img.decoding = 'sync';
      img.src = src;
      const markReady = () => {
        if (cancelled) return;
        setLoadedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
      };
      if (img.complete) {
        markReady();
      } else {
        img.onload = markReady;
      }
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isNearViewport, angles]);

  const computeAngleFromCursor = (clientX, rect) => {
    if (angles.length <= 1 || !rect.width) return 0;
    const relX = Math.max(0, Math.min(0.999, (clientX - rect.left) / rect.width));
    return Math.min(angles.length - 1, Math.floor(relX * angles.length));
  };

  const handleMouseEnter = (e) => {
    setIsHovered(true);
    setIsNearViewport(true);
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const targetIdx = computeAngleFromCursor(e.clientX, rect);
    // Keep angle 0 fallback smoothly until target finishes loading
    setAngleIdx(targetIdx);
  };

  const handleMouseMove = (e) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const relX = Math.max(0, Math.min(0.999, (e.clientX - rect.left) / rect.width));
    const relY = Math.max(0, Math.min(0.999, (e.clientY - rect.top) / rect.height));
    px.set(relX - 0.5);
    py.set(relY - 0.5);

    if (angles.length > 1) {
      const nextAngle = Math.min(angles.length - 1, Math.floor(relX * angles.length));
      if (nextAngle !== angleIdx) {
        setAngleIdx(nextAngle);
      }
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setAngleIdx(0);
    px.set(0);
    py.set(0);
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart(item, selectedVariant);
    setIsAdded(true);
    window.setTimeout(() => setIsAdded(false), 1300);
  };

  // Determine the best ready angle to display so we NEVER show a blank loading frame
  const targetAngle = angles[angleIdx] || angles[0];
  const isTargetReady =
    angleIdx === 0 || Boolean(loadedSrcs[targetAngle.src]);
  const displayIdx = isTargetReady ? angleIdx : 0;
  const activeAngle = angles[displayIdx] || angles[0];

  // If the product has duplicate-URL zoom views (e.g., jewelry close-ups), render one image smoothly zoomed
  const uniqueSrcs = Array.from(new Set(angles.map((a) => a.src)));
  const isSingleSrcZoomGallery = uniqueSrcs.length === 1 && angles.length > 1;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.36,
        delay: Math.min(index * 0.03, 0.14),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col [perspective:1100px]"
    >
      {/* Flat GPU-isolated 3D Tilt Wrapper */}
      <motion.div
        ref={frameRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        className="relative isolate aspect-[3/4] w-full overflow-hidden bg-[#FAF8F4] dark:bg-[#141A1B] border border-[rgba(31,30,28,0.08)] dark:border-[rgba(245,241,232,0.12)] transition-[border-color,box-shadow] duration-300 group-hover:border-[#C6A15B]/80 group-hover:shadow-[0_24px_44px_-20px_rgba(31,30,28,0.26)] dark:group-hover:shadow-[0_26px_48px_-20px_rgba(0,0,0,0.72)]"
      >
        <Link
          to={productHref}
          className="block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
          aria-label={`View full details for ${item.name}`}
        >
          {isSingleSrcZoomGallery ? (
            /* Single-source jewelry pieces: smooth optical zoom & pan to detail crop */
            <img
              src={angles[0].src}
              alt={`${item.name} — ${activeAngle.label}`}
              loading="eager"
              decoding="sync"
              referrerPolicy="no-referrer"
              style={{
                transformOrigin: activeAngle.origin || '50% 50%',
                transform: `scale(${
                  activeAngle.zoom && activeAngle.zoom > 1
                    ? activeAngle.zoom
                    : isHovered
                    ? 1.05
                    : 1
                })`,
              }}
              className="absolute inset-0 h-full w-full object-cover object-center bg-[#FAF8F4] dark:bg-[#141A1B] transition-transform duration-350 ease-out"
            />
          ) : (
            /* Multi-photo outfit pieces: stacked preloaded layers crossfading with ZERO flicker */
            angles.map((angle, idx) => {
              const shouldMount = idx === 0 || isNearViewport || isHovered;
              if (!shouldMount) return null;
              const isVisible = idx === displayIdx;
              return (
                <img
                  key={`${item.id}-view-${idx}`}
                  src={angle.src}
                  alt={`${item.name} — ${angle.label}`}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  onLoad={() =>
                    setLoadedSrcs((prev) =>
                      prev[angle.src] ? prev : { ...prev, [angle.src]: true }
                    )
                  }
                  className={`absolute inset-0 h-full w-full object-cover object-top bg-[#FAF8F4] dark:bg-[#141A1B] will-change-[opacity] transition-opacity duration-250 ease-out ${
                    isVisible ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
                  }`}
                />
              );
            })
          )}
        </Link>

        {/* Top Hairline Angle Progress Indicator Bars (visible on hover) */}
        {angles.length > 1 && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-3 top-2.5 z-[5] flex gap-1.5 transition-opacity duration-200 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {angles.map((angle, idx) => (
              <span
                key={`bar-${angle.label}-${idx}`}
                className={`h-[2.5px] flex-1 rounded-full transition-colors duration-150 ${
                  idx === displayIdx
                    ? 'bg-[#C6A15B] shadow-[0_0_6px_rgba(198,161,91,0.75)]'
                    : 'bg-white/60 dark:bg-white/35'
                }`}
              />
            ))}
          </div>
        )}

        {/* Active Angle Label Micro-Readout (solid high-contrast pill, zero blur lag) */}
        {angles.length > 1 && isHovered && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 bottom-12 z-[5] bg-[#141311]/86 px-2 py-0.5 text-[10px] font-medium tracking-[0.14em] uppercase text-[#F5F1E8]"
          >
            {activeAngle.label} · {displayIdx + 1}/{angles.length}
          </span>
        )}

        {/* Subtle Dark Contrast Wash on Bottom Edge when Hovered */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-20 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250"
        />

        {/* Crisp Rectangular Tag */}
        {item.tag && (
          <span className="pointer-events-none absolute left-2.5 bottom-2.5 z-[4] bg-[#1F1E1C] dark:bg-[#C6A15B] px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] uppercase text-white dark:text-[#141311] group-hover:opacity-0 transition-opacity duration-200">
            {item.tag}
          </span>
        )}

        {/* Multi-angle indicator badge when idle */}
        {angles.length > 1 && !isHovered && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2.5 z-[4] bg-white/92 dark:bg-[#131819]/88 px-1.5 py-0.5 text-[9px] font-medium tracking-[0.12em] uppercase text-[#1F1E1C] dark:text-[#E6CB93] border border-[rgba(31,30,28,0.1)] dark:border-white/15"
          >
            {angles.length} Views
          </span>
        )}

        {/* Wishlist Heart Button */}
        {onToggleWishlist && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleWishlist(item);
            }}
            aria-label={
              isWishlisted
                ? `Remove ${item.name} from favorites`
                : `Save ${item.name} to favorites`
            }
            aria-pressed={isWishlisted}
            className={`absolute left-2.5 top-5 z-[6] inline-flex h-8 w-8 items-center justify-center bg-white/95 dark:bg-[#131819]/92 border border-[rgba(31,30,28,0.12)] dark:border-white/15 transition-all duration-200 hover:border-[#C6A15B] cursor-pointer ${
              isWishlisted
                ? 'opacity-100 text-[#9F3A2F] dark:text-[#E56B60]'
                : 'opacity-90 sm:opacity-0 sm:group-hover:opacity-100 text-[#1F1E1C] dark:text-[#F5F1E8]'
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-current' : ''}`}
              strokeWidth={1.75}
            />
          </motion.button>
        )}

        {/* Quick View Icon */}
        {onInspectProduct && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onInspectProduct(item);
            }}
            aria-label={`Quick view ${item.name}`}
            title="Quick View"
            className="absolute right-2.5 top-5 z-[6] inline-flex h-8 w-8 items-center justify-center bg-white/95 dark:bg-[#131819]/92 text-[#1F1E1C] dark:text-[#F5F1E8] border border-[rgba(31,30,28,0.12)] dark:border-white/15 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 hover:border-[#C6A15B] cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
          </motion.button>
        )}

        {/* Hover Quick Add Strip */}
        <button
          type="button"
          onClick={handleQuickAdd}
          className={`absolute inset-x-0 bottom-0 z-[6] flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer sm:translate-y-full sm:group-hover:translate-y-0 ${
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
      </motion.div>

      {/* Centered Editorial Caption, Price & Interactive Swatches */}
      <div className="pt-3.5 pb-1 text-center space-y-1.5 px-1">
        <Link
          to={productHref}
          className="block w-full text-center cursor-pointer"
        >
          <h3 className="font-display text-lg sm:text-xl font-medium text-[#1F1E1C] dark:text-[#F5F1E8] leading-snug group-hover:text-[#967534] dark:group-hover:text-[#E6CB93] transition-colors truncate">
            {item.name}
          </h3>
        </Link>

        <p className="text-xs sm:text-sm font-medium tabular-nums text-[#5C5852] dark:text-[#B7B0A4]">
          {formatPrice(item.price)}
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
                      ? 'ring-1 ring-[#1F1E1C] dark:ring-[#E6CB93] ring-offset-2 dark:ring-offset-[#0C0F10]'
                      : 'border border-[rgba(31,30,28,0.22)] dark:border-white/25'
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
