import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [selectedVariant, setSelectedVariant] = useState(
    product?.variants?.[0] || ''
  );
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product?.variants?.length) {
      setSelectedVariant(product.variants[0]);
      setAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedVariant);
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
      onClose();
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-sm bg-white border border-[rgba(31,30,28,0.12)] shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-white/95 text-[#1F1E1C] border border-[rgba(31,30,28,0.12)] hover:bg-[#FAF8F4] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="bg-[#FAF8F4] aspect-[3/4] md:aspect-auto md:h-full flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain block max-h-[480px]"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs text-[#5C5852]">
              <span>{product.category}</span>
              <span aria-hidden="true" className="mx-1.5 text-[#C6A15B]">
                ·
              </span>
              <span>{product.tag}</span>
            </p>

            <h3
              id="product-modal-title"
              className="font-display text-2xl sm:text-3xl font-medium text-[#1F1E1C] leading-tight"
            >
              {product.name}
            </h3>

            <p className="text-xl font-medium tabular-nums text-[#1F1E1C]">
              ${product.price}
            </p>

            <p className="text-sm leading-relaxed text-[#5C5852]">
              {product.description}
            </p>

            <p className="text-xs text-[#5C5852] pt-1">
              Finish &amp; Material: <span className="text-[#1F1E1C]">{product.material}</span>
            </p>

            {product.variants?.length > 0 && (
              <div className="space-y-2 pt-2">
                <span className="block text-xs font-medium text-[#1F1E1C]">
                  Select Option
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const active = selectedVariant === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                          active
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
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#1F1E1C] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#34312D] cursor-pointer"
          >
            {added ? (
              <>
                <Check className="h-4 w-4 text-[#C6A15B]" />
                <span>Added to Bag</span>
              </>
            ) : (
              <span>Add to Bag — ${product.price}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
