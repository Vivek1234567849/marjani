import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import WhyMarjaniSection from '../components/WhyMarjaniSection';

const DIRECTORY_CARDS = [
  {
    index: '01',
    title: 'Shop Velvet & Jewelry',
    description:
      'Explore limited pre-order Velvet 3-Piece Suits, handmade Afghani ghungroo rings, and fine gold vermeil pieces.',
    cta: 'Visit Shop',
    to: '/shop',
  },
  {
    index: '02',
    title: 'The Story Behind Marjani',
    description:
      'Discover how rare ocean coral inspired our slow craftsmanship philosophy and one-of-a-kind collections.',
    cta: 'Read Our Story',
    to: '/about',
  },
  {
    index: '03',
    title: 'Studio & Concierge',
    description:
      'Reach out for sizing advice, pre-order inquiries, or follow @marjaniofficial for fresh releases.',
    cta: 'Contact Us',
    to: '/contact',
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Explore Separate Pages Strip */}
      <section className="bg-[#FAF8F4] border-b border-[rgba(31,30,28,0.08)] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {DIRECTORY_CARDS.map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="group flex flex-col justify-between bg-white border border-[rgba(31,30,28,0.08)] rounded-sm p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6A15B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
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

                <div className="pt-6 mt-6 border-t border-[rgba(31,30,28,0.06)] flex items-center justify-between text-xs font-medium tracking-wide text-[#1F1E1C]">
                  <span>{card.cta}</span>
                  <ArrowRight className="h-4 w-4 text-[#C6A15B] transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhyMarjaniSection />
    </>
  );
}
