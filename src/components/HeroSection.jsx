import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { BRAND, MEDIA_ASSETS } from '../data/products';
import BrandLogo from './BrandLogo';
import PortraitVideoFrame from './PortraitVideoFrame';

export default function HeroSection({ onReplayIntro }) {
  return (
    <section className="bg-white border-b border-[rgba(31,30,28,0.08)]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Brand Introduction */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-7">
            <div className="flex items-center gap-5">
              <div className="p-2 rounded-sm bg-[#FAF8F4] border border-[rgba(198,161,91,0.4)] shadow-sm">
                <BrandLogo size="lg" variant="emblem" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#967534]">
                  Shop at {BRAND.name}
                </p>
                <p className="text-sm text-[#5C5852]">{BRAND.location}</p>
                <p className="text-xs text-[#233D3D] font-medium">
                  {BRAND.instagramHandle}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-medium leading-[1.05] tracking-tight text-[#1F1E1C] text-balance max-w-xl">
                {BRAND.tagline}
              </h1>

              <div className="marjani-ornament" aria-hidden="true">
                <span className="inline-block h-2 w-2 rotate-45 border border-[#C6A15B]" />
              </div>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-[#5C5852] max-w-lg">
              Embroidered velvet ensembles, traditional Afghani dresses, and handmade statement jewelry crafted like ocean coral — rich in color, slow-made, and one-of-a-kind.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 rounded-sm bg-[#233D3D] px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-colors duration-200 hover:bg-[#192D2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] whitespace-nowrap shrink-0"
              >
                <span>Shop Collection</span>
                <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-sm border border-[rgba(31,30,28,0.2)] bg-transparent px-6 py-3.5 text-sm font-medium tracking-wide text-[#1F1E1C] transition-colors duration-200 hover:border-[#C6A15B] hover:bg-[#FAF8F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] whitespace-nowrap shrink-0"
              >
                <span>Our Story</span>
              </Link>
            </div>

            <div className="pt-6 border-t border-[rgba(31,30,28,0.08)] flex flex-wrap items-center justify-between gap-4 text-xs text-[#5C5852]">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <span>Velvet 3-Piece Suits</span>
                <span aria-hidden="true" className="text-[#C6A15B]">·</span>
                <span>Afghani Dresses &amp; Rings</span>
                <span aria-hidden="true" className="text-[#C6A15B]">·</span>
                <span>WhatsApp {BRAND.whatsappDisplay}</span>
              </div>

              {onReplayIntro && (
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#967534] hover:text-[#1F1E1C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Replay Intro</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Tall Portrait Velvet Lookbook Video with Architectural Backdrop */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="relative mx-auto max-w-[360px] sm:max-w-[400px] lg:max-w-[420px] p-3 sm:p-4 bg-[#FAF8F4] border border-[rgba(198,161,91,0.3)] rounded-sm">
              <PortraitVideoFrame
                videoSrc={MEDIA_ASSETS.velvetLookbookVideo}
                posterSrc={MEDIA_ASSETS.heroPoster}
                title="Marjani Velvet Collection Lookbook"
                autoPlayMuted={true}
                showNativeControls={false}
                maxWidthClass="max-w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
