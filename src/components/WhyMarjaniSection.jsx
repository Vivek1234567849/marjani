import { motion } from 'motion/react';
import { WHY_MARJANI_PILLARS } from '../data/products';

export default function WhyMarjaniSection() {
  return (
    <section id="why-marjani" className="bg-white dark:bg-[#0C0F10] py-20 sm:py-24 transition-colors">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl space-y-3 pb-12"
        >
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534] dark:text-[#E6CB93]">
            Our Promise
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4] text-balance">
            Why Choose Marjani
          </h2>
          <p className="text-sm sm:text-base text-[#5C5852] dark:text-[#B7B0A4]">
            Every piece is guided by four enduring commitments to craft, comfort, and quiet beauty.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {WHY_MARJANI_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between p-6 sm:p-7 bg-[#FAF8F4] dark:bg-[#141A1B] border border-[rgba(31,30,28,0.08)] dark:border-white/10 rounded-sm space-y-5 transition-colors hover:border-[#C6A15B]/60"
            >
              <div className="space-y-3">
                <span className="block font-display text-2xl font-medium text-[#967534] dark:text-[#E6CB93] tabular-nums">
                  {pillar.index}.
                </span>
                <h3 className="font-display text-2xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4] leading-snug">
                  {pillar.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#5C5852] dark:text-[#B7B0A4]">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
