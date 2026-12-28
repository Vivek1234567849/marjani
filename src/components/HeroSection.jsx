import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ALL_CATALOG_ITEMS,
  BRAND,
  HERO_TRIPTYCH_REELS,
  MEDIA_ASSETS,
} from '../data/products';
import { useCurrency } from '../context/CurrencyContext';
import { useTheme } from '../context/ThemeContext';

const COUTURE_SLIDES = [
  {
    id: 'fuchsia-velvet',
    indexLabel: '01',
    kicker: 'Velvet Edit',
    title: 'Fuchsia Velvet',
    italicLine: 'Elegance with timeless warmth.',
    description:
      'Luminous fuchsia floral folds paired with crimson-backed ivory lace, silver coins, and deep emerald velvet hem borders.',
    primaryProductId: 'fuchsia-velvet-afghani-gown',
    companionProductId: 'obsidian-stone-filigree-earrings',
    categoryLink: '/shop?category=Traditional+Dresses',
    ctaLabel: 'Explore Velvet Edit',
    darkBg:
      'radial-gradient(ellipse 75% 75% at 62% 48%, #6B162C 0%, #3A0A18 46%, #140509 100%)',
    lightBg:
      'radial-gradient(ellipse 75% 75% at 62% 48%, #F6E2E5 0%, #EDD2D7 48%, #FBF6F5 100%)',
    darkSilk: 'rgba(198, 122, 138, 0.22)',
    lightSilk: 'rgba(145, 42, 68, 0.14)',
    accentDark: '#E6CB93',
    accentLight: '#8B263F',
    glowDark: 'rgba(194, 56, 92, 0.38)',
    glowLight: 'rgba(182, 82, 108, 0.2)',
  },
  {
    id: 'emerald-royal',
    indexLabel: '02',
    kicker: 'Heritage Festive',
    title: 'Emerald Royal',
    italicLine: 'Naturally extraordinary.',
    description:
      'Vibrant emerald mirror-work silhouettes crowned with filigree cabochon jewelry and handcrafted details.',
    primaryProductId: 'emerald-floral-afghani-set',
    companionProductId: 'emerald-stone-filigree-earrings',
    categoryLink: '/shop?category=Traditional+Dresses',
    ctaLabel: 'Shop Heritage Dresses',
    darkBg:
      'radial-gradient(ellipse 75% 75% at 62% 48%, #145946 0%, #093227 46%, #051410 100%)',
    lightBg:
      'radial-gradient(ellipse 75% 75% at 62% 48%, #D9EEE5 0%, #C6E3D6 48%, #F4FAF7 100%)',
    darkSilk: 'rgba(130, 210, 180, 0.2)',
    lightSilk: 'rgba(20, 92, 70, 0.13)',
    accentDark: '#E6CB93',
    accentLight: '#125440',
    glowDark: 'rgba(34, 150, 114, 0.34)',
    glowLight: 'rgba(30, 130, 98, 0.18)',
  },
  {
    id: 'midnight-couture',
    indexLabel: '03',
    kicker: 'Signature Silhouette',
    title: 'Midnight Couture',
    italicLine: 'Shadow meets antique gold.',
    description:
      'Geometric black Afghani gowns finished with crimson velvet borders, coin tassels, and statement ghungroo rings.',
    primaryProductId: 'obsidian-peacock-afghani-gown',
    companionProductId: 'turquoise-ghungroo-statement-ring',
    categoryLink: '/shop?category=Traditional+Dresses',
    ctaLabel: 'Shop Midnight Edit',
    darkBg:
      'radial-gradient(ellipse 75% 75% at 62% 48%, #362E22 0%, #1B1712 46%, #0A0908 100%)',
    lightBg:
      'radial-gradient(ellipse 75% 75% at 62% 48%, #EDE5D7 0%, #E1D5C1 48%, #FAF7F2 100%)',
    darkSilk: 'rgba(213, 178, 110, 0.22)',
    lightSilk: 'rgba(150, 117, 52, 0.14)',
    accentDark: '#E6CB93',
    accentLight: '#7A5B22',
    glowDark: 'rgba(213, 178, 110, 0.28)',
    glowLight: 'rgba(182, 146, 78, 0.2)',
  },
  {
    id: 'saffron-radiance',
    indexLabel: '04',
    kicker: 'Festive Highlight',
    title: 'Saffron Radiance',
    italicLine: 'Luminous warmth in every fold.',
    description:
      'Radiant saffron-orange floral silhouettes accented with emerald mirror-work yokes and sunny filigree drop earrings.',
    primaryProductId: 'saffron-emerald-afghani-dress',
    companionProductId: 'yellow-stone-filigree-earrings',
    categoryLink: '/shop?category=Traditional+Dresses',
    ctaLabel: 'Explore Festive Edit',
    darkBg:
      'radial-gradient(ellipse 75% 75% at 62% 48%, #543B3C 0%, #2C1E20 48%, #120B0C 100%)',
    lightBg:
      'radial-gradient(ellipse 75% 75% at 62% 48%, #F8EAE6 0%, #F1DAD5 48%, #FCF8F6 100%)',
    darkSilk: 'rgba(232, 198, 186, 0.22)',
    lightSilk: 'rgba(155, 102, 92, 0.14)',
    accentDark: '#F0D5BC',
    accentLight: '#7D4942',
    glowDark: 'rgba(220, 172, 156, 0.28)',
    glowLight: 'rgba(196, 138, 128, 0.2)',
  },
];

