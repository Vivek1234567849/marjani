import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, MEDIA_ASSETS } from '../data/products';
import { useCurrency } from '../context/CurrencyContext';

export default function Footer({ onReplayIntro, onOpenSizeGuide }) {
  const { currency, setCurrency } = useCurrency();
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#1B3030] text-[#FAF8F4] border-t border-[rgba(198,161,91,0.3)]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="Marjani Home" className="inline-flex items-center gap-3">
              <img
                src={MEDIA_ASSETS.logoUrl}
                alt={`${BRAND.name} emblem`}
                referrerPolicy="no-referrer"
                className="h-11 w-auto object-contain rounded-[2px] border border-[rgba(198,161,91,0.45)]"
              />
              <span className="font-display text-2xl font-semibold tracking-[0.06em] text-white">
                {BRAND.name}
              </span>
            </Link>

            <p className="text-sm text-[#FAF8F4]/80 max-w-xs leading-relaxed">
              {BRAND.tagline}. Traditional Afghani dresses, velvet 3-piece suits, and handmade statement jewelry crafted with love.
            </p>

            <div className="space-y-1.5 text-xs text-[#E4C78D]">
              <p className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" strokeWidth={1.75} />
                <span>{BRAND.location}</span>
              </p>
              <div className="flex items-center gap-3 pt-1.5">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Order on WhatsApp ${BRAND.whatsappDisplay}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 text-white hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Marjani on Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 text-white hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Shop Categories */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E4C78D]">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F4]/80">
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Traditional+Dresses"
                  className="hover:text-white transition-colors"
                >
                  Afghani Dresses
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Velvet+Suits"
                  className="hover:text-white transition-colors"
                >
                  Velvet 3-Piece
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Afghani+Rings"
                  className="hover:text-white transition-colors"
                >
                  Afghani Rings
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Boutique & Care */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E4C78D]">
              Boutique
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F4]/80">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Orders
                </Link>
              </li>
              {onOpenSizeGuide && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenSizeGuide}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Size Guide
                  </button>
                </li>
              )}
              {onReplayIntro && (
                <li>
                  <button
                    type="button"
                    onClick={onReplayIntro}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Replay Brand Intro
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Column 4: Early Access Newsletter */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E4C78D]">
              Early Access &amp; Drops
            </h3>
            <p className="text-xs text-[#FAF8F4]/75 leading-relaxed">
              Join our guest list for pre-order openings, limited festive velvet drops, and new Afghani jewelry releases.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 rounded-sm bg-white/10 border border-[rgba(198,161,91,0.45)] px-3.5 py-2.5 text-xs text-white">
                <Check className="h-4 w-4 text-[#C6A15B] shrink-0" />
                <span>You are on the Marjani guest list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email for Marjani early access"
                  className="flex-1 min-w-0 rounded-sm border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-white/55 focus:border-[#C6A15B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-sm bg-[#C6A15B] px-4 py-2.5 text-xs font-semibold text-[#1F1E1C] hover:bg-[#D7B574] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF8F4]/70">
          <p>© {year} {BRAND.name}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-4">
            <div
              className="inline-flex items-center border border-white/20 rounded-sm overflow-hidden"
              role="group"
              aria-label="Currency selector"
            >
              {['CAD', 'USD'].map((code) => {
                const active = currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`px-2.5 py-1 text-[10px] font-medium tracking-wider transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C6A15B] text-[#1F1E1C]'
                        : 'text-[#FAF8F4]/80 hover:text-white'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            <p>
              Orders &amp; Inquiries: WhatsApp{' '}
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="text-white hover:text-[#C6A15B] underline underline-offset-4"
              >
                {BRAND.whatsappDisplay}
              </a>{' '}
              · {BRAND.instagramHandle}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
