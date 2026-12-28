import { motion } from 'motion/react';
import { MessageCircle, Star } from 'lucide-react';
import { BRAND, CLIENT_REVIEWS } from '../data/products';

export default function ReviewsSection() {
  return (
    <section className="bg-white dark:bg-[#0C0F10] border-b border-[rgba(31,30,28,0.08)] dark:border-white/10 py-16 sm:py-20 transition-colors">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Rating Summary Strip (Inspired by Boutique Reviews Bar) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[rgba(31,30,28,0.08)] dark:border-white/10"
        >
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534] dark:text-[#E6CB93]">
              Client Love · {BRAND.location}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4]">
                4.9
              </h2>
              <div className="flex items-center gap-1" aria-label="4.9 out of 5 stars">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-[#C6A15B] text-[#C6A15B]"
                  />
                ))}
              </div>
              <span className="text-xs sm:text-sm text-[#5C5852] dark:text-[#B7B0A4]">
                Verified Boutique Reviews across Metro Vancouver &amp; Canada
              </span>
            </div>
          </div>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-[#233D3D] dark:bg-[#C6A15B] px-5 py-3 text-xs font-semibold tracking-wide text-white dark:text-[#141311] hover:bg-[#1B3030] dark:hover:bg-[#E4C78D] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#C6A15B] dark:text-[#141311]" />
            <span>Share Feedback on WhatsApp</span>
          </motion.a>
        </motion.div>

        {/* 3-Card Client Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CLIENT_REVIEWS.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              className="bg-[#FAF8F4] dark:bg-[#141A1B] border border-[rgba(31,30,28,0.08)] dark:border-white/10 hover:border-[#C6A15B]/70 rounded-sm p-6 flex flex-col justify-between gap-5 transition-colors duration-300"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star
                        key={s}
                        className="h-3.5 w-3.5 fill-[#C6A15B] text-[#C6A15B]"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-[#967534] dark:text-[#E6CB93]">
                    Verified Client
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#1F1E1C] dark:text-[#F5F1E8]/90">
                  “{review.quote}”
                </p>
              </div>

              <div className="pt-4 border-t border-[rgba(31,30,28,0.08)] dark:border-white/10 flex items-end justify-between gap-2">
                <div>
                  <p className="font-display text-lg font-medium text-[#1F1E1C] dark:text-[#FAF8F4]">
                    {review.author}
                  </p>
                  <p className="text-xs text-[#5C5852] dark:text-[#B7B0A4]">{review.city}</p>
                </div>
                <p className="text-[11px] text-[#967534] dark:text-[#E6CB93] text-right max-w-[145px] truncate">
                  {review.item}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