function FullBleedReelColumn({ reel, onInspectProduct }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const matchedProduct = reel.productId
    ? ALL_CATALOG_ITEMS.find((p) => p.id === reel.productId)
    : null;

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const toggleMute = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden bg-[#141311]"
    >
      <video
        ref={videoRef}
        src={reel.videoSrc}
        poster={reel.posterSrc}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
        aria-label={reel.title}
        className="h-full w-full object-cover object-center block"
      />

      {matchedProduct && onInspectProduct && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onInspectProduct(matchedProduct);
          }}
          className="absolute left-3 top-3 md:top-auto md:bottom-3 z-20 inline-flex items-center gap-1.5 rounded-sm bg-black/60 hover:bg-[#C6A15B] text-white hover:text-[#1F1E1C] border border-white/25 px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer"
        >
          <span>Shop Look</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      )}

      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? `Unmute ${reel.title}` : `Mute ${reel.title}`}
        className="absolute right-3 bottom-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-black/55 text-white border border-white/25 hover:bg-black/75 transition-colors cursor-pointer"
      >
        {isMuted ? (
          <VolumeX className="h-3.5 w-3.5" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-[#E4C78D]" />
        )}
      </button>
    </div>
  );
}

export default function HeroSection({ onReplayIntro, onInspectProduct }) {
  const { isDark } = useTheme();
  const { formatPrice } = useCurrency();
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mobileReelIdx, setMobileReelIdx] = useState(0);
  const stageRef = useRef(null);

  // GPU Motion Values for ultra-smooth 60fps 3D pointer parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20, mass: 0.5 });

  // Layered 3D transform depths
  const modelRotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const modelRotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const modelMoveX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const modelMoveY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const companionRotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const companionRotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const companionMoveX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const companionMoveY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const silkMoveX = useTransform(smoothX, [-0.5, 0.5], [30, -30]);
  const silkMoveY = useTransform(smoothY, [-0.5, 0.5], [18, -18]);

  const activeSlide = COUTURE_SLIDES[slideIdx];

  const primaryProduct = useMemo(
    () => ALL_CATALOG_ITEMS.find((p) => p.id === activeSlide.primaryProductId),
    [activeSlide.primaryProductId]
  );
  const companionProduct = useMemo(
    () => ALL_CATALOG_ITEMS.find((p) => p.id === activeSlide.companionProductId),
    [activeSlide.companionProductId]
  );

  // Gentle auto-advance when user isn't hovering
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % COUTURE_SLIDES.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    setIsPaused(false);
  };

  const goPrev = () => {
    setSlideIdx((prev) => (prev - 1 + COUTURE_SLIDES.length) % COUTURE_SLIDES.length);
  };
  const goNext = () => {
    setSlideIdx((prev) => (prev + 1) % COUTURE_SLIDES.length);
  };

  const stageBg = isDark ? activeSlide.darkBg : activeSlide.lightBg;
  const silkColor = isDark ? activeSlide.darkSilk : activeSlide.lightSilk;
  const accentColor = isDark ? activeSlide.accentDark : activeSlide.accentLight;
  const glowColor = isDark ? activeSlide.glowDark : activeSlide.glowLight;

  return (
    <section className="w-full overflow-hidden">
      {/* STAGE 1: Interactive 3D Couture Showcase Carousel */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => setIsPaused(true)}
        onPointerLeave={handlePointerLeave}
        style={{ background: stageBg }}
        className="relative w-full min-h-[600px] lg:min-h-[660px] flex flex-col justify-between overflow-hidden border-b border-[rgba(198,161,91,0.3)] transition-[background] duration-700"
      >
        {/* Sculpted Satin 3D Backdrop Ribbons (pure CSS radial/linear gradients) */}
        <motion.div
          aria-hidden="true"
          style={{ x: silkMoveX, y: silkMoveY }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="marjani-silk-drift absolute -left-[12%] top-[10%] h-[78%] w-[62%] rounded-[48%_52%_60%_40%]"
            style={{
              background: `linear-gradient(135deg, ${silkColor} 0%, transparent 72%)`,
            }}
          />
          <div
            className="absolute right-[-8%] -bottom-[18%] h-[82%] w-[58%] rounded-[55%_45%_42%_58%]"
            style={{
              background: `radial-gradient(circle at 42% 38%, ${glowColor} 0%, transparent 68%)`,
            }}
          />
          <div
            className="absolute left-[22%] top-[-16%] h-[60%] w-[50%] rounded-full"
            style={{
              background: `radial-gradient(circle, ${silkColor} 0%, transparent 70%)`,
            }}
          />
        </motion.div>

        {/* Silky Diagonal Curtain Wipe on Slide Switch */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`curtain-${activeSlide.id}`}
            aria-hidden="true"
            initial={{ x: '-110%', opacity: 0.55 }}
            animate={{ x: '115%', opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-y-0 w-[60%] z-20 skew-x-[-14deg]"
            style={{
              background: isDark
                ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)',
            }}
          />
        </AnimatePresence>

        {/* Main 3D Stage Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1260px] flex-1 px-5 sm:px-8 lg:px-10 pt-10 pb-8 lg:py-14 flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full marjani-stage-3d"
            >
              {/* Left Column: Editorial Couture Headline & Primary CTA */}
              <div className="lg:col-span-5 space-y-4 sm:space-y-5 text-center lg:text-left order-2 lg:order-1">
                <p
                  className="text-xs font-medium tracking-[0.2em] flex items-center justify-center lg:justify-start gap-2"
                  style={{ color: accentColor }}
                >
                  <span className="tabular-nums font-semibold">
                    {activeSlide.indexLabel}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{activeSlide.kicker}</span>
                </p>

                <h1
                  className={`font-display text-4xl sm:text-6xl xl:text-[4.4rem] font-medium leading-[1.03] tracking-[0.01em] text-balance ${
                    isDark ? 'text-[#FAF8F4]' : 'text-[#1F1E1C]'
                  }`}
                >
                  {activeSlide.title}
                </h1>

                <p
                  className="font-display italic text-xl sm:text-2xl leading-snug"
                  style={{ color: accentColor }}
                >
                  {activeSlide.italicLine}
                </p>

                <p
                  className={`text-sm sm:text-base leading-relaxed max-w-md mx-auto lg:mx-0 ${
                    isDark ? 'text-[#F5F1E8]/80' : 'text-[#4B463F]'
                  }`}
                >
                  {activeSlide.description}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to={activeSlide.categoryLink}
                      className={`inline-flex items-center gap-2 rounded-sm px-7 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase shadow-lg transition-colors whitespace-nowrap shrink-0 ${
                        isDark
                          ? 'bg-[#FAF8F4] text-[#141311] hover:bg-[#D5B26E]'
                          : 'bg-[#1F1E1C] text-[#FAF8F4] hover:bg-[#233D3D]'
                      }`}
                    >
                      <span>{activeSlide.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </motion.div>

                  {onReplayIntro && (
                    <button
                      type="button"
                      onClick={onReplayIntro}
                      className={`inline-flex items-center gap-1.5 rounded-sm px-4 py-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                        isDark
                          ? 'border-white/25 text-[#FAF8F4]/90 hover:border-[#D5B26E] hover:text-white'
                          : 'border-[#1F1E1C]/20 text-[#1F1E1C]/85 hover:border-[#967534] hover:text-[#1F1E1C]'
                      }`}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Replay Intro</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Center & Right Columns: Interactive 3D Floating Look + Companion Piece */}
              <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end min-h-[380px] sm:min-h-[450px] order-1 lg:order-2 marjani-preserve-3d">
                {/* Main Elevated 3D Couture Look Card */}
                {primaryProduct && (
                  <motion.button
                    type="button"
                    onClick={() => onInspectProduct && onInspectProduct(primaryProduct)}
                    style={{
                      rotateX: modelRotateX,
                      rotateY: modelRotateY,
                      x: modelMoveX,
                      y: modelMoveY,
                      transformStyle: 'preserve-3d',
                    }}
                    whileHover={{ scale: 1.02 }}
                    aria-label={`Inspect ${primaryProduct.name}`}
                    className={`group relative z-10 w-[270px] sm:w-[340px] lg:w-[365px] lg:mr-28 aspect-[3/4] rounded-sm overflow-hidden border transition-shadow duration-300 cursor-pointer text-left ${
                      isDark
                        ? 'bg-[#121617] border-[rgba(230,203,147,0.45)] shadow-[0_38px_72px_-22px_rgba(0,0,0,0.75)]'
                        : 'bg-white border-[rgba(198,161,91,0.45)] shadow-[0_34px_65px_-24px_rgba(31,30,28,0.28)]'
                    }`}
                  >
                    <img
                      src={primaryProduct.image}
                      alt={primaryProduct.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[#E6CB93] truncate">
                          {primaryProduct.category}
                        </p>
                        <p className="font-display text-xl sm:text-2xl font-medium text-white truncate">
                          {primaryProduct.name}
                        </p>
                      </div>
                      <span className="text-xs font-semibold tabular-nums text-white shrink-0">
                        {formatPrice(primaryProduct.price, false)}
                      </span>
                    </div>
                  </motion.button>
                )}

                {/* Floating 3D Companion Accessory Showcase Card (Desktop & Tablet) */}
                {companionProduct && (
                  <motion.div
                    style={{
                      rotateX: companionRotateX,
                      rotateY: companionRotateY,
                      x: companionMoveX,
                      y: companionMoveY,
                      transformStyle: 'preserve-3d',
                    }}
                    className="hidden sm:block absolute right-0 bottom-6 lg:bottom-10 z-20"
                  >
                    <motion.button
                      type="button"
                      onClick={() =>
                        onInspectProduct && onInspectProduct(companionProduct)
                      }
                      whileHover={{ scale: 1.05 }}
                      aria-label={`Inspect ${companionProduct.name}`}
                      className={`marjani-float-slow w-[185px] lg:w-[215px] rounded-sm overflow-hidden border text-left transition-colors cursor-pointer ${
                        isDark
                          ? 'bg-[#121617]/95 border-[rgba(230,203,147,0.5)] shadow-[0_28px_56px_-18px_rgba(0,0,0,0.82)] hover:border-[#E6CB93]'
                          : 'bg-white/95 border-[rgba(198,161,91,0.5)] shadow-[0_24px_48px_-18px_rgba(31,30,28,0.28)] hover:border-[#967534]'
                      }`}
                    >
                      <div
                        className={`aspect-[4/3] w-full overflow-hidden ${
                          isDark ? 'bg-[#1B2223]' : 'bg-[#FAF8F4]'
                        }`}
                      >
                        <img
                          src={companionProduct.image}
                          alt={companionProduct.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain p-2 transition-transform duration-500 hover:scale-[1.06]"
                        />
                      </div>
                      <div className="p-3 space-y-0.5">
                        <p
                          className="text-[10px] font-medium tracking-[0.1em] uppercase truncate"
                          style={{ color: accentColor }}
                        >
                          Paired Piece
                        </p>
                        <p
                          className={`font-display text-base font-medium leading-tight truncate ${
                            isDark ? 'text-[#FAF8F4]' : 'text-[#1F1E1C]'
                          }`}
                        >
                          {companionProduct.name}
                        </p>
                        <p
                          className={`text-xs font-medium tabular-nums ${
                            isDark ? 'text-[#C8C1B4]' : 'text-[#5C5852]'
                          }`}
                        >
                          {formatPrice(companionProduct.price)}
                        </p>
                      </div>
                    </motion.button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom 3D Stage Controls: Chapter Counter, Slide Bars & Prev/Next */}
        <div
          className={`relative z-20 mx-auto w-full max-w-[1260px] px-5 sm:px-8 lg:px-10 pb-6 pt-3 flex items-center justify-between gap-4 border-t ${
            isDark ? 'border-white/10' : 'border-[#1F1E1C]/10'
          }`}
        >
          <div className="flex items-center gap-4">
            <p
              className={`font-display text-xl sm:text-2xl tabular-nums leading-none ${
                isDark ? 'text-[#FAF8F4]' : 'text-[#1F1E1C]'
              }`}
            >
              <span>{activeSlide.indexLabel}</span>
              <span
                className={`text-sm mx-1.5 ${
                  isDark ? 'text-white/40' : 'text-[#1F1E1C]/40'
                }`}
              >
                /
              </span>
              <span
                className={`text-sm ${
                  isDark ? 'text-white/55' : 'text-[#1F1E1C]/55'
                }`}
              >
                0{COUTURE_SLIDES.length}
              </span>
            </p>

            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Choose couture slide"
            >
              {COUTURE_SLIDES.map((s, idx) => {
                const active = idx === slideIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`View ${s.title}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      active
                        ? 'w-8'
                        : isDark
                          ? 'w-3 bg-white/25 hover:bg-white/50'
                          : 'w-3 bg-[#1F1E1C]/20 hover:bg-[#1F1E1C]/45'
                    }`}
                    style={active ? { backgroundColor: accentColor } : undefined}
                  />
                );
              })}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs">
            <span
              className={isDark ? 'text-[#F5F1E8]/60' : 'text-[#5C5852]'}
            >
              {BRAND.location}
            </span>
            <span style={{ color: accentColor }} aria-hidden="true">
              ·
            </span>
            <span
              className={isDark ? 'text-[#F5F1E8]/60' : 'text-[#5C5852]'}
            >
              Move cursor for 3D depth
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous couture slide"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-sm border transition-colors cursor-pointer ${
                isDark
                  ? 'border-white/20 text-[#FAF8F4] hover:border-[#D5B26E] hover:bg-white/10'
                  : 'border-[#1F1E1C]/18 text-[#1F1E1C] hover:border-[#967534] hover:bg-black/5'
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next couture slide"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-sm border transition-colors cursor-pointer ${
                isDark
                  ? 'border-white/20 text-[#FAF8F4] hover:border-[#D5B26E] hover:bg-white/10'
                  : 'border-[#1F1E1C]/18 text-[#1F1E1C] hover:border-[#967534] hover:bg-black/5'
              }`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* STAGE 2: Watch & Shop Live Studio Reels Triptych */}
      <div className="relative w-full h-[54vh] min-h-[380px] max-h-[560px] overflow-hidden border-b border-[rgba(198,161,91,0.3)] bg-[#141311]">
        {/* Desktop 3-Column Live Reels */}
        <div className="hidden md:grid md:grid-cols-3 gap-[1px] bg-[rgba(198,161,91,0.22)] h-full w-full">
          {HERO_TRIPTYCH_REELS.map((reel) => (
            <FullBleedReelColumn
              key={reel.id}
              reel={reel}
              onInspectProduct={onInspectProduct}
            />
          ))}
        </div>

        {/* Mobile Single Active Reel + Switcher */}
        <div className="md:hidden relative h-full w-full">
          <FullBleedReelColumn
            key={HERO_TRIPTYCH_REELS[mobileReelIdx].id}
            reel={HERO_TRIPTYCH_REELS[mobileReelIdx]}
            onInspectProduct={onInspectProduct}
          />
          <div className="absolute left-4 bottom-3 z-20 flex items-center gap-1.5">
            {HERO_TRIPTYCH_REELS.map((reel, idx) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => setMobileReelIdx(idx)}
                aria-label={`View ${reel.title}`}
                className={`px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase rounded-sm border transition-colors cursor-pointer ${
                  idx === mobileReelIdx
                    ? 'bg-white text-[#1F1E1C] border-white'
                    : 'bg-black/55 text-white border-white/30'
                }`}
              >
                {reel.eyebrow}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* STAGE 3: Full-Bleed Velvet Edit Diptych */}
      <div className="group relative w-full h-[52vh] min-h-[380px] max-h-[580px] overflow-hidden border-b border-[rgba(198,161,91,0.28)]">
        <div className="grid grid-cols-1 md:grid-cols-2 h-full w-full">
          <div className="relative h-full w-full overflow-hidden">
            <img
              src={MEDIA_ASSETS.fuchsiaVelvetAfghani}
              alt="Fuchsia Velvet-Hem Lace Afghani Gown"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="hidden md:block relative h-full w-full overflow-hidden border-l border-white/15">
            <img
              src={MEDIA_ASSETS.emeraldAfghaniReal1}
              alt="Emerald Floral Afghani Ensemble"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-black/40 to-black/60"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center space-y-2.5 sm:space-y-3"
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[0.04em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
            Velvet Edit ’26
          </h2>
          <p className="font-display italic text-base sm:text-xl text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            rich warmth, soft plush velvet &amp; antique zari.
          </p>
          <div className="pt-2">
            <Link
              to="/shop?category=Velvet+Suits"
              className="inline-flex items-center gap-2 rounded-sm bg-[#FAF8F4] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#1F1E1C] shadow-md hover:bg-[#C6A15B] transition-colors"
            >
              <span>Explore More</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
