import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, RotateCcw } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/products';

export default function OurStorySection() {
  const [isUnfolded, setIsUnfolded] = useState(true);

  const handleReplayFold = () => {
    setIsUnfolded(false);
    window.setTimeout(() => {
      setIsUnfolded(true);
    }, 520);
  };

  return (
    <section className="bg-[#FAF8F4] dark:bg-[#111718] border-b border-[rgba(31,30,28,0.08)] dark:border-white/10 py-16 sm:py-20 lg:py-24 overflow-hidden transition-colors">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Portrait Frame — Opens Like a Book Cover Leaf */}
          <div className="lg:col-span-5" style={{ perspective: 1300 }}>
            <motion.div
              initial={{ opacity: 0, rotateY: -36, scale: 0.94 }}
              animate={
                isUnfolded
                  ? { opacity: 1, rotateY: 0, scale: 1 }
                  : { opacity: 0.65, rotateY: -28, scale: 0.95 }
              }
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
              whileHover={{ y: -4 }}
              className="w-full max-w-[380px] sm:max-w-[420px] mx-auto overflow-hidden rounded-sm border border-[rgba(198,161,91,0.45)] bg-white dark:bg-[#141A1B] shadow-[0_26px_65px_-28px_rgba(31,30,28,0.25)] dark:shadow-[0_28px_68px_-24px_rgba(0,0,0,0.75)] hover:border-[#C6A15B] transition-colors"
            >
              <img
                src={MEDIA_ASSETS.storyImage}
                alt="The Story Behind Marjani — A Treasure of Nature, Made with Love"
                referrerPolicy="no-referrer"
                className="w-full h-auto block object-contain transition-transform duration-700 hover:scale-[1.02]"
              />
            </motion.div>
          </div>

          {/* Right Narrative — 3-Panel 3D Paper Unfolding Stationery Sheet */}
          <div className="lg:col-span-7" style={{ perspective: 1500 }}>
            <div className="relative mx-auto max-w-2xl">
              {/* Top Paper Fold (Panel 1: Header & Title) */}
              <motion.div
                initial={{ opacity: 0, rotateX: -72, y: 18 }}
                animate={
                  isUnfolded
                    ? { opacity: 1, rotateX: 0, y: 0 }
                    : { opacity: 0.35, rotateX: -72, y: 18 }
                }
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: 'bottom center',
                  transformStyle: 'preserve-3d',
                }}
                className="relative bg-white dark:bg-[#141A1B] border border-[rgba(198,161,91,0.38)] border-b-[rgba(31,30,28,0.08)] dark:border-b-white/10 rounded-t-sm px-6 sm:px-9 pt-7 pb-6 shadow-[0_14px_30px_-24px_rgba(31,30,28,0.2)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2.5">
                    <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#967534] dark:text-[#E6CB93]">
                      About Us · Marjani Letter
                    </p>
                    <h1 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] text-[#1F1E1C] dark:text-[#FAF8F4] text-balance">
                      The Story Behind Marjani
                    </h1>
                  </div>

                  <button
                    type="button"
                    onClick={handleReplayFold}
                    title="Replay paper unfold animation"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[rgba(198,161,91,0.4)] bg-[#FAF8F4] dark:bg-[#1B2425] px-3 py-1.5 text-[11px] font-medium text-[#967534] dark:text-[#E6CB93] hover:border-[#C6A15B] hover:text-[#1F1E1C] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isUnfolded ? (
                      <>
                        <RotateCcw className="h-3 w-3" />
                        <span>Refold</span>
                      </>
                    ) : (
                      <>
                        <BookOpen className="h-3 w-3" />
                        <span>Opening...</span>
                      </>
                    )}
                  </button>
                </div>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isUnfolded ? 1 : 0 }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                  className="origin-left w-16 h-[1px] bg-[#C6A15B] mt-5"
                  aria-hidden="true"
                />

                {/* Subtle horizontal paper crease shadow along fold seam */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0.55 }}
                  animate={{ opacity: isUnfolded ? 0.12 : 0.6 }}
                  transition={{ duration: 0.7 }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-black/[0.06] to-transparent"
                />
              </motion.div>

              {/* Middle Paper Fold (Panel 2: Coral Origin & Slow Craft Narrative) */}
              <motion.div
                initial={{ opacity: 0, rotateX: 82 }}
                animate={
                  isUnfolded
                    ? { opacity: 1, rotateX: 0 }
                    : { opacity: 0.25, rotateX: 82 }
                }
                transition={{
                  duration: 0.78,
                  delay: isUnfolded ? 0.18 : 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                }}
                className="relative bg-white dark:bg-[#141A1B] border-x border-b border-[rgba(198,161,91,0.38)] border-b-[rgba(31,30,28,0.08)] dark:border-b-white/10 px-6 sm:px-9 py-6 shadow-[0_18px_36px_-24px_rgba(31,30,28,0.2)]"
              >
                {/* Top seam light highlight */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0.65 }}
                  animate={{ opacity: isUnfolded ? 0.1 : 0.65 }}
                  transition={{ duration: 0.75, delay: 0.18 }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-black/[0.05] to-transparent"
                />

                <div className="space-y-4 text-base leading-[1.78] text-[#5C5852] dark:text-[#C8C1B4]">
                  <p>
                    Our name comes from the ancient word for{' '}
                    <em className="text-[#1F1E1C] dark:text-[#E6CB93] font-medium">coral</em> — a rare,
                    vibrant treasure found deep within the ocean. In nature, coral
                    takes time to grow into something beautiful, strong, and
                    entirely unique.
                  </p>
                  <p>
                    We bring that same philosophy to our brand. We do not believe in
                    mass production. Instead, we treat every piece of clothing and
                    every item of handmade jewelry like a piece of ocean coral:
                    carefully crafted, rich in color, and one-of-a-kind.
                  </p>
                  <p>
                    Marjani is made for those who appreciate natural beauty, slow
                    craftsmanship, and individual style. Thank you for being a part
                    of our story and carrying a piece of our treasure with you.
                  </p>
                </div>

                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0.5 }}
                  animate={{ opacity: isUnfolded ? 0.1 : 0.55 }}
                  transition={{ duration: 0.75 }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-black/[0.05] to-transparent"
                />
              </motion.div>

              {/* Bottom Paper Fold (Panel 3: Signature Pillars & Wax Emblem Footnote) */}
              <motion.div
                initial={{ opacity: 0, rotateX: -84 }}
                animate={
                  isUnfolded
                    ? { opacity: 1, rotateX: 0 }
                    : { opacity: 0.15, rotateX: -84 }
                }
                transition={{
                  duration: 0.82,
                  delay: isUnfolded ? 0.34 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                }}
                className="relative bg-[#FCFBF8] dark:bg-[#182021] border-x border-b border-[rgba(198,161,91,0.42)] rounded-b-sm px-6 sm:px-9 py-6 shadow-[0_24px_50px_-24px_rgba(31,30,28,0.22)]"
              >
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0.6 }}
                  animate={{ opacity: isUnfolded ? 0.08 : 0.6 }}
                  transition={{ duration: 0.8, delay: 0.34 }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-black/[0.05] to-transparent"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="font-display text-2xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4]">
                      A Treasure of Nature
                    </p>
                    <p className="text-sm text-[#5C5852] dark:text-[#B7B0A4] mt-1">
                      Inspired by rare ocean coral
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4]">
                      Made with Love
                    </p>
                    <p className="text-sm text-[#5C5852] dark:text-[#B7B0A4] mt-1">
                      Slow craftsmanship, never mass produced
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
