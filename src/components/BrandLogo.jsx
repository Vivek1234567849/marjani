import { BRAND, MEDIA_ASSETS } from '../data/products';

export default function BrandLogo({ size = 'md', variant = 'lockup' }) {
  if (variant === 'emblem') {
    const sizeClasses =
      size === 'xl'
        ? 'h-40 sm:h-48'
        : size === 'lg'
          ? 'h-28 sm:h-32'
          : 'h-16';
    return (
      <img
        src={MEDIA_ASSETS.logoUrl}
        alt={`${BRAND.name} — ${BRAND.tagline}`}
        referrerPolicy="no-referrer"
        className={`${sizeClasses} w-auto object-contain rounded-sm border border-[rgba(198,161,91,0.3)] shadow-sm block`}
      />
    );
  }

  const thumbHeight = size === 'lg' ? 'h-12' : 'h-10';
  const wordSize = size === 'lg' ? 'text-3xl' : 'text-2xl';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none">
      <img
        src={MEDIA_ASSETS.logoUrl}
        alt={`${BRAND.name} emblem`}
        referrerPolicy="no-referrer"
        className={`${thumbHeight} w-auto object-contain rounded-[3px] border border-[rgba(198,161,91,0.35)] block shrink-0`}
      />
      <span
        className={`font-display ${wordSize} font-semibold tracking-[0.06em] text-[#1F1E1C] dark:text-[#F5F1E8] leading-none transition-colors`}
      >
        {BRAND.name}
      </span>
    </span>
  );
}
