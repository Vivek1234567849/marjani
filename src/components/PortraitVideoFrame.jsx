import { useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

/**
 * PortraitVideoFrame
 * Preserves the full natural vertical aspect ratio (e.g., 9:16) of Marjani's tall videos
 * so zero text, embroidery, or jewelry detail is ever cropped or covered.
 */
export default function PortraitVideoFrame({
  videoSrc,
  posterSrc,
  title,
  autoPlayMuted = true,
  showNativeControls = false,
  maxWidthClass = 'max-w-[360px] sm:max-w-[400px] lg:max-w-[420px]',
}) {
  const videoRef = useRef(null);
  const [videoRatio, setVideoRatio] = useState('9 / 16');
  const [isPlaying, setIsPlaying] = useState(autoPlayMuted);
  const [isMuted, setIsMuted] = useState(true);

  const handleLoadedMetadata = () => {
    const el = videoRef.current;
    if (el && el.videoWidth && el.videoHeight) {
      setVideoRatio(`${el.videoWidth} / ${el.videoHeight}`);
    }
  };

  const togglePlay = () => {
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

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <div className={`w-full ${maxWidthClass} mx-auto`}>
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
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="h-full w-full object-contain bg-[#FAF8F4] block"
        />

        {!showNativeControls && (
          <div className="absolute right-3 top-3 flex items-center gap-2 z-10">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-sm bg-white/92 px-3 text-xs font-medium text-[#1F1E1C] border border-[rgba(31,30,28,0.14)] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? `Unmute ${title}` : `Mute ${title}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-white/92 text-[#1F1E1C] border border-[rgba(31,30,28,0.14)] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] cursor-pointer"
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
