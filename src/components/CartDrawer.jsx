import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { BRAND, PROMO_OFFER } from '../data/products';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  promoCode,
  onApplyPromo,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    setPromoInput(promoCode || '');
  }, [promoCode]);

  useEffect(() => {
    if (!isOpen) {
      setOrderPlaced(false);
      setPromoError('');
      return;
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const hasDiscount = promoCode === PROMO_OFFER.code;
  const discountAmount = hasDiscount
    ? Math.round(subtotal * (PROMO_OFFER.discountPercent / 100) * 100) / 100
    : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const freeShippingThreshold = 200;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - finalTotal);

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromo('');
      setPromoError('');
      return;
    }
    if (cleaned === PROMO_OFFER.code) {
      onApplyPromo(PROMO_OFFER.code);
      setPromoError('');
    } else {
      setPromoError(`Try code ${PROMO_OFFER.code} for 10% off.`);
    }
  };

  const buildWhatsAppOrderUrl = () => {
    const lines = items.map((item) => {
      const noteText = item.customNote ? ` [Measurements: ${item.customNote}]` : '';
      return `• ${item.name} (${item.variant})${noteText} × ${item.quantity} — $${item.price * item.quantity} ${BRAND.currency}`;
    });
    const discountLine = hasDiscount
      ? `\nPromo (${PROMO_OFFER.code} - 10% Off): -$${discountAmount.toFixed(2)} ${BRAND.currency}`
      : '';
    const message = `Hello Marjani! I would like to inquire/order:\n${lines.join('\n')}${discountLine}\nEstimated Total: $${finalTotal.toFixed(2)} ${BRAND.currency}`;
    return `${BRAND.whatsappUrl}?text=${encodeURIComponent(message)}`;
  };

  const handleCheckout = () => {
    setOrderPlaced(true);
    onClearCart();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="flex h-full w-full max-w-md flex-col bg-white border-l border-[rgba(31,30,28,0.12)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(31,30,28,0.08)]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#967534]" strokeWidth={1.75} />
                <h2 className="font-display text-2xl font-medium text-[#1F1E1C]">
                  Your Bag
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#5C5852] hover:bg-[#FAF8F4] hover:text-[#1F1E1C] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {orderPlaced ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
                >
                  <CheckCircle2 className="h-10 w-10 text-[#967534]" strokeWidth={1.5} />
                  <h3 className="font-display text-2xl font-medium text-[#1F1E1C]">
                    Inquiry Recorded
                  </h3>
                  <p className="text-sm text-[#5C5852] max-w-xs leading-relaxed">
                    Thank you for shopping at Marjani ({BRAND.location}). To confirm availability right away, reach us on WhatsApp at {BRAND.whatsappDisplay}.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 rounded-sm bg-[#233D3D] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#1B3030] cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <p className="font-display text-2xl text-[#1F1E1C]">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-[#5C5852] max-w-xs">
                    Explore our Velvet 3-Piece Suits, traditional Afghani dresses, handmade rings, and signature jewelry.
                  </p>
                  <Link
                    to="/shop"
                    onClick={onClose}
                    className="rounded-sm border border-[rgba(31,30,28,0.18)] px-6 py-2.5 text-xs font-medium text-[#1F1E1C] hover:border-[#C6A15B] hover:bg-[#FAF8F4]"
                  >
                    Explore Shop
                  </Link>
                </div>
              ) : (
                <div className="space-y-5">
                  <p className="text-xs text-[#5C5852] pb-3 border-b border-[rgba(31,30,28,0.08)]">
                    {remainingForFreeShipping === 0
                      ? 'Complimentary insured shipping unlocked.'
                      : `Add $${remainingForFreeShipping.toFixed(0)} ${BRAND.currency} more for complimentary insured shipping.`}
                  </p>

                  <ul className="divide-y divide-[rgba(31,30,28,0.08)]">
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.li
                          layout
                          key={`${item.id}-${item.variant}-${item.customNote || ''}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 24 }}
                          transition={{ duration: 0.22 }}
                          className="py-4 flex gap-4"
                        >
                          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-sm bg-[#FAF8F4] border border-[rgba(31,30,28,0.08)]">
                            {item.videoSrc ? (
                              <video
                                src={item.videoSrc}
                                muted
                                playsInline
                                preload="metadata"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <img
                                src={item.image}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-contain bg-[#FAF8F4]"
                              />
                            )}
                          </div>

                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h3 className="font-display text-lg font-medium text-[#1F1E1C] leading-snug">
                                  {item.name}
                                </h3>
                                <p className="text-xs text-[#5C5852] mt-0.5">
                                  {item.variant}
                                </p>
                                {item.customNote && (
                                  <p className="text-[11px] text-[#967534] mt-0.5 break-words">
                                    Tailoring: {item.customNote}
                                  </p>
                                )}
                              </div>
                              <span className="text-sm font-medium tabular-nums text-[#1F1E1C] shrink-0">
                                ${item.price * item.quantity} {BRAND.currency}
                              </span>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                              <div className="inline-flex items-center border border-[rgba(31,30,28,0.16)] rounded-sm">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQty(
                                      item.id,
                                      item.variant,
                                      item.quantity - 1,
                                      item.customNote
                                    )
                                  }
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  className="h-7 w-7 inline-flex items-center justify-center text-[#1F1E1C] hover:bg-[#FAF8F4] cursor-pointer"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="w-8 text-center text-xs tabular-nums text-[#1F1E1C]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQty(
                                      item.id,
                                      item.variant,
                                      item.quantity + 1,
                                      item.customNote
                                    )
                                  }
                                  aria-label={`Increase quantity of ${item.name}`}
                                  className="h-7 w-7 inline-flex items-center justify-center text-[#1F1E1C] hover:bg-[#FAF8F4] cursor-pointer"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  onRemoveItem(item.id, item.variant, item.customNote)
                                }
                                aria-label={`Remove ${item.name}`}
                                className="inline-flex items-center gap-1 text-xs text-[#5C5852] hover:text-[#1F1E1C] cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>
              )}
            </div>

            {items.length > 0 && !orderPlaced && (
              <div className="border-t border-[rgba(31,30,28,0.08)] bg-[#FAF8F4] px-6 py-5 space-y-3">
                {/* Promo Code Input */}
                <form onSubmit={handlePromoSubmit} className="space-y-1.5">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="h-3.5 w-3.5 text-[#967534] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder={`Promo code (${PROMO_OFFER.code})`}
                        aria-label="Promo code"
                        className="w-full rounded-sm border border-[rgba(31,30,28,0.16)] bg-white pl-8 pr-3 py-2 text-xs text-[#1F1E1C] uppercase placeholder:normal-case placeholder:text-[#8E8980] focus:border-[#C6A15B] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="rounded-sm border border-[rgba(31,30,28,0.2)] bg-white px-3.5 py-2 text-xs font-medium text-[#1F1E1C] hover:border-[#C6A15B] cursor-pointer"
                    >
                      {hasDiscount ? 'Applied' : 'Apply'}
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-[11px] text-[#9F3A2F]">{promoError}</p>
                  )}
                </form>

                {hasDiscount && (
                  <div className="flex items-center justify-between text-xs text-[#233D3D] font-medium">
                    <span>Welcome Code ({PROMO_OFFER.code} · 10% Off)</span>
                    <span className="tabular-nums">
                      -${discountAmount.toFixed(2)} {BRAND.currency}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between text-sm pb-1">
                  <span className="text-[#5C5852]">Estimated Total</span>
                  <span className="text-lg font-medium tabular-nums text-[#1F1E1C]">
                    ${finalTotal.toFixed(2)} {BRAND.currency}
                  </span>
                </div>

                <a
                  href={buildWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#233D3D] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1B3030]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6A15B]" />
                  <span>Order via WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full rounded-sm border border-[rgba(31,30,28,0.18)] bg-white px-6 py-2.5 text-xs font-medium text-[#1F1E1C] transition-colors hover:border-[#C6A15B] cursor-pointer"
                >
                  Reserve Selection Locally
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
