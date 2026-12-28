import { AnimatePresence, motion } from 'motion/react';
import { Check, ShoppingBag, Sparkles, X } from 'lucide-react';
import { BRAND } from '../data/products';

export default function AddToBagToast({ addedEvent, onDismiss, onOpenCart }) {
  return (
    <div
      className="pointer-events-none fixed bottom-5 right-4 left-4 sm:left-auto sm:right-6 z-50 flex justify-center sm:justify-end"
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        {addedEvent && (
          <motion.div
            key={addedEvent.timestamp}
            initial={{ opacity: 0, y: 26, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{
              type: 'spring',
              stiffness: 420,
              damping: 26,
            }}
            className="pointer-events-auto relative w-full max-w-[350px] overflow-hidden rounded-sm bg-white dark:bg-[#141A1B] border border-[rgba(198,161,91,0.6)] shadow-[0_22px_50px_-16px_rgba(31,30,28,0.32)] dark:shadow-[0_24px_56px_-16px_rgba(0,0,0,0.8)]"
          >
            {/* Subtle Floating Golden Sparkles */}
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.4, rotate: -25 }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.8], y: -8 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="pointer-events-none absolute right-12 top-2 text-[#C6A15B]"
            >
              <Sparkles className="h-3.5 w-3.5" />
            </motion.span>

            <div className="p-3.5 flex items-center gap-3.5">
              {/* Mini Thumbnail with Cute Pop Badge */}
              <div className="relative h-14 w-12 shrink-0 rounded-sm bg-[#FAF8F4] dark:bg-[#1B2425] border border-[rgba(31,30,28,0.08)] dark:border-white/10 overflow-hidden">
                {addedEvent.videoSrc ? (
                  <video
                    src={addedEvent.videoSrc}
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={addedEvent.image}
                    alt={addedEvent.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                )}

                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 520,
                    damping: 18,
                    delay: 0.08,
                  }}
                  className="absolute -right-0.5 -bottom-0.5 inline-flex h-5 w-5 items-center justify-center rounded-tl-sm bg-[#233D3D] dark:bg-[#C6A15B] text-[#C6A15B] dark:text-[#141311]"
                >
                  <Check className="h-3 w-3" strokeWidth={2.5} />
                </motion.span>
              </div>

              {/* Text & Actions */}
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#967534] dark:text-[#E6CB93]">
                    Added to {BRAND.name} Bag
                  </p>
                  <button
                    type="button"
                    onClick={onDismiss}
                    aria-label="Dismiss notification"
                    className="text-[#8E8980] hover:text-[#1F1E1C] dark:hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="font-display text-base font-medium text-[#1F1E1C] dark:text-[#FAF8F4] truncate">
                  {addedEvent.name}
                </p>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="text-[11px] text-[#5C5852] dark:text-[#B7B0A4] truncate">
                    {addedEvent.variant}
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      onDismiss();
                      onOpenCart();
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#233D3D] dark:text-[#E6CB93] hover:text-[#967534] dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ShoppingBag className="h-3 w-3 text-[#C6A15B]" />
                    <span>View Bag</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Smooth Gold Auto-Dismiss Bar */}
            <motion.div
              key={`bar-${addedEvent.timestamp}`}
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 2.8, ease: 'linear' }}
              className="origin-left h-[2px] w-full bg-gradient-to-r from-[#233D3D] via-[#C6A15B] to-[#E4C78D]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
