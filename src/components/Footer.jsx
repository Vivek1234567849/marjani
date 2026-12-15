import { Link } from 'react-router-dom';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/products';
import BrandLogo from './BrandLogo';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer({ onReplayIntro }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-[rgba(31,30,28,0.1)]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-[rgba(31,30,28,0.08)]">
          <div className="space-y-3">
            <Link to="/" aria-label="Marjani Home" className="inline-block">
              <BrandLogo size="md" />
            </Link>
            <p className="text-sm text-[#5C5852]">{BRAND.tagline}</p>
            <p className="inline-flex items-center gap-1.5 text-xs text-[#5C5852]">
              <MapPin className="h-3.5 w-3.5 text-[#967534]" strokeWidth={1.75} />
              <span>{BRAND.location}</span>
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm text-[#5C5852]"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="hover:text-[#1F1E1C] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Order or inquire on WhatsApp ${BRAND.whatsappDisplay}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(31,30,28,0.14)] text-[#1F1E1C] hover:border-[#C6A15B] hover:bg-[#FAF8F4] transition-colors"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Marjani on Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(31,30,28,0.14)] text-[#1F1E1C] hover:border-[#C6A15B] hover:bg-[#FAF8F4] transition-colors"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5C5852]">
          <p>© {year} {BRAND.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>
              Orders &amp; Inquiries: WhatsApp{' '}
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#1F1E1C] hover:text-[#967534] underline underline-offset-4"
              >
                {BRAND.whatsappDisplay}
              </a>{' '}
              · {BRAND.instagramHandle}
            </p>
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="text-[#967534] hover:text-[#1F1E1C] underline underline-offset-4 cursor-pointer"
              >
                Replay Intro
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
