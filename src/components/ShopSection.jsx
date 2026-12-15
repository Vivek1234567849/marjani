import { useState } from 'react';
import { Check, Eye, Plus } from 'lucide-react';
import { PRODUCTS } from '../data/products';

const CATEGORIES = ['All', 'Necklaces', 'Earrings', 'Bracelets', 'Rings'];

export default function ShopSection({ onAddToCart, onInspectProduct }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const visibleProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  const handleQuickAdd = (product) => {
    onAddToCart(product, product.variants[0]);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1400);
  };

  return (
    <section id="jewelry-collection" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[rgba(31,30,28,0.08)]">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534]">
              Jewelry Collection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1E1C] text-balance">
              Signature Fine Adornment
            </h2>
            <p className="text-sm sm:text-base text-[#5C5852]">
              Sample studio jewelry pieces complementing our Velvet Suits and Afghani Rings.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter jewelry by category"
            className="flex flex-wrap items-center gap-1.5 bg-[#FAF8F4] p-1 rounded-sm border border-[rgba(31,30,28,0.08)] self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] ${
                    active
                      ? 'bg-[#1F1E1C] text-white'
                      : 'text-[#5C5852] hover:text-[#1F1E1C]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {visibleProducts.map((product) => {
            const isAdded = recentlyAddedId === product.id;
            const imgBroken = Boolean(failedImages[product.id]);

            return (
              <article
                key={product.id}
                className="marjani-product-card group flex flex-col justify-between bg-[#FAF8F4] border border-[rgba(31,30,28,0.08)] rounded-sm overflow-hidden"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EDE4]">
                    {!imgBroken ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [product.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover block"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-6 text-center bg-[#F2EDE4]">
                        <span className="font-display text-xl text-[#1F1E1C]">
                          {product.name}
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      aria-label={`Quick view ${product.name}`}
                      className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-white/92 text-[#1F1E1C] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 hover:bg-white focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] cursor-pointer"
                    >
                      <Eye className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>

                  <div className="p-5 pb-4 space-y-2">
                    <p className="text-xs text-[#5C5852]">
                      <span>{product.category}</span>
                      <span aria-hidden="true" className="mx-1.5 text-[#C6A15B]">
                        ·
                      </span>
                      <span>{product.tag}</span>
                    </p>

                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="text-left block w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] cursor-pointer"
                    >
                      <h3 className="font-display text-xl font-semibold text-[#1F1E1C] leading-snug group-hover:text-[#967534] transition-colors">
                        {product.name}
                      </h3>
                    </button>

                    <p className="text-xs text-[#5C5852] truncate">
                      {product.material}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3 border-t border-[rgba(31,30,28,0.06)]">
                  <span className="text-base font-medium tabular-nums text-[#1F1E1C]">
                    ${product.price}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleQuickAdd(product)}
                    className={`inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] ${
                      isAdded
                        ? 'bg-[#C6A15B] text-[#1F1E1C]'
                        : 'bg-[#1F1E1C] text-white hover:bg-[#34312D]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={2} />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5 text-[#C6A15B]" strokeWidth={2} />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
