import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Maximize2,
  MessageCircle,
  Play,
  Plus,
  Ruler,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import {
  ALL_CATALOG_ITEMS,
  BRAND,
  getCareInstructions,
} from '../data/products';
import { useCurrency } from '../context/CurrencyContext';
import BoutiqueProductCard from '../components/BoutiqueProductCard';
import PortraitVideoFrame from '../components/PortraitVideoFrame';

function AccordionRow({ title, icon: Icon, isOpen, onToggle, children }) {
  return (
    <div className="border-b border-[rgba(31,30,28,0.1)] dark:border-white/12">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between py-4 text-left cursor-pointer group"
      >
        <span className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#1F1E1C] dark:text-[#F5F1E8] group-hover:text-[#967534] dark:group-hover:text-[#E6CB93] transition-colors">
          {Icon && (
            <Icon className="h-3.5 w-3.5 text-[#C6A15B]" strokeWidth={1.75} />
          )}
          <span>{title}</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 text-[#5C5852] dark:text-[#B7B0A4] transition-transform duration-250 ${
            isOpen ? 'rotate-180 text-[#C6A15B]' : ''
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-5 text-sm leading-relaxed text-[#5C5852] dark:text-[#C8C1B4]">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductDetailPage({
  onAddToCart,
  onInspectProduct,
  onOpenSizeGuide,
  wishlistIds = [],
  onToggleWishlist,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();

  const product = useMemo(
    () => ALL_CATALOG_ITEMS.find((item) => item.id === id) || null,
    [id]
  );

  // Build full media gallery (real studio angles + optional studio reel video)
  const gallery = useMemo(() => {
    if (!product) return [];
    const baseImages =
      product.images?.length > 0
        ? product.images
        : [{ src: product.image, label: 'Front View' }];
    const items = baseImages.map((img) => ({
      type: 'image',
      src: img.src,
      label: img.label || 'View',
      zoom: img.zoom || 1,
      origin: img.origin || '50% 50%',
    }));
    if (product.videoSrc) {
      items.push({
        type: 'video',
        src: product.videoSrc,
        poster: product.image,
        label: 'Studio Reel',
      });
    }
    return items;
  }, [product]);

  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [activeSwatchIdx, setActiveSwatchIdx] = useState(0);
  const [customNotes, setCustomNotes] = useState('');
  const [showTailoring, setShowTailoring] = useState(false);
  const [added, setAdded] = useState(false);
  const [pairingAddedId, setPairingAddedId] = useState(null);
  const [openAccordion, setOpenAccordion] = useState('fit');
  const [isZooming, setIsZooming] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const stageRef = useRef(null);
  const videoSectionRef = useRef(null);

  // Reset local state & preload all gallery angles whenever navigating to a different product
  useEffect(() => {
    if (!product) return;
    setActiveMediaIdx(0);
    setSelectedVariant(product.variants?.[0] || 'Standard');
    setActiveSwatchIdx(0);
    setCustomNotes('');
    setShowTailoring(product.variants?.[0] === 'Custom Fit');
    setAdded(false);
    setOpenAccordion('fit');
    setIsZooming(false);
    setLightboxOpen(false);

    gallery.forEach((media) => {
      if (media.type === 'image' && media.src) {
        const img = new window.Image();
        img.decoding = 'sync';
        img.src = media.src;
      }
    });
  }, [product, gallery]);

  // Keyboard navigation inside lightbox or page
  useEffect(() => {
    if (!gallery.length) return;
    const handleKey = (e) => {
      if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveMediaIdx((prev) => (prev + 1) % gallery.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveMediaIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [gallery.length, lightboxOpen]);

  if (!product) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-6 py-24 text-center bg-white dark:bg-[#0C0F10]">
        <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C6A15B] mb-3">
          Marjani Boutique
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C] dark:text-[#F5F1E8] mb-4">
          Piece Not Found
        </h1>
        <p className="text-sm text-[#5C5852] dark:text-[#B7B0A4] max-w-md mb-8">
          This piece may have moved to a new seasonal edit. Explore our current
          velvet suits, Afghani dresses, and handmade jewelry below.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-[#233D3D] dark:bg-[#C6A15B] px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-white dark:text-[#141311] hover:opacity-90 transition-opacity"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Explore Collection</span>
        </Link>
      </div>
    );
  }

  const isApparel = ['Traditional Dresses', 'Velvet Suits', 'Co-ord Sets'].includes(
    product.category
  );
  const isWishlisted = wishlistIds.includes(product.id);
  const activeMedia = gallery[activeMediaIdx] || gallery[0];

  const handleVariantSelect = (variant) => {
    setSelectedVariant(variant);
    if (variant === 'Custom Fit') {
      setShowTailoring(true);
    }
  };

  const handleSwatchSelect = (idx, swatch) => {
    setActiveSwatchIdx(idx);
    // Sync variant automatically when swatch labels match a variant option
    if (product.variants?.includes(swatch.label)) {
      setSelectedVariant(swatch.label);
    }
  };

  const handleAdd = () => {
    onAddToCart(product, selectedVariant, customNotes.trim());
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const handleAddPairing = (item) => {
    onAddToCart(item, item.variants?.[0] || 'Standard');
    setPairingAddedId(item.id);
    window.setTimeout(() => setPairingAddedId(null), 1600);
  };

  const handleStageMove = (e) => {
    if (activeMedia?.type !== 'image' || e.pointerType !== 'mouse') return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomPos({ x, y });
  };

  const whatsappHref = (() => {
    const lines = [
      `Assalamu Alaikum Marjani! I would like to inquire about:`,
      `• ${product.name}`,
      `• Option: ${selectedVariant || 'Standard'}`,
      `• Price: ${formatPrice(product.price)}`,
    ];
    if (customNotes.trim()) {
      lines.push(`• Custom Measurements: ${customNotes.trim()}`);
    }
    return `${BRAND.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
  })();

  // Complete the look pairings (opposite category)
  const pairings = ALL_CATALOG_ITEMS.filter((p) => {
    if (p.id === product.id) return false;
    const pIsApparel = ['Traditional Dresses', 'Velvet Suits', 'Co-ord Sets'].includes(
      p.category
    );
    return isApparel ? !pIsApparel : pIsApparel;
  }).slice(0, 2);

  // Related pieces from same collection/occasion
  const relatedItems = ALL_CATALOG_ITEMS.filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aScore =
        (a.category === product.category ? 2 : 0) +
        (a.occasion === product.occasion ? 1 : 0);
      const bScore =
        (b.category === product.category ? 2 : 0) +
        (b.occasion === product.occasion ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, 4);

  return (
    <div className="bg-white dark:bg-[#0C0F10] transition-colors duration-300">
      {/* Breadcrumb & Back Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(31,30,28,0.08)] dark:border-white/10 pb-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#5C5852] dark:text-[#B7B0A4]"
          >
            <Link
              to="/"
              className="hover:text-[#1F1E1C] dark:hover:text-[#E6CB93] transition-colors"
            >
              Home
            </Link>
            <span aria-hidden="true" className="text-[#C6A15B]">
              ·
            </span>
            <Link
              to="/shop"
              className="hover:text-[#1F1E1C] dark:hover:text-[#E6CB93] transition-colors"
            >
              Shop
            </Link>
            <span aria-hidden="true" className="text-[#C6A15B]">
              ·
            </span>
            <Link
              to={`/shop?category=${encodeURIComponent(product.category)}`}
              className="hover:text-[#1F1E1C] dark:hover:text-[#E6CB93] transition-colors"
            >
              {product.category}
            </Link>
            <span aria-hidden="true" className="text-[#C6A15B]">
              ·
            </span>
            <span className="text-[#1F1E1C] dark:text-[#F5F1E8] font-medium truncate max-w-[200px] sm:max-w-none">
              {product.name}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] uppercase text-[#5C5852] dark:text-[#B7B0A4] hover:text-[#1F1E1C] dark:hover:text-[#E6CB93] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>
        </div>
      </div>

      {/* Main Two-Column Product Studio */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Multi-Angle Gallery Studio (7 cols) */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4 lg:sticky lg:top-24">
            {/* Thumbnail Rail */}
            {gallery.length > 1 && (
              <div
                className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0 sm:w-20 lg:w-24 shrink-0"
                role="tablist"
                aria-label="Product angles"
              >
                {gallery.map((media, idx) => {
                  const active = idx === activeMediaIdx;
                  return (
                    <button
                      key={`thumb-${media.label}-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveMediaIdx(idx)}
                      className={`relative aspect-[3/4] w-16 sm:w-full overflow-hidden border transition-all duration-200 shrink-0 cursor-pointer bg-[#FAF8F4] dark:bg-[#141A1B] ${
                        active
                          ? 'border-[#C6A15B] ring-1 ring-[#C6A15B]/50 opacity-100'
                          : 'border-[rgba(31,30,28,0.12)] dark:border-white/15 opacity-65 hover:opacity-100 hover:border-[#C6A15B]/60'
                      }`}
                    >
                      {media.type === 'video' ? (
                        <div className="relative h-full w-full">
                          <img
                            src={media.poster}
                            alt={`${product.name} — ${media.label}`}
                            className="h-full w-full object-cover object-top"
                          />
                          <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                            <Play className="h-4 w-4 text-white fill-white" />
                          </div>
                        </div>
                      ) : (
                        <img
                          src={media.src}
                          alt={`${product.name} — ${media.label}`}
                          referrerPolicy="no-referrer"
                          style={
                            media.zoom > 1
                              ? {
                                  transform: `scale(${media.zoom})`,
                                  transformOrigin: media.origin,
                                }
                              : undefined
                          }
                          className="h-full w-full object-cover object-top"
                        />
                      )}
                      <span className="absolute inset-x-0 bottom-0 bg-[#141311]/72 px-1 py-0.5 text-[9px] font-medium tracking-[0.06em] uppercase text-[#F5F1E8] truncate">
                        {media.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Main Showcase Stage */}
            <div className="flex-1 space-y-3">
              <div
                ref={stageRef}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse' && activeMedia?.type === 'image') {
                    setIsZooming(true);
                  }
                }}
                onPointerMove={handleStageMove}
                onPointerLeave={() => setIsZooming(false)}
                className={`relative aspect-[3/4] w-full overflow-hidden bg-[#FAF8F4] dark:bg-[#141A1B] border border-[rgba(31,30,28,0.08)] dark:border-white/12 ${
                  activeMedia?.type === 'image' ? 'cursor-zoom-in' : ''
                }`}
              >
                <AnimatePresence mode="wait">
                  {activeMedia?.type === 'video' ? (
                    <motion.div
                      key={`media-video-${activeMediaIdx}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="h-full w-full bg-black"
                    >
                      <video
                        src={activeMedia.src}
                        poster={activeMedia.poster}
                        controls
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  ) : (
                    <motion.button
                      key={`media-img-${activeMediaIdx}`}
                      type="button"
                      initial={{ opacity: 0, scale: 1.015 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => setLightboxOpen(true)}
                      className="block h-full w-full text-left"
                      aria-label={`Open fullscreen zoom for ${product.name} — ${activeMedia?.label}`}
                    >
                      <img
                        src={activeMedia?.src}
                        alt={`${product.name} — ${activeMedia?.label}`}
                        referrerPolicy="no-referrer"
                        style={
                          isZooming
                            ? {
                                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                                transform: `scale(${Math.max(1.85, (activeMedia?.zoom || 1) * 1.45)})`,
                              }
                            : activeMedia?.zoom > 1
                            ? {
                                transformOrigin: activeMedia.origin,
                                transform: `scale(${activeMedia.zoom})`,
                              }
                            : undefined
                        }
                        className="h-full w-full object-cover object-top transition-transform duration-150 ease-out"
                      />
                    </motion.button>
                  )}
                </AnimatePresence>

                {/* Prev / Next Angle Controls */}
                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveMediaIdx(
                          (prev) => (prev - 1 + gallery.length) % gallery.length
                        )
                      }
                      aria-label="Previous product angle"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center bg-white/90 dark:bg-[#131819]/88 text-[#1F1E1C] dark:text-[#F5F1E8] border border-[rgba(31,30,28,0.12)] dark:border-white/15 hover:border-[#C6A15B] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveMediaIdx((prev) => (prev + 1) % gallery.length)
                      }
                      aria-label="Next product angle"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center bg-white/90 dark:bg-[#131819]/88 text-[#1F1E1C] dark:text-[#F5F1E8] border border-[rgba(31,30,28,0.12)] dark:border-white/15 hover:border-[#C6A15B] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}

                {/* Fullscreen Zoom Icon Button */}
                {activeMedia?.type === 'image' && (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Expand image full screen"
                    className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center bg-white/90 dark:bg-[#131819]/88 text-[#1F1E1C] dark:text-[#F5F1E8] border border-[rgba(31,30,28,0.12)] dark:border-white/15 hover:border-[#C6A15B] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                )}

                {/* Subtle Bottom Angle Indicator */}
                <div className="pointer-events-none absolute left-3 bottom-3 z-10 bg-[#141311]/75 backdrop-blur-[4px] px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase text-[#F5F1E8]">
                  <span>{String(activeMediaIdx + 1).padStart(2, '0')}</span>
                  <span className="mx-1.5 text-[#C6A15B]">/</span>
                  <span>{String(gallery.length).padStart(2, '0')}</span>
                  <span className="mx-2 text-white/40">·</span>
                  <span>{activeMedia?.label}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] text-[#5C5852] dark:text-[#B7B0A4]">
                  Hover over the photograph to inspect details closely, or click to view full screen.
                </p>
                {product.videoSrc && (
                  <button
                    type="button"
                    onClick={() =>
                      videoSectionRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#967534] dark:text-[#E6CB93] hover:text-[#1F1E1C] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    <span>Watch Product Video</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Full Product Details & Ordering Studio (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3 border-b border-[rgba(31,30,28,0.1)] dark:border-white/12 pb-6">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#5C5852] dark:text-[#B7B0A4]">
                <span>{product.category}</span>
                {product.occasion && (
                  <>
                    <span aria-hidden="true" className="mx-2 text-[#C6A15B]">
                      ·
                    </span>
                    <span>{product.occasion}</span>
                  </>
                )}
                {product.tag && (
                  <>
                    <span aria-hidden="true" className="mx-2 text-[#C6A15B]">
                      ·
                    </span>
                    <span className="text-[#967534] dark:text-[#E6CB93]">
                      {product.tag}
                    </span>
                  </>
                )}
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.12] text-[#1F1E1C] dark:text-[#F5F1E8]">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3 pt-1">
                <p className="text-2xl font-medium tabular-nums text-[#1F1E1C] dark:text-[#E6CB93]">
                  {formatPrice(product.price)}
                </p>
                <span className="text-xs text-[#5C5852] dark:text-[#B7B0A4]">
                  Tax &amp; shipping calculated at WhatsApp confirmation
                </span>
              </div>
            </div>

            {/* Editorial Description */}
            <div className="space-y-4">
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#46423D] dark:text-[#CFC8BC]">
                {product.description}
              </p>

              {/* Key Craft Highlights */}
              {product.highlights?.length > 0 && (
                <ul className="space-y-2 pt-1">
                  {product.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#46423D] dark:text-[#CFC8BC]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C6A15B] shrink-0"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}

              <p className="text-xs text-[#5C5852] dark:text-[#B7B0A4] pt-1">
                <span className="font-semibold uppercase tracking-[0.12em] text-[#1F1E1C] dark:text-[#F5F1E8]">
                  Material:
                </span>{' '}
                {product.material}
              </p>
            </div>

            {/* Color Swatches */}
            {product.swatches?.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold tracking-[0.14em] uppercase text-[#1F1E1C] dark:text-[#F5F1E8]">
                    Colorway
                  </span>
                  <span className="text-[#5C5852] dark:text-[#B7B0A4]">
                    {product.swatches[activeSwatchIdx]?.label}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.swatches.map((swatch, idx) => {
                    const active = idx === activeSwatchIdx;
                    return (
                      <button
                        key={swatch.label}
                        type="button"
                        onClick={() => handleSwatchSelect(idx, swatch)}
                        aria-label={`Select color ${swatch.label}`}
                        aria-pressed={active}
                        title={swatch.label}
                        className={`h-7 w-7 rounded-full transition-transform cursor-pointer ${
                          active
                            ? 'ring-2 ring-[#C6A15B] ring-offset-2 dark:ring-offset-[#0C0F10] scale-105'
                            : 'border border-[rgba(31,30,28,0.22)] dark:border-white/25 hover:scale-105'
                        }`}
                        style={{ backgroundColor: swatch.color }}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size / Option Selector */}
            {product.variants?.length > 0 && (
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1F1E1C] dark:text-[#F5F1E8]">
                    Select Option
                  </span>
                  {isApparel && (
                    <div className="flex items-center gap-4">
                      {onOpenSizeGuide && (
                        <button
                          type="button"
                          onClick={onOpenSizeGuide}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5C5852] dark:text-[#B7B0A4] underline underline-offset-4 hover:text-[#967534] dark:hover:text-[#E6CB93] cursor-pointer"
                        >
                          <Ruler className="h-3 w-3" />
                          <span>Size Guide</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowTailoring((prev) => !prev)}
                        className="text-[11px] font-medium text-[#967534] dark:text-[#E6CB93] hover:underline cursor-pointer"
                      >
                        {showTailoring ? 'Hide Custom Fit' : '+ Custom Fit'}
                      </button>
                    </div>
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
                        className={`px-4 py-2.5 text-xs font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#233D3D] dark:border-[#C6A15B] bg-[#233D3D] dark:bg-[#C6A15B] text-white dark:text-[#141311]'
                            : 'border-[rgba(31,30,28,0.16)] dark:border-white/15 bg-white dark:bg-[#141A1B] text-[#1F1E1C] dark:text-[#F5F1E8] hover:border-[#C6A15B]'
                        }`}
                      >
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Custom Tailoring Notes */}
            <AnimatePresence>
              {isApparel && showTailoring && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-[#FAF8F4] dark:bg-[#141A1B] border border-[rgba(198,161,91,0.45)] p-4 space-y-2">
                    <label
                      htmlFor="pdp-custom-tailoring"
                      className="block text-xs font-medium text-[#233D3D] dark:text-[#E6CB93]"
                    >
                      Custom Measurements (attached to your bag &amp; WhatsApp order)
                    </label>
                    <input
                      id="pdp-custom-tailoring"
                      type="text"
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      placeholder='e.g. Chest 38", Waist 32", Length 50", Sleeve 22"'
                      className="w-full border border-[rgba(31,30,28,0.15)] dark:border-white/15 bg-white dark:bg-[#0E1314] px-3 py-2.5 text-xs text-[#1F1E1C] dark:text-[#F5F1E8] placeholder:text-[#8E8980] focus:border-[#C6A15B] focus:outline-none"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Primary Actions: Add to Bag + Wishlist + WhatsApp Inquiry */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-2.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  onClick={handleAdd}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#233D3D] dark:bg-[#C6A15B] px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-white dark:text-[#141311] transition-colors hover:bg-[#1B3030] dark:hover:bg-[#E4C78D] cursor-pointer"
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

                {onToggleWishlist && (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => onToggleWishlist(product)}
                    aria-label={
                      isWishlisted
                        ? `Remove ${product.name} from favorites`
                        : `Save ${product.name} to favorites`
                    }
                    aria-pressed={isWishlisted}
                    className={`inline-flex h-[50px] w-[50px] items-center justify-center border transition-colors cursor-pointer ${
                      isWishlisted
                        ? 'border-[#9F3A2F] dark:border-[#E56B60] text-[#9F3A2F] dark:text-[#E56B60] bg-[#FAF8F4] dark:bg-[#1A1516]'
                        : 'border-[rgba(31,30,28,0.18)] dark:border-white/15 text-[#1F1E1C] dark:text-[#F5F1E8] hover:border-[#C6A15B]'
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`}
                    />
                  </motion.button>
                )}
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 border border-[rgba(31,30,28,0.2)] dark:border-white/20 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#1F1E1C] dark:text-[#F5F1E8] hover:border-[#C6A15B] hover:text-[#967534] dark:hover:text-[#E6CB93] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#C6A15B]" />
                <span>Ask or Order on WhatsApp</span>
              </a>
            </div>

            {/* Structured Product Details Accordions */}
            <div className="border-t border-[rgba(31,30,28,0.1)] dark:border-white/12 pt-2">
              <AccordionRow
                title="Fit & Sizing Notes"
                icon={Ruler}
                isOpen={openAccordion === 'fit'}
                onToggle={() =>
                  setOpenAccordion((prev) => (prev === 'fit' ? '' : 'fit'))
                }
              >
                <div className="space-y-2">
                  <p>
                    {product.fitNote ||
                      'True to size boutique cut designed for graceful comfort.'}
                  </p>
                  {product.origin && (
                    <p className="text-xs text-[#5C5852] dark:text-[#B7B0A4]">
                      {product.origin}
                    </p>
                  )}
                  {isApparel && onOpenSizeGuide && (
                    <button
                      type="button"
                      onClick={onOpenSizeGuide}
                      className="text-xs font-medium text-[#967534] dark:text-[#E6CB93] underline underline-offset-4 cursor-pointer"
                    >
                      Open Marjani Measurement Chart →
                    </button>
                  )}
                </div>
              </AccordionRow>

              <AccordionRow
                title="Fabric & Care Guide"
                icon={Sparkles}
                isOpen={openAccordion === 'care'}
                onToggle={() =>
                  setOpenAccordion((prev) => (prev === 'care' ? '' : 'care'))
                }
              >
                <ul className="space-y-2">
                  {getCareInstructions(product.category).map((tip, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C6A15B] shrink-0"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </AccordionRow>

              <AccordionRow
                title="Shipping, Pickup & Gift Wrapping"
                icon={Truck}
                isOpen={openAccordion === 'shipping'}
                onToggle={() =>
                  setOpenAccordion((prev) =>
                    prev === 'shipping' ? '' : 'shipping'
                  )
                }
              >
                <div className="space-y-2">
                  <p>
                    {product.deliveryInfo ||
                      'Dispatched from Surrey, BC across Canada & the United States.'}
                  </p>
                  <p className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#B7B0A4]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#C6A15B] shrink-0" />
                    <span>
                      Personal shade checks &amp; complimentary gift note options
                      available in your bag.
                    </span>
                  </p>
                </div>
              </AccordionRow>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Product Video Showcase (shown only when product has a video) */}
      {product.videoSrc && (
        <section
          ref={videoSectionRef}
          id="product-video-showcase"
          className="border-t border-[rgba(31,30,28,0.08)] dark:border-white/10 bg-[#FAF8F4] dark:bg-[#101516] py-14 sm:py-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 flex justify-center lg:justify-start">
                <PortraitVideoFrame
                  videoSrc={product.videoSrc}
                  posterSrc={product.image}
                  title={`${product.name} Video Showcase`}
                  autoPlayMuted={true}
                  showNativeControls={true}
                  maxWidthClass="max-w-[320px] sm:max-w-[360px]"
                />
              </div>

              <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
                <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C6A15B]">
                  In Motion · {product.category}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C] dark:text-[#F5F1E8]">
                  See {product.name} Up Close
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#5C5852] dark:text-[#C8C1B4] max-w-xl mx-auto lg:mx-0">
                  {product.description}
                </p>
                <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-[#5C5852] dark:text-[#B7B0A4]">
                  <span>{product.material}</span>
                  {product.fitNote && (
                    <>
                      <span aria-hidden="true" className="text-[#C6A15B]">
                        ·
                      </span>
                      <span>{product.fitNote}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Complete the Look Pairing Band */}
      {pairings.length > 0 && (
        <section className="border-t border-[rgba(31,30,28,0.08)] dark:border-white/10 bg-[#FAF8F4] dark:bg-[#101516] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
              <div>
                <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C6A15B] mb-1.5">
                  Styled Together
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1F1E1C] dark:text-[#F5F1E8]">
                  Complete the Look
                </h2>
              </div>
              <p className="text-xs text-[#5C5852] dark:text-[#B7B0A4]">
                Handpicked complements from our Surrey studio
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {pairings.map((item) => {
                const isPaired = pairingAddedId === item.id;
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 bg-white dark:bg-[#141A1B] border border-[rgba(31,30,28,0.08)] dark:border-white/12 p-3 sm:p-4"
                  >
                    <Link
                      to={`/product/${item.id}`}
                      className="h-24 w-20 sm:h-28 sm:w-22 shrink-0 overflow-hidden bg-[#FAF8F4] dark:bg-[#1A2122]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top hover:scale-105 transition-transform duration-300"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#967534] dark:text-[#E6CB93]">
                        {item.category}
                      </p>
                      <Link to={`/product/${item.id}`}>
                        <h3 className="font-display text-lg sm:text-xl font-medium text-[#1F1E1C] dark:text-[#F5F1E8] hover:text-[#967534] dark:hover:text-[#E6CB93] transition-colors truncate">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="text-xs tabular-nums text-[#5C5852] dark:text-[#B7B0A4]">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddPairing(item)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors shrink-0 cursor-pointer ${
                        isPaired
                          ? 'bg-[#C6A15B] text-[#141311]'
                          : 'bg-[#233D3D] dark:bg-transparent dark:border dark:border-[#C6A15B] text-white dark:text-[#E6CB93] hover:bg-[#1B3030] dark:hover:bg-[#C6A15B] dark:hover:text-[#141311]'
                      }`}
                    >
                      {isPaired ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Paired</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add Pair</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Related Products Grid with Multi-Angle Hover */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C6A15B] mb-1.5">
              Curated For You
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1F1E1C] dark:text-[#F5F1E8]">
              You May Also Love
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs font-medium tracking-[0.14em] uppercase text-[#1F1E1C] dark:text-[#E6CB93] underline underline-offset-4 hover:text-[#967534] dark:hover:text-white transition-colors"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {relatedItems.map((item, idx) => (
            <BoutiqueProductCard
              key={item.id}
              item={item}
              index={idx}
              isWishlisted={wishlistIds.includes(item.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onInspectProduct={onInspectProduct}
            />
          ))}
        </div>
      </section>

      {/* Fullscreen High-Resolution Angle Lightbox */}
      <AnimatePresence>
        {lightboxOpen && activeMedia?.type === 'image' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/92 flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} full screen image view`}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full screen viewer"
              className="absolute right-4 top-4 sm:right-6 sm:top-6 inline-flex h-10 w-10 items-center justify-center bg-white/10 text-white hover:bg-[#C6A15B] hover:text-[#141311] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMediaIdx(
                      (prev) => (prev - 1 + gallery.length) % gallery.length
                    );
                  }}
                  aria-label="Previous angle"
                  className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-white/10 text-white hover:bg-[#C6A15B] hover:text-[#141311] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMediaIdx((prev) => (prev + 1) % gallery.length);
                  }}
                  aria-label="Next angle"
                  className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-white/10 text-white hover:bg-[#C6A15B] hover:text-[#141311] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div
              className="max-h-[86vh] max-w-[90vw] flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeMedia.src}
                alt={`${product.name} — ${activeMedia.label}`}
                className="max-h-[80vh] max-w-full object-contain"
              />
              <p className="text-xs tracking-[0.18em] uppercase text-[#E6CB93]">
                {product.name} · {activeMedia.label} ({activeMediaIdx + 1}/
                {gallery.length})
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
