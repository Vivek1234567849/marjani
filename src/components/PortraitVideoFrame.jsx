import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

/**
 * PortraitVideoFrame
 * Preserves the full natural vertical aspect ratio (e.g., 9:16) of Marjani's tall videos
 * and pauses automatically when off-screen for smooth performance.
 */
export default function PortraitVideoFrame({
  videoSrc,
  posterSrc,
  title,
  autoPlayMuted = true,
  showNativeControls = false,
  compactControls = false,
  loopEndSec,
  maxWidthClass = 'max-w-[360px] sm:max-w-[400px] lg:max-w-[420px]',
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [videoRatio, setVideoRatio] = useState('478 / 850');
  const [isPlaying, setIsPlaying] = useState(autoPlayMuted);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (!autoPlayMuted) return;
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
      { threshold: 0.1 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [autoPlayMuted]);

  const handleLoadedMetadata = () => {
    const el = videoRef.current;
    if (el && el.videoWidth && el.videoHeight) {
      setVideoRatio(`${el.videoWidth} / ${el.videoHeight}`);
    }
  };

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el || !loopEndSec) return;
    if (el.currentTime >= loopEndSec) {
      el.currentTime = 0;
      if (!el.paused) {
        el.play().catch(() => {});
      }
    }
  };

  const togglePlay = (e) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <div ref={containerRef} className={`w-full ${maxWidthClass} mx-auto`}>
      <div
        className="relative w-full overflow-hidden rounded-sm border border-[rgba(198,161,91,0.4)] bg-[#FAF8F4] shadow-[0_24px_60px_-28px_rgba(31,30,28,0.22)]"
        style={{ aspectRatio: videoRatio }}
      >
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          autoPlay={autoPlayMuted}
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          controls={showNativeControls}
          aria-label={title}
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="h-full w-full object-contain bg-[#FAF8F4] block"
        />

        {!showNativeControls && (
          <div className="absolute right-3 top-3 flex items-center gap-1.5 z-10">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
              className={`inline-flex items-center justify-center gap-1.5 rounded-sm bg-white/92 text-xs font-medium text-[#1F1E1C] border border-[rgba(31,30,28,0.14)] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] cursor-pointer ${
                compactControls ? 'h-8 w-8' : 'h-9 px-3'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  {!compactControls && <span>Pause</span>}
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  {!compactControls && <span>Play</span>}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? `Unmute ${title}` : `Mute ${title}`}
              className={`inline-flex items-center justify-center rounded-sm bg-white/92 text-[#1F1E1C] border border-[rgba(31,30,28,0.14)] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] cursor-pointer ${
                compactControls ? 'h-8 w-8' : 'h-9 w-9'
              }`}
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
