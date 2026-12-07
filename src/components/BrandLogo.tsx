import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`inline-flex items-center justify-center rounded-xl overflow-hidden bg-[#000000] border border-[#d4af37]/30 shrink-0 ${
          compact ? 'w-9 h-9' : 'w-11 h-11'
        }`}
      >
        <img
          src={BRAND.logoUrl}
          alt={BRAND.fullPersianName}
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm' : 'text-base sm:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.fullPersianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.14em] mt-1 whitespace-nowrap ${
              isLightText ? 'text-[var(--brand-accent-light)]' : 'text-[var(--brand-primary)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
