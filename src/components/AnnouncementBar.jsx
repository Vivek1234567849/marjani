import { useState } from 'react';
import { X } from 'lucide-react';
import { BRAND } from '../data/products';

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-[#1B3030] text-[#FAF8F4] border-b border-[rgba(198,161,91,0.28)]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-[11px] tracking-[0.08em]">
        <span className="hidden sm:inline text-[#E4C78D] whitespace-nowrap">
          {BRAND.location}
        </span>

        <p className="truncate text-center flex-1 font-medium">
          Made for Every Beautiful You · Free Insured Shipping Over $200 CAD ·{' '}
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 decoration-[#C6A15B] hover:text-[#E4C78D] transition-colors"
          >
            WhatsApp {BRAND.whatsappDisplay}
          </a>
        </p>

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
  );
}
