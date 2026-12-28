import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  ALL_CATALOG_ITEMS,
  APPAREL_PRODUCTS,
  BRAND,
  CATEGORY_TILES,
  PRODUCTS,
} from '../data/products';
import HeroSection from '../components/HeroSection';
import BoutiqueProductCard from '../components/BoutiqueProductCard';
import ReviewsSection from '../components/ReviewsSection';
import WhyMarjaniSection from '../components/WhyMarjaniSection';

export default function HomePage({
  onReplayIntro,
  onAddToCart,
  onInspectProduct,
  wishlistIds = [],
  onToggleWishlist,
}) {
  const tickerPhrases = [
    'Made for Every Beautiful You',
    'Surrey, BC, Canada',
    'Traditional Afghani Dresses',
    'Velvet 3-Piece Pre-Orders',
    'Handmade Afghani Statement Rings',
    `Orders via WhatsApp ${BRAND.whatsappDisplay}`,
  ];

  const signatureGrid = [
    ...APPAREL_PRODUCTS.slice(0, 4),
    ...PRODUCTS.slice(0, 4),
  ];

  return (
    <div className="marjani-page-enter">
      {/* Slim Editorial Marquee Strip */}
      <div className="bg-[#FAF8F4] dark:bg-[#111718] border-b border-[rgba(31,30,28,0.08)] dark:border-white/10 overflow-hidden py-2 transition-colors">
        <div className="marjani-ticker-track flex items-center gap-10 text-[11px] tracking-[0.16em] uppercase text-[#5C5852] dark:text-[#C8C1B4]">
          {[...tickerPhrases, ...tickerPhrases].map((phrase, idx) => (
            <span key={idx} className="inline-flex items-center gap-10 whitespace-nowrap">
              <span>{phrase}</span>
              <span className="text-[#C6A15B]" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Interactive 3D Couture Showcase Hero + Watch & Shop Reels + Velvet Diptych */}
      <HeroSection
        onReplayIntro={onReplayIntro}
        onInspectProduct={onInspectProduct}
      />

      {/* 8-Product Signature Boutique Grid with 3D Tilt & Swatches */}
      <section className="bg-white dark:bg-[#0C0F10] border-b border-[rgba(31,30,28,0.08)] dark:border-white/10 py-16 sm:py-20 transition-colors">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-center space-y-2 max-w-xl mx-auto"
          >
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534] dark:text-[#E6CB93]">
              Signature Pieces
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4]">
              New Arrivals &amp; Favorites
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
            {signatureGrid.map((item, idx) => (
              <BoutiqueProductCard
                key={item.id}
                item={item}
                index={idx}
                isWishlisted={wishlistIds.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onInspectProduct={onInspectProduct}
              />
            ))}
          </div>

          <div className="text-center pt-2">
            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block"
            >
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-sm bg-[#233D3D] dark:bg-[#C6A15B] px-8 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white dark:text-[#141311] hover:bg-[#1B3030] dark:hover:bg-[#E4C78D] transition-colors"
              >
                <span>Explore Full Collection ({ALL_CATALOG_ITEMS.length} Pieces)</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B] dark:text-[#141311]" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Shop by Category 4-Tile Strip */}
      <section className="bg-[#FAF8F4] dark:bg-[#111718] border-b border-[rgba(31,30,28,0.08)] dark:border-white/10 py-16 sm:py-20 transition-colors">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534] dark:text-[#E6CB93]">
                Browse by Style
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4]">
                Shop by Category
              </h2>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#233D3D] dark:text-[#E6CB93] hover:text-[#967534] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {CATEGORY_TILES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -5 }}
              >
                <Link
                  to={`/shop?category=${encodeURIComponent(cat.id)}`}
                  className="group bg-white dark:bg-[#141A1B] border border-[rgba(31,30,28,0.08)] dark:border-white/10 hover:border-[#C6A15B]/70 overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_18px_36px_-20px_rgba(31,30,28,0.22)] dark:hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.75)]"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#F2EDE4] dark:bg-[#1B2425]">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="p-4 sm:p-5 flex items-center justify-between gap-2 border-t border-[rgba(31,30,28,0.06)] dark:border-white/10">
                    <div className="min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4] group-hover:text-[#967534] dark:group-hover:text-[#E6CB93] transition-colors truncate">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-[#5C5852] dark:text-[#B7B0A4] truncate mt-0.5">
                        {cat.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#C6A15B] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Teal Craftsmanship Ethos Band */}
      <section className="bg-[#233D3D] text-[#FAF8F4] py-16 sm:py-20 border-b border-[rgba(198,161,91,0.25)]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8 text-center space-y-6"
        >
          <div className="marjani-ornament justify-center" aria-hidden="true">
            <span className="inline-block h-2 w-2 rotate-45 border border-[#C6A15B]" />
          </div>

          <p className="text-xs tracking-[0.26em] uppercase text-[#E4C78D]">
            {BRAND.subtitle}
          </p>

          <blockquote className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.2] text-white text-balance">
            “Like ocean coral, every Marjani piece takes time to become something strong, luminous, and entirely one-of-a-kind.”
          </blockquote>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-sm border border-[#C6A15B] px-6 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF8F4] transition-colors hover:bg-[#C6A15B] hover:text-[#1F1E1C]"
            >
              <span>Read Our Story</span>
            </Link>

            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-white/10 px-6 py-3 text-xs font-medium tracking-[0.08em] text-[#FAF8F4] transition-colors hover:bg-white/20"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#C6A15B]" />
              <span>Order via WhatsApp {BRAND.whatsappDisplay}</span>
            </a>
          </div>
        </motion.div>
      </section>

      <ReviewsSection />

      <WhyMarjaniSection />
    </div>
  );
}
