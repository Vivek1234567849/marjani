import { useState } from 'react';
import { X } from 'lucide-react';
import { BRAND } from '../data/products';
import { useCurrency } from '../context/CurrencyContext';

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const { currency, setCurrency, formatPrice } = useCurrency();

  if (dismissed) return null;

  return (
    <div className="bg-[#1B3030] text-[#FAF8F4] border-b border-[rgba(198,161,91,0.28)]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3 text-[11px] tracking-[0.06em]">
        <span className="hidden md:inline text-[#E4C78D] whitespace-nowrap">
          {BRAND.location}
        </span>

        <p className="truncate text-center flex-1 font-medium">
          Made for Every Beautiful You · Free Shipping Over {formatPrice(200, false)} ·{' '}
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 decoration-[#C6A15B] hover:text-[#E4C78D] transition-colors"
          >
            WhatsApp {BRAND.whatsappDisplay}
          </a>
        </p>

        <div className="flex items-center gap-2 shrink-0">
          {/* CAD / USD Switcher */}
          <div
            role="group"
            aria-label="Select currency"
            className="inline-flex items-center rounded-sm border border-white/20 bg-white/5 p-0.5 text-[10px] font-semibold"
          >
            {['CAD', 'USD'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`px-1.5 py-0.5 rounded-[2px] transition-colors cursor-pointer ${
                  currency === code
                    ? 'bg-[#C6A15B] text-[#1F1E1C]'
                    : 'text-[#FAF8F4]/80 hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss announcement"
            className="inline-flex h-6 w-6 items-center justify-center text-[#FAF8F4]/75 hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
