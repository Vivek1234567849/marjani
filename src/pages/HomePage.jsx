import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND, MEDIA_ASSETS } from '../data/products';
import HeroSection from '../components/HeroSection';
import WhyMarjaniSection from '../components/WhyMarjaniSection';

const CURATED_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Traditional Afghani Dresses',
    subtitle: 'Mirror-Work Yokes & Ornate Borders',
    image: MEDIA_ASSETS.blackCoinAfghaniDress,
    to: '/shop#afghani-dresses',
  },
  {
    index: '02',
    title: 'Festive Floral Ensembles',
    subtitle: 'Hand-Finished Colors & Matching Sets',
    image: MEDIA_ASSETS.emeraldAfghaniDress,
    to: '/shop#afghani-dresses',
  },
  {
    index: '03',
    title: 'Fine Adornment & Pearls',
    subtitle: '18k Gold Vermeil & Afghani Rings',
    image: MEDIA_ASSETS.heroPoster,
    to: '/shop#jewelry-collection',
  },
];

const DIRECTORY_CARDS = [
  {
    index: '01',
    title: 'Shop Velvet & Jewelry',
    description:
      'Explore limited pre-order Velvet 3-Piece Suits, traditional Afghani dresses, handmade rings, and gold vermeil pieces.',
    cta: 'Visit Shop',
    to: '/shop',
  },
  {
    index: '02',
    title: 'The Story Behind Marjani',
    description:
      'Discover how rare ocean coral inspired our slow craftsmanship philosophy and one-of-a-kind creations.',
    cta: 'Read Our Story',
    to: '/about',
  },
  {
    index: '03',
    title: 'Orders & Concierge',
    description:
      'Message us on WhatsApp (+1 604-719-1321) in Surrey, BC or follow @MarjaniOfficial for upcoming drops.',
    cta: 'Contact Us',
    to: '/contact',
  },
];

export default function HomePage({ onReplayIntro }) {
  return (
    <div className="marjani-page-enter">
      <HeroSection onReplayIntro={onReplayIntro} />

      {/* Curated Collections Visual Preview */}
      <section className="bg-[#FAF8F4] border-b border-[rgba(31,30,28,0.08)] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534]">
                Featured Worlds
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C]">
                Crafted in Rich Color &amp; Detail
              </h2>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#233D3D] hover:text-[#967534] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Browse Full Shop</span>
              <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {CURATED_HIGHLIGHTS.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="marjani-product-card group bg-white border border-[rgba(31,30,28,0.08)] rounded-sm overflow-hidden"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#F2EDE4]">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium text-[#967534] tabular-nums mb-1">
                      {item.index}.
                    </p>
                    <h3 className="font-display text-xl font-medium text-[#1F1E1C] group-hover:text-[#967534] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#5C5852] mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#C6A15B] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Teal Brand Manifesto Band (Inspired by Marjani Logo Palette) */}
      <section className="bg-[#233D3D] text-[#FAF8F4] py-16 sm:py-20 border-b border-[rgba(198,161,91,0.25)]">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8 text-center space-y-6">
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
        </div>
      </section>

      {/* Explore Separate Pages Strip */}
      <section className="bg-white border-b border-[rgba(31,30,28,0.08)] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {DIRECTORY_CARDS.map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="group flex flex-col justify-between bg-[#FAF8F4] border border-[rgba(31,30,28,0.08)] rounded-sm p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6A15B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
              >
                <div className="space-y-3">
                  <span className="block font-display text-xl font-medium text-[#967534] tabular-nums">
                    {card.index}.
                  </span>
                  <h2 className="font-display text-2xl font-medium text-[#1F1E1C] group-hover:text-[#967534] transition-colors">
                    {card.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#5C5852]">
                    {card.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[rgba(31,30,28,0.08)] flex items-center justify-between text-xs font-medium tracking-wide text-[#233D3D]">
                  <span>{card.cta}</span>
                  <ArrowRight className="h-4 w-4 text-[#C6A15B] transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhyMarjaniSection />
    </div>
  );
}
