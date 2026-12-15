import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { BRAND, MEDIA_ASSETS } from '../data/products';

const REVEAL_DURATION = 7.1;

/**
 * IntroSplash
 * Seamless luxury preloader built around the Marjani golden line-art logo animation.
 * Renders borderless on a deep obsidian canvas with a hairline gold progress bar,
 * then smoothly dissolves into the website as loading completes.
 */
export default function IntroSplash({ onFinish }) {
  const videoRef = useRef(null);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  const triggerFinish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setProgress(100);
    setIsFadingOut(true);
    window.setTimeout(() => {
      onFinish();
    }, 650);
  };

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onFinish();
      return;
    }

    const safetyTimer = window.setTimeout(() => {
      triggerFinish();
    }, 8500);

    return () => window.clearTimeout(safetyTimer);
  }, []);

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el) return;
    const pct = Math.min(100, Math.round((el.currentTime / REVEAL_DURATION) * 100));
    setProgress(pct);
    if (el.currentTime >= REVEAL_DURATION) {
      triggerFinish();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0C0B0A] transition-all duration-700 ease-out ${
        isFadingOut
          ? 'opacity-0 scale-[1.02] pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
      role="status"
      aria-label={`Loading ${BRAND.name}`}
    >
      {/* Subtle top-right sound & skip controls */}
      <div className="absolute top-5 right-5 sm:top-7 sm:right-8 z-10 flex items-center gap-4">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute intro audio' : 'Mute intro audio'}
          className="inline-flex h-8 w-8 items-center justify-center text-[#C6A15B]/75 hover:text-[#C6A15B] transition-colors cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Volume2 className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>

        <button
          type="button"
          onClick={triggerFinish}
          className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C6A15B]/80 hover:text-[#FAF8F4] transition-colors cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Borderless Centered Crest Animation with Soft Ambient Glow */}
      <div className="relative flex items-center justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-12 rounded-full bg-[radial-gradient(circle,rgba(198,161,91,0.14)_0%,rgba(198,161,91,0)_68%)]"
        />
        <div
          className="relative w-full max-w-[300px] sm:max-w-[340px] flex items-center justify-center"
          style={{ aspectRatio: '478 / 850', maxHeight: '74vh' }}
        >
          <video
            ref={videoRef}
            src={MEDIA_ASSETS.introVideo}
            autoPlay
            muted={isMuted}
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={triggerFinish}
            onError={triggerFinish}
            className="h-full w-full object-contain block rounded-[2px]"
          />
        </div>
      </div>

      {/* Minimal Luxury Hairline Loader Track */}
      <div className="mt-6 w-48 sm:w-56 space-y-2.5 text-center">
        <div className="h-[1.5px] w-full bg-white/12 overflow-hidden">
          <div
            className="h-full bg-[#C6A15B] transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-[10px] tracking-[0.28em] uppercase text-[#C6A15B]/75 tabular-nums">
          Loading Marjani · {progress}%
        </p>
      </div>
    </div>
  );
}
