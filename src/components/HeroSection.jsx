import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND, MEDIA_ASSETS } from '../data/products';
import BrandLogo from './BrandLogo';
import PortraitVideoFrame from './PortraitVideoFrame';

export default function HeroSection() {
  return (
    <section className="bg-white border-b border-[rgba(31,30,28,0.08)]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Brand Introduction */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-6">
            <div className="flex items-center gap-5">
              <BrandLogo size="lg" variant="emblem" />
              <div className="space-y-1.5">
                <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534]">
                  Shop at {BRAND.name}
                </p>
                <p className="text-sm text-[#5C5852]">
                  {BRAND.location}
                </p>
              </div>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-medium leading-[1.08] tracking-tight text-[#1F1E1C] text-balance max-w-xl">
              {BRAND.tagline}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#5C5852] max-w-lg">
              Embroidered velvet suits, traditional Afghani dresses, and handmade statement jewelry crafted like ocean coral — rich in color and one-of-a-kind.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 rounded-sm bg-[#1F1E1C] px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-colors duration-200 hover:bg-[#34312D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] whitespace-nowrap shrink-0"
              >
                <span>Shop Collection</span>
                <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-sm border border-[rgba(31,30,28,0.18)] bg-transparent px-6 py-3.5 text-sm font-medium tracking-wide text-[#1F1E1C] transition-colors duration-200 hover:border-[#C6A15B] hover:bg-[#FAF8F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] whitespace-nowrap shrink-0"
              >
                <span>Our Story</span>
              </Link>
            </div>

            <div className="pt-6 border-t border-[rgba(31,30,28,0.08)] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5C5852]">
              <span>Velvet 3-Piece Suits</span>
              <span aria-hidden="true" className="text-[#C6A15B]">·</span>
              <span>Afghani Dresses &amp; Rings</span>
              <span aria-hidden="true" className="text-[#C6A15B]">·</span>
              <span>WhatsApp {BRAND.whatsappDisplay}</span>
            </div>
          </div>

          {/* Right Tall Portrait Velvet Lookbook Video */}
          <div className="lg:col-span-6 xl:col-span-5">
            <PortraitVideoFrame
              videoSrc={MEDIA_ASSETS.velvetLookbookVideo}
              posterSrc={MEDIA_ASSETS.heroPoster}
              title="Marjani Velvet Collection Lookbook"
              autoPlayMuted={true}
              showNativeControls={false}
              maxWidthClass="max-w-[340px] sm:max-w-[380px] lg:max-w-[400px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
