import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Sparkles, X } from 'lucide-react';
import { BRAND, PROMO_OFFER } from '../data/products';

export default function PromoOfferTab({ promoApplied, onApplyPromo }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyAndApply = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROMO_OFFER.code).catch(() => {});
    }
    setCopied(true);
    onApplyPromo(PROMO_OFFER.code);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      {/* Sleek Right-Edge Vertical VIP Tab */}
      <motion.button
        type="button"
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ x: -3 }}
        onClick={() => setIsOpen(true)}
        aria-label="Open 10% Off VIP Welcome Offer"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-30 bg-[#233D3D] text-[#FAF8F4] border border-r-0 border-[rgba(198,161,91,0.55)] px-2.5 py-4 rounded-l-sm shadow-lg hover:bg-[#1B3030] transition-colors cursor-pointer"
        style={{ writingMode: 'vertical-rl' }}
      >
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase rotate-180">
          <Sparkles className="h-3 w-3 text-[#C6A15B] shrink-0" />
          <span>{promoApplied ? '10% Active' : '10% OFF'}</span>
        </span>
      </motion.button>

      {/* VIP Offer Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-label="Marjani 10% Welcome Offer"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-sm bg-[#FAF8F4] dark:bg-[#111718] border border-[rgba(198,161,91,0.55)] p-7 sm:p-8 shadow-2xl text-center space-y-5"
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close offer modal"
                className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#5C5852] dark:text-[#B7B0A4] hover:bg-white dark:hover:bg-[#1B2425] hover:text-[#1F1E1C] dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#967534] dark:text-[#E6CB93]">
                {BRAND.name} VIP Welcome
              </p>

              <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4]">
                {PROMO_OFFER.label}
              </h3>

              <p className="text-sm leading-relaxed text-[#5C5852] dark:text-[#B7B0A4]">
                {PROMO_OFFER.subtitle}
              </p>

              <div className="bg-white dark:bg-[#161D1E] border border-dashed border-[#C6A15B] rounded-sm py-3.5 px-4 flex items-center justify-between gap-3">
                <span className="font-display text-xl tracking-[0.18em] font-semibold text-[#233D3D] dark:text-[#E6CB93]">
                  {PROMO_OFFER.code}
                </span>
                <button
                  type="button"
                  onClick={handleCopyAndApply}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#967534] dark:text-[#E6CB93] hover:text-[#1F1E1C] dark:hover:text-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Applied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy &amp; Apply</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onApplyPromo(PROMO_OFFER.code);
                  setIsOpen(false);
                }}
                className="w-full rounded-sm bg-[#233D3D] dark:bg-[#C6A15B] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-white dark:text-[#141311] hover:bg-[#1B3030] dark:hover:bg-[#E4C78D] transition-colors cursor-pointer"
              >
                {promoApplied
                  ? '10% Discount Active in Bag'
                  : 'Apply 10% Off to My Bag'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
