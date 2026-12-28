import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Ruler, X } from 'lucide-react';
import { BRAND, SIZE_GUIDE_ROWS } from '../data/products';

export default function SizeGuideModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="size-guide-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl rounded-sm bg-white dark:bg-[#111718] border border-[rgba(31,30,28,0.12)] dark:border-white/15 shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[rgba(31,30,28,0.08)] dark:border-white/10 pb-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-[#967534] dark:text-[#E6CB93]">
                  <Ruler className="h-3.5 w-3.5" />
                  <span>Boutique Fit Reference</span>
                </div>
                <h2
                  id="size-guide-title"
                  className="font-display text-2xl sm:text-3xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4]"
                >
                  Apparel &amp; Dress Size Guide
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close size guide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[rgba(31,30,28,0.12)] dark:border-white/15 text-[#1F1E1C] dark:text-[#FAF8F4] hover:bg-[#FAF8F4] dark:hover:bg-[#1B2425] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-[#5C5852] dark:text-[#B7B0A4] leading-relaxed">
              Measurements below are garment references in inches for Velvet 3-Piece Suits and Traditional Afghani Dresses. Need custom tailoring? Message us on{' '}
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#233D3D] dark:text-[#E6CB93] underline underline-offset-2 font-medium"
              >
                WhatsApp {BRAND.whatsappDisplay}
              </a>
              .
            </p>

            <div className="overflow-x-auto border border-[rgba(31,30,28,0.1)] dark:border-white/12 rounded-sm">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-[#FAF8F4] dark:bg-[#161D1E] border-b border-[rgba(31,30,28,0.1)] dark:border-white/12 text-[#1F1E1C] dark:text-[#FAF8F4]">
                    <th className="py-3 px-4 font-semibold">Size</th>
                    <th className="py-3 px-4 font-semibold">Chest (in)</th>
                    <th className="py-3 px-4 font-semibold">Waist (in)</th>
                    <th className="py-3 px-4 font-semibold">Shirt / Gown Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(31,30,28,0.08)] dark:divide-white/10 tabular-nums text-[#5C5852] dark:text-[#C8C1B4]">
                  {SIZE_GUIDE_ROWS.map((row) => (
                    <tr key={row.size} className="hover:bg-[#FAF8F4]/60 dark:hover:bg-[#161D1E]/70">
                      <td className="py-3 px-4 font-medium text-[#1F1E1C] dark:text-[#FAF8F4]">
                        {row.size}
                      </td>
                      <td className="py-3 px-4">{row.chest}</td>
                      <td className="py-3 px-4">{row.waist}</td>
                      <td className="py-3 px-4">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
