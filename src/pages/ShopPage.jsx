import { useState } from 'react';
import { Check, Eye, Plus } from 'lucide-react';
import { AFGHANI_DRESSES, FEATURED_RELEASES } from '../data/products';
import PortraitVideoFrame from '../components/PortraitVideoFrame';
import ShopSection from '../components/ShopSection';

export default function ShopPage({ onAddToCart, onInspectProduct }) {
  const [selectedVariants, setSelectedVariants] = useState(() => {
    const initial = {};
    [...FEATURED_RELEASES, ...AFGHANI_DRESSES].forEach((item) => {
      initial[item.id] = item.variants[0];
    });
    return initial;
  });
  const [addedId, setAddedId] = useState(null);

  const handleSelectVariant = (productId, variant) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variant }));
  };

  const handleAddItem = (item) => {
    const chosenVariant = selectedVariants[item.id] || item.variants[0];
    onAddToCart(item, chosenVariant);
    setAddedId(item.id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === item.id ? null : prev));
    }, 1400);
  };

  return (
    <div className="marjani-page-enter">
      {/* Dedicated Shop Page Header */}
      <section className="bg-[#FAF8F4] border-b border-[rgba(31,30,28,0.08)] py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534]">
              Shop at Marjani · Surrey, BC, Canada
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#1F1E1C] text-balance">
              Curated Releases &amp; Handmade Treasures
            </h1>
            <p className="text-base text-[#5C5852] max-w-2xl">
              Discover our traditional Afghani dresses, limited Velvet 3-Piece Suits, handmade Afghani ghungroo rings, and fine gold vermeil pieces.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href="#afghani-dresses"
              className="px-3.5 py-2 text-xs font-medium rounded-sm border border-[rgba(31,30,28,0.16)] bg-white text-[#1F1E1C] hover:border-[#C6A15B] transition-colors whitespace-nowrap"
            >
              Afghani Dresses
            </a>
            <a
              href="#velvet-and-rings"
              className="px-3.5 py-2 text-xs font-medium rounded-sm border border-[rgba(31,30,28,0.16)] bg-white text-[#1F1E1C] hover:border-[#C6A15B] transition-colors whitespace-nowrap"
            >
              Velvet &amp; Rings
            </a>
            <a
              href="#jewelry-collection"
              className="px-3.5 py-2 text-xs font-medium rounded-sm border border-[rgba(31,30,28,0.16)] bg-white text-[#1F1E1C] hover:border-[#C6A15B] transition-colors whitespace-nowrap"
            >
              Fine Jewelry
            </a>
          </div>
        </div>
      </section>

      {/* Traditional Afghani Dresses Section (Uploaded Storefront Photos) */}
      <section id="afghani-dresses" className="bg-white border-b border-[rgba(31,30,28,0.08)] py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534]">
              New Arrivals
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C]">
              Traditional Afghani Dresses
            </h2>
            <p className="text-sm sm:text-base text-[#5C5852]">
              Vibrant mirror-work yokes, traditional embroidery, and ornate border detailing crafted for festive celebrations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {AFGHANI_DRESSES.map((dress) => {
              const activeVariant =
                selectedVariants[dress.id] || dress.variants[0];
              const isAdded = addedId === dress.id;

              return (
                <article
                  key={dress.id}
                  className="bg-[#FAF8F4] border border-[rgba(31,30,28,0.1)] rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-8"
                >
                  <div className="space-y-6">
                    <div className="relative w-full max-w-[360px] mx-auto aspect-[3/4] overflow-hidden rounded-sm border border-[rgba(198,161,91,0.35)] bg-white">
                      <img
                        src={dress.image}
                        alt={dress.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain bg-white block"
                      />
                      <button
                        type="button"
                        onClick={() => onInspectProduct(dress)}
                        aria-label={`Quick view ${dress.name}`}
                        className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-white/95 text-[#1F1E1C] border border-[rgba(31,30,28,0.14)] hover:border-[#C6A15B] cursor-pointer"
                      >
                        <Eye className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    </div>

                    <div className="space-y-3">
                      <p className="text-xs text-[#5C5852]">
                        <span>{dress.category}</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#C6A15B]">
                          ·
                        </span>
                        <span>{dress.tag}</span>
                      </p>

                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#1F1E1C] leading-snug">
                          {dress.name}
                        </h3>
                        <span className="text-xl font-medium tabular-nums text-[#1F1E1C] shrink-0">
                          ${dress.price}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-[#5C5852]">
                        {dress.description}
                      </p>

                      <p className="text-xs text-[#5C5852]">{dress.material}</p>

                      <div className="pt-2 space-y-2">
                        <span className="block text-xs font-medium text-[#1F1E1C]">
                          Select Size
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {dress.variants.map((variant) => {
                            const selected = activeVariant === variant;
                            return (
                              <button
                                key={variant}
                                type="button"
                                onClick={() =>
                                  handleSelectVariant(dress.id, variant)
                                }
                                className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                                  selected
                                    ? 'border-[#1F1E1C] bg-[#1F1E1C] text-white'
                                    : 'border-[rgba(31,30,28,0.16)] bg-white text-[#1F1E1C] hover:border-[#C6A15B]'
                                }`}
                              >
                                {variant}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddItem(dress)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-sm font-medium transition-colors cursor-pointer ${
                      isAdded
                        ? 'bg-[#C6A15B] text-[#1F1E1C]'
                        : 'bg-[#1F1E1C] text-white hover:bg-[#34312D]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 text-[#C6A15B]" />
                        <span>Add to Bag — ${dress.price}</span>
                      </>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Video Releases (Velvet 3-Piece Suit & Afghani Rings) */}
      <section id="velvet-and-rings" className="bg-[#FAF8F4] border-b border-[rgba(31,30,28,0.08)] py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534]">
              Studio Reels
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C]">
              Velvet Collection &amp; Afghani Rings
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {FEATURED_RELEASES.map((release) => {
              const activeVariant =
                selectedVariants[release.id] || release.variants[0];
              const isAdded = addedId === release.id;

              return (
                <article
                  key={release.id}
                  className="bg-white border border-[rgba(31,30,28,0.1)] rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-8"
                >
                  <div className="space-y-6">
                    <PortraitVideoFrame
                      videoSrc={release.videoSrc}
                      posterSrc={release.image}
                      title={release.name}
                      autoPlayMuted={true}
                      showNativeControls={true}
                      maxWidthClass="max-w-[330px] sm:max-w-[360px]"
                    />

                    <div className="space-y-3 pt-2">
                      <p className="text-xs text-[#5C5852]">
                        <span>{release.category}</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#C6A15B]">
                          ·
                        </span>
                        <span>{release.tag}</span>
                      </p>

                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#1F1E1C] leading-snug">
                          {release.name}
                        </h3>
                        <span className="text-xl font-medium tabular-nums text-[#1F1E1C] shrink-0">
                          ${release.price}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-[#5C5852]">
                        {release.description}
                      </p>

                      <p className="text-xs text-[#5C5852]">{release.material}</p>

                      <div className="pt-2 space-y-2">
                        <span className="block text-xs font-medium text-[#1F1E1C]">
                          Select Option
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {release.variants.map((variant) => {
                            const selected = activeVariant === variant;
                            return (
                              <button
                                key={variant}
                                type="button"
                                onClick={() =>
                                  handleSelectVariant(release.id, variant)
                                }
                                className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                                  selected
                                    ? 'border-[#1F1E1C] bg-[#1F1E1C] text-white'
                                    : 'border-[rgba(31,30,28,0.16)] bg-white text-[#1F1E1C] hover:border-[#C6A15B]'
                                }`}
                              >
                                {variant}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddItem(release)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-sm font-medium transition-colors cursor-pointer ${
                      isAdded
                        ? 'bg-[#C6A15B] text-[#1F1E1C]'
                        : 'bg-[#1F1E1C] text-white hover:bg-[#34312D]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 text-[#C6A15B]" />
                        <span>Add to Bag — ${release.price}</span>
                      </>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Jewelry Collection Grid */}
      <ShopSection
        onAddToCart={onAddToCart}
        onInspectProduct={onInspectProduct}
      />
    </div>
  );
}
