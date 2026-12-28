import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Ruler, Search, X } from 'lucide-react';
import {
  APPAREL_PRODUCTS,
  BRAND,
  FEATURED_RELEASES,
  OCCASION_FILTERS,
  PRODUCTS,
} from '../data/products';
import BoutiqueProductCard from '../components/BoutiqueProductCard';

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
  const [activeOccasion, setActiveOccasion] = useState(OCCASION_FILTERS[0]);
  const [searchQuery, setSearchQuery] = useState('');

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

  const matchesFilter = (item) => {
    const catMatch =
      activeCategory === 'All' || item.category === activeCategory;
    if (!catMatch) return false;
    const occasionMatch =
      activeOccasion === 'All Occasions' || item.occasion === activeOccasion;
    if (!occasionMatch) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.material.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  };

  const apparelReleaseItems = FEATURED_RELEASES.filter((item) =>
    ['Traditional Dresses', 'Velvet Suits', 'Co-ord Sets'].includes(item.category)
  );
  const jewelryReleaseItems = FEATURED_RELEASES.filter(
    (item) =>
      !['Traditional Dresses', 'Velvet Suits', 'Co-ord Sets'].includes(
        item.category
      )
  );

  const filteredApparel = [...apparelReleaseItems, ...APPAREL_PRODUCTS].filter(
    matchesFilter
  );
  const filteredJewelry = [...jewelryReleaseItems, ...PRODUCTS].filter(
    matchesFilter
  );
  const totalResults = filteredApparel.length + filteredJewelry.length;

  return (
    <div className="marjani-page-enter">
      {/* Boutique Shop Page Header */}
      <section className="bg-[#FAF8F4] dark:bg-[#111718] border-b border-[rgba(31,30,28,0.08)] dark:border-white/10 py-12 sm:py-16 transition-colors">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534] dark:text-[#E6CB93]">
                Shop at {BRAND.name} · {BRAND.location}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4] text-balance">
                Boutique Catalog
              </h1>
              <p className="text-sm sm:text-base text-[#5C5852] dark:text-[#B7B0A4] max-w-2xl">
                Explore traditional Afghani dresses, Velvet 3-Piece Suits, co-ord sets, handmade Afghani rings, and heritage jewelry.
              </p>
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenSizeGuide}
              className="inline-flex items-center gap-2 rounded-sm border border-[rgba(31,30,28,0.18)] dark:border-white/18 bg-white dark:bg-[#141A1B] px-4 py-2.5 text-xs font-medium text-[#1F1E1C] dark:text-[#FAF8F4] hover:border-[#C6A15B] transition-colors self-start lg:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Ruler className="h-3.5 w-3.5 text-[#967534] dark:text-[#E6CB93]" />
              <span>Size Guide</span>
            </motion.button>
          </div>

          {/* Search & Category Tabs Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 border-t border-[rgba(31,30,28,0.08)] dark:border-white/10">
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
                        ? 'bg-[#233D3D] dark:bg-[#C6A15B] text-white dark:text-[#141311]'
                        : 'bg-white dark:bg-[#141A1B] text-[#5C5852] dark:text-[#B7B0A4] border border-[rgba(31,30,28,0.12)] dark:border-white/12 hover:border-[#C6A15B] hover:text-[#1F1E1C] dark:hover:text-[#FAF8F4]'
                    }`}
                  >
                    {category}
                  </motion.button>
                );
              })}
            </div>

            <div className="relative w-full md:w-64 shrink-0">
              <Search
                className="h-3.5 w-3.5 text-[#5C5852] dark:text-[#B7B0A4] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dresses, velvet, rings..."
                aria-label="Search Marjani products"
                className="w-full rounded-sm border border-[rgba(31,30,28,0.16)] dark:border-white/15 bg-white dark:bg-[#141A1B] pl-9 pr-8 py-2 text-xs text-[#1F1E1C] dark:text-[#FAF8F4] placeholder:text-[#8E8980] focus:border-[#C6A15B] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5C5852] dark:text-[#B7B0A4] hover:text-[#1F1E1C] dark:hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Occasion Filter Strip */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#967534] dark:text-[#E6CB93] mr-1">
              Occasion:
            </span>
            <div
              role="tablist"
              aria-label="Filter shop by occasion"
              className="flex flex-wrap items-center gap-1.5"
            >
              {OCCASION_FILTERS.map((occasion) => {
                const active = activeOccasion === occasion;
                return (
                  <button
                    key={occasion}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveOccasion(occasion)}
                    className={`px-3 py-1.5 text-[11px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#C6A15B]/20 dark:bg-[#C6A15B]/25 text-[#1F1E1C] dark:text-[#FAF8F4] border border-[#C6A15B]'
                        : 'bg-white/70 dark:bg-[#141A1B] text-[#5C5852] dark:text-[#B7B0A4] border border-[rgba(31,30,28,0.1)] dark:border-white/12 hover:border-[#C6A15B]/60 hover:text-[#1F1E1C] dark:hover:text-[#FAF8F4]'
                    }`}
                  >
                    {occasion}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {totalResults === 0 && (
        <section className="bg-white dark:bg-[#0C0F10] py-20 text-center">
          <div className="mx-auto max-w-md px-4 space-y-4">
            <h2 className="font-display text-3xl text-[#1F1E1C] dark:text-[#FAF8F4]">
              No matching pieces found
            </h2>
            <p className="text-sm text-[#5C5852] dark:text-[#B7B0A4]">
              Try clearing your search or switching back to all collections.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveOccasion('All Occasions');
                handleCategoryChange('All');
              }}
              className="rounded-sm bg-[#233D3D] dark:bg-[#C6A15B] px-6 py-2.5 text-xs font-medium text-white dark:text-[#141311] cursor-pointer"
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
          className="bg-white dark:bg-[#0C0F10] border-b border-[rgba(31,30,28,0.08)] dark:border-white/10 py-14 sm:py-16 transition-colors"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534] dark:text-[#E6CB93]">
                  Apparel &amp; Couture
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4]">
                  Dresses, Velvet Suits &amp; Co-ords
                </h2>
              </div>

              <button
                type="button"
                onClick={onOpenSizeGuide}
                className="text-xs font-medium text-[#967534] dark:text-[#E6CB93] hover:text-[#1F1E1C] dark:hover:text-white underline underline-offset-4 cursor-pointer self-start sm:self-auto"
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

      {/* Afghani Rings & Handcrafted Earrings Grid */}
      {filteredJewelry.length > 0 && (
        <section id="jewelry-collection" className="bg-[#FAF8F4] dark:bg-[#111718] py-16 sm:py-20 transition-colors">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534] dark:text-[#E6CB93]">
                Fine Adornment
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4]">
                Afghani Rings &amp; Filigree Earrings
              </h2>
              <p className="text-sm sm:text-base text-[#5C5852] dark:text-[#B7B0A4]">
                Handcrafted ghungroo statement rings, floral enamel pieces, and stone filigree drop earrings. Click any piece to view full details &amp; video.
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
