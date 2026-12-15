import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, Plus, Ruler, Search, X } from 'lucide-react';
import {
  APPAREL_PRODUCTS,
  BRAND,
  FEATURED_RELEASES,
  PRODUCTS,
} from '../data/products';
import BoutiqueProductCard from '../components/BoutiqueProductCard';
import PortraitVideoFrame from '../components/PortraitVideoFrame';

const SHOP_CATEGORIES = [
  'All',
  'Traditional Dresses',
  'Velvet Suits',
  'Co-ord Sets',
  'Afghani Rings',
  'Fine Jewelry',
];

export default function ShopPage({
  onAddToCart,
  onInspectProduct,
  onOpenSizeGuide,
  wishlistIds = [],
  onToggleWishlist,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState(
    SHOP_CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVariants, setSelectedVariants] = useState(() => {
    const initial = {};
    FEATURED_RELEASES.forEach((item) => {
      initial[item.id] = item.variants[0];
    });
    return initial;
  });
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && SHOP_CATEGORIES.includes(paramCat)) {
      setActiveCategory(paramCat);
    } else if (!paramCat) {
      setActiveCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const handleSelectVariant = (productId, variant) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variant }));
  };

  const handleAddRelease = (item) => {
    const chosenVariant = selectedVariants[item.id] || item.variants[0];
    onAddToCart(item, chosenVariant);
    setAddedId(item.id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === item.id ? null : prev));
    }, 1400);
  };

  const matchesFilter = (item) => {
    const catMatch =
      activeCategory === 'All' || item.category === activeCategory;
    if (!catMatch) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.material.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  };

  const filteredApparel = APPAREL_PRODUCTS.filter(matchesFilter);
  const filteredReleases = FEATURED_RELEASES.filter(matchesFilter);
  const filteredJewelry = PRODUCTS.filter(matchesFilter);
  const totalResults =
    filteredApparel.length + filteredReleases.length + filteredJewelry.length;

  return (
    <div className="marjani-page-enter">
      {/* Boutique Shop Page Header */}
      <section className="bg-[#FAF8F4] border-b border-[rgba(31,30,28,0.08)] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534]">
                Shop at {BRAND.name} · {BRAND.location}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#1F1E1C] text-balance">
                Boutique Catalog
              </h1>
              <p className="text-sm sm:text-base text-[#5C5852] max-w-2xl">
                Explore traditional Afghani dresses, Velvet 3-Piece Suits, co-ord sets, handmade Afghani rings, and heritage jewelry.
              </p>
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenSizeGuide}
              className="inline-flex items-center gap-2 rounded-sm border border-[rgba(31,30,28,0.18)] bg-white px-4 py-2.5 text-xs font-medium text-[#1F1E1C] hover:border-[#C6A15B] transition-colors self-start lg:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Ruler className="h-3.5 w-3.5 text-[#967534]" />
              <span>Size Guide</span>
            </motion.button>
          </div>

          {/* Search & Category Tabs Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 border-t border-[rgba(31,30,28,0.08)]">
            <div
              role="tablist"
              aria-label="Filter shop by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {SHOP_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <motion.button
                    key={category}
                    type="button"
                    role="tab"
                    whileTap={{ scale: 0.97 }}
                    aria-selected={active}
                    onClick={() => handleCategoryChange(category)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#233D3D] text-white'
                        : 'bg-white text-[#5C5852] border border-[rgba(31,30,28,0.12)] hover:border-[#C6A15B] hover:text-[#1F1E1C]'
                    }`}
                  >
                    {category}
                  </motion.button>
                );
              })}
            </div>

            <div className="relative w-full md:w-64 shrink-0">
              <Search
                className="h-3.5 w-3.5 text-[#5C5852] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dresses, velvet, jhumkas..."
                aria-label="Search Marjani products"
                className="w-full rounded-sm border border-[rgba(31,30,28,0.16)] bg-white pl-9 pr-8 py-2 text-xs text-[#1F1E1C] placeholder:text-[#8E8980] focus:border-[#C6A15B] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5C5852] hover:text-[#1F1E1C] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {totalResults === 0 && (
        <section className="bg-white py-20 text-center">
          <div className="mx-auto max-w-md px-4 space-y-4">
            <h2 className="font-display text-3xl text-[#1F1E1C]">
              No matching pieces found
            </h2>
            <p className="text-sm text-[#5C5852]">
              Try clearing your search or switching back to all collections.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange('All');
              }}
              className="rounded-sm bg-[#233D3D] px-6 py-2.5 text-xs font-medium text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        </section>
      )}

      {/* Apparel & Couture Dresses Grid (6 pieces) */}
      {filteredApparel.length > 0 && (
        <section
          id="afghani-dresses"
          className="bg-white border-b border-[rgba(31,30,28,0.08)] py-14 sm:py-16"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534]">
                  Apparel &amp; Couture
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C]">
                  Dresses, Velvet Suits &amp; Co-ords
                </h2>
              </div>

              <button
                type="button"
                onClick={onOpenSizeGuide}
                className="text-xs font-medium text-[#967534] hover:text-[#1F1E1C] underline underline-offset-4 cursor-pointer self-start sm:self-auto"
              >
                View Apparel Size Chart
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredApparel.map((item, idx) => (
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
          </div>
        </section>
      )}

      {/* Featured Video Releases (Velvet 3-Piece Suit & Afghani Rings) */}
      {filteredReleases.length > 0 && (
        <section
          id="velvet-and-rings"
          className="bg-[#FAF8F4] border-b border-[rgba(31,30,28,0.08)] py-14 sm:py-16"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534]">
                Studio Reels
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C]">
                Velvet Pre-Orders &amp; Afghani Rings
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
              {filteredReleases.map((release, idx) => {
                const activeVariant =
                  selectedVariants[release.id] || release.variants[0];
                const isAdded = addedId === release.id;

                return (
                  <motion.article
                    key={release.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="bg-white border border-[rgba(31,30,28,0.1)] rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-8 transition-colors hover:border-[#C6A15B]/60"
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
                          <span className="text-lg font-medium tabular-nums text-[#1F1E1C] shrink-0">
                            ${release.price.toFixed(2)} {BRAND.currency}
                          </span>
                        </div>

                        <p className="text-sm leading-relaxed text-[#5C5852]">
                          {release.description}
                        </p>

                        <p className="text-xs text-[#5C5852]">
                          {release.material}
                        </p>

                        <div className="pt-2 space-y-2">
                          <span className="block text-xs font-medium text-[#1F1E1C]">
                            Shade / Size:{' '}
                            <span className="text-[#967534]">{activeVariant}</span>
                          </span>
                          <div className="flex flex-wrap items-center gap-2.5 pt-1">
                            {(release.swatches || []).map((swatch) => {
                              const selected = activeVariant === swatch.label;
                              return (
                                <motion.button
                                  key={swatch.label}
                                  type="button"
                                  whileHover={{ scale: 1.2 }}
                                  whileTap={{ scale: 0.92 }}
                                  title={swatch.label}
                                  aria-label={`Select ${swatch.label}`}
                                  onClick={() =>
                                    handleSelectVariant(release.id, swatch.label)
                                  }
                                  className={`h-6 w-6 rounded-full transition-shadow cursor-pointer ${
                                    selected
                                      ? 'ring-2 ring-[#233D3D] ring-offset-2'
                                      : 'border border-[rgba(31,30,28,0.25)]'
                                  }`}
                                  style={{ backgroundColor: swatch.color }}
                                />
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAddRelease(release)}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-sm font-medium transition-colors cursor-pointer ${
                        isAdded
                          ? 'bg-[#C6A15B] text-[#1F1E1C]'
                          : 'bg-[#233D3D] text-white hover:bg-[#1B3030]'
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
                          <span>
                            Add to Bag — ${release.price.toFixed(2)} {BRAND.currency}
                          </span>
                        </>
                      )}
                    </motion.button>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Heritage & Fine Jewelry Grid (6 pieces) */}
      {filteredJewelry.length > 0 && (
        <section id="jewelry-collection" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534]">
                Fine Adornment
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C]">
                Heritage Jhumkas, Chokers &amp; Gold Pieces
              </h2>
              <p className="text-sm sm:text-base text-[#5C5852]">
                Handcrafted bridal jhumkas, emerald choker sets, and everyday 18k gold vermeil accents.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredJewelry.map((product, idx) => (
                <BoutiqueProductCard
                  key={product.id}
                  item={product}
                  index={idx}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onInspectProduct={onInspectProduct}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
