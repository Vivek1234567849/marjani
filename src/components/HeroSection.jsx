import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BRAND, HERO_TRIPTYCH_REELS, MEDIA_ASSETS } from '../data/products';

function FullBleedReelColumn({ reel, index }) {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el || !reel.loopEndSec) return;
    if (el.currentTime >= reel.loopEndSec) {
      el.currentTime = 0;
      if (!el.paused) {
        el.play().catch(() => {});
      }
    }
  };

  const toggleMute = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.03 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.9,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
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
        onTimeUpdate={handleTimeUpdate}
        aria-label={reel.title}
        className="h-full w-full object-cover object-center block"
      />

      {/* Subtle corner mute toggle & reel label */}
      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? `Unmute ${reel.title}` : `Mute ${reel.title}`}
        className="absolute right-3 bottom-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-black/45 backdrop-blur-sm text-white border border-white/25 hover:bg-black/70 transition-colors cursor-pointer"
      >
        {isMuted ? (
          <VolumeX className="h-3.5 w-3.5" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-[#E4C78D]" />
        )}
      </button>
    </motion.div>
  );
}

export default function HeroSection({ onReplayIntro }) {
  const [mobileReelIdx, setMobileReelIdx] = useState(0);

  return (
    <section className="w-full overflow-hidden bg-[#141311]">
      {/* ================================================================
          BANNER 1: Full-Bleed 3-Reel Cinema Hero (sowears.net Editorial Overlay)
         ================================================================ */}
      <div className="relative w-full h-[74vh] min-h-[540px] max-h-[820px] overflow-hidden border-b border-[rgba(198,161,91,0.3)]">
        {/* Desktop 3-Column Edge-to-Edge Live Marjani Reels */}
        <div className="hidden md:grid md:grid-cols-3 gap-[1px] bg-[rgba(198,161,91,0.22)] h-full w-full">
          {HERO_TRIPTYCH_REELS.map((reel, idx) => (
            <FullBleedReelColumn key={reel.id} reel={reel} index={idx} />
          ))}
        </div>

        {/* Mobile Single Active Reel + Switcher Dots */}
        <div className="md:hidden relative h-full w-full">
          <FullBleedReelColumn
            key={HERO_TRIPTYCH_REELS[mobileReelIdx].id}
            reel={HERO_TRIPTYCH_REELS[mobileReelIdx]}
            index={0}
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
                    : 'bg-black/45 text-white border-white/30'
                }`}
              >
                {reel.eyebrow}
              </button>
            ))}
          </div>
        </div>

        {/* Soft Editorial Scrim for Crisp Centered Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/45 to-black/60 z-10"
        />

        {/* Centered Editorial Overlay (Exact sowears.net Full-Bleed Hierarchy) */}
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto max-w-2xl space-y-3 sm:space-y-4"
          >
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#E4C78D]">
              {BRAND.location} · {BRAND.instagramHandle}
            </p>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-medium tracking-[0.04em] uppercase leading-[1.03] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
              Made for Every Beautiful You
            </h1>

            <p className="font-display italic text-lg sm:text-2xl text-white/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
              A treasure of nature, made with love.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#FAF8F4] px-7 py-3 text-xs sm:text-sm font-medium tracking-[0.12em] uppercase text-[#1F1E1C] shadow-lg transition-colors hover:bg-[#C6A15B] hover:text-[#1F1E1C]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>

              {onReplayIntro && (
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={onReplayIntro}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-white/45 bg-black/35 backdrop-blur-sm px-5 py-3 text-xs font-medium tracking-[0.1em] uppercase text-white hover:bg-black/60 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#E4C78D]" />
                  <span>Replay Intro</span>
                </motion.button>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ================================================================
          BANNER 2: Full-Bleed Velvet Edit Diptych (sowears.net Lookbook Band)
         ================================================================ */}
      <div className="group relative w-full h-[60vh] min-h-[440px] max-h-[720px] overflow-hidden border-b border-[rgba(198,161,91,0.28)]">
        <div className="grid grid-cols-1 md:grid-cols-2 h-full w-full">
          <div className="relative h-full w-full overflow-hidden">
            <img
              src={MEDIA_ASSETS.plumVelvetSuit}
              alt="Amira Plum Velvet 3-Piece Suit"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          </div>
          <div className="hidden md:block relative h-full w-full overflow-hidden border-l border-white/15">
            <img
              src={MEDIA_ASSETS.crimsonVelvetShawl}
              alt="Rani Crimson Embroidered Velvet Shawl"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-black/35 to-black/55"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center space-y-2.5 sm:space-y-3"
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[0.06em] uppercase text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
            VELVET EDIT ’26
          </h2>
          <p className="font-display italic text-base sm:text-xl text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            rich warmth, soft plush velvet &amp; antique zari.
          </p>
          <div className="pt-2">
            <Link
              to="/shop?category=Velvet+Suits"
              className="inline-flex items-center gap-2 rounded-sm bg-[#FAF8F4] px-6 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#1F1E1C] shadow-md hover:bg-[#C6A15B] transition-colors"
            >
              <span>Explore More</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* ================================================================
          BANNER 3: Full-Bleed Heritage Couture Triptych (Afghani & Anarkali)
         ================================================================ */}
      <div className="group relative w-full h-[62vh] min-h-[450px] max-h-[720px] overflow-hidden border-b border-[rgba(31,30,28,0.12)]">
        <div className="grid grid-cols-1 md:grid-cols-3 h-full w-full">
          <div className="relative h-full w-full overflow-hidden">
            <img
              src={MEDIA_ASSETS.blackCoinAfghaniDress}
              alt="Midnight Velvet-Trim Afghani Gown"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          </div>
          <div className="hidden md:block relative h-full w-full overflow-hidden border-l border-white/15">
            <img
              src={MEDIA_ASSETS.ivoryAnarkali}
              alt="Noorani Ivory Champagne Anarkali"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          </div>
          <div className="hidden md:block relative h-full w-full overflow-hidden border-l border-white/15">
            <img
              src={MEDIA_ASSETS.tealCoordSet}
              alt="Marjani Botanical Teal Co-ord Set"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-black/38 to-black/58"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center space-y-2.5 sm:space-y-3"
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[0.06em] uppercase text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
            HERITAGE LUXE
          </h2>
          <p className="font-display italic text-base sm:text-xl text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            traditional silhouettes made with intention.
          </p>
          <div className="pt-2">
            <Link
              to="/shop?category=Traditional+Dresses"
              className="inline-flex items-center gap-2 rounded-sm bg-[#FAF8F4] px-6 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#1F1E1C] shadow-md hover:bg-[#C6A15B] transition-colors"
            >
              <span>Shop Dresses</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
