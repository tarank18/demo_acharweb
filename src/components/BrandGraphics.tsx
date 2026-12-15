import { useState } from 'react';
import { Flame } from 'lucide-react';

export function ChilliIcon({
  className = 'w-5 h-5',
  color = '#B6382D',
  stemColor = '#173D2D',
}: {
  className?: string;
  color?: string;
  stemColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M21.5 6.5C22.2 4.3 24.1 3.1 26.2 3.5"
        stroke={stemColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M18.2 7.2C19.8 6.4 22.1 6.7 23.2 8.2C24.5 9.9 23.8 14.5 20.6 19.3C17.2 24.4 11.4 27.6 6.7 26.8C4.8 26.5 4.6 24.8 6.3 23.9C9.8 22.1 13.1 18.8 15.1 14.1C16.2 11.5 16.6 8.0 18.2 7.2Z"
        fill={color}
        stroke={stemColor}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 11.5C16.5 14.5 14.7 17.4 12.2 19.8"
        stroke="#FAF6ED"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

export function StarburstSticker({
  label,
  sublabel,
  className = '',
  bgColor = '#E7B95B',
  textColor = '#173D2D',
  borderColor = '#173D2D',
}: {
  label: string;
  sublabel?: string;
  className?: string;
  bgColor?: string;
  textColor?: string;
  borderColor?: string;
}) {
  return (
    <div
      className={`inline-flex flex-col items-center justify-center text-center select-none ${className}`}
      style={{ color: textColor }}
    >
      <div
        className="relative px-4 py-2.5 border-2 shadow-[3px_3px_0px_0px_rgba(16,44,33,0.9)]"
        style={{ backgroundColor: bgColor, borderColor }}
      >
        <span className="block text-[11px] font-bold tracking-[0.14em] uppercase leading-tight">
          {label}
        </span>
        {sublabel && (
          <span className="block text-[10px] font-medium tracking-[0.08em] uppercase mt-0.5 opacity-85">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}

export function SectionDivider({
  variant = 'light-to-dark',
}: {
  variant?: 'light-to-dark' | 'dark-to-light';
}) {
  const isLightToDark = variant === 'light-to-dark';
  return (
    <div
      className={`w-full py-3 px-4 border-y ${
        isLightToDark
          ? 'bg-[#E7B95B] border-[#173D2D] text-[#173D2D]'
          : 'bg-[#B6382D] border-[#102C21] text-[#FAF6ED]'
      } overflow-hidden`}
      aria-hidden="true"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 text-[11px] font-bold tracking-[0.18em] uppercase whitespace-nowrap overflow-hidden">
        <span className="flex items-center gap-2 shrink-0">
          <ChilliIcon
            className="w-4 h-4"
            color={isLightToDark ? '#B6382D' : '#E7B95B'}
            stemColor={isLightToDark ? '#173D2D' : '#FAF6ED'}
          />
          SUN-CURED IN SMALL BATCHES
        </span>
        <span className="hidden sm:inline shrink-0 opacity-60">✦</span>
        <span className="hidden sm:inline shrink-0">OLD-SCHOOL RECIPES · NEW-SCHOOL ATTITUDE</span>
        <span className="hidden md:inline shrink-0 opacity-60">✦</span>
        <span className="hidden md:flex items-center gap-2 shrink-0">
          REAL INGREDIENTS · BIG FLAVOUR ENERGY
          <ChilliIcon
            className="w-4 h-4"
            color={isLightToDark ? '#B6382D' : '#E7B95B'}
            stemColor={isLightToDark ? '#173D2D' : '#FAF6ED'}
          />
        </span>
      </div>
    </div>
  );
}

export function FeatureIllustration({ index }: { index: 1 | 2 | 3 }) {
  if (index === 1) {
    // Real Ingredients: Raw Mango, Garlic & Chilli sketch
    return (
      <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16" aria-hidden="true">
        <circle cx="40" cy="40" r="36" fill="#102C21" stroke="#E7B95B" strokeWidth="1.5" strokeDasharray="4 4" />
        <path
          d="M27 48C22 40 24 27 33 23C40 20 47 26 46 35C45 44 35 55 27 48Z"
          fill="#E7B95B"
          stroke="#FAF6ED"
          strokeWidth="1.6"
        />
        <path
          d="M44 52C49 54 57 48 58 39C59 33 55 30 52 33C49 36 48 44 43 48C41 49 41 51 44 52Z"
          fill="#B6382D"
          stroke="#FAF6ED"
          strokeWidth="1.6"
        />
        <circle cx="34" cy="31" r="2" fill="#173D2D" />
        <circle cx="54" cy="26" r="2.2" fill="#FAF6ED" />
      </svg>
    );
  }
  if (index === 2) {
    // Traditional Recipes: Mortar & Pestle / Heritage Jar sketch
    return (
      <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16" aria-hidden="true">
        <circle cx="40" cy="40" r="36" fill="#102C21" stroke="#E7B95B" strokeWidth="1.5" strokeDasharray="4 4" />
        <path
          d="M24 38H56C56 49 49 56 40 56C31 56 24 49 24 38Z"
          fill="#F2E8D5"
          stroke="#FAF6ED"
          strokeWidth="1.6"
        />
        <path d="M46 23L38 38" stroke="#E7B95B" strokeWidth="5" strokeLinecap="round" />
        <rect x="33" y="56" width="14" height="4" rx="1" fill="#E7B95B" />
        <circle cx="33" cy="34" r="2" fill="#B6382D" />
        <circle cx="45" cy="34" r="2" fill="#E7B95B" />
      </svg>
    );
  }
  // Big Flavour Energy: Spoon + Starburst
  return (
    <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16" aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="#102C21" stroke="#E7B95B" strokeWidth="1.5" strokeDasharray="4 4" />
      <path
        d="M40 16L43.5 25.5L53 22L48.5 31L58 34.5L48.5 38L53 47L43.5 43.5L40 53L36.5 43.5L27 47L31.5 38L22 34.5L31.5 31L27 22L36.5 25.5L40 16Z"
        fill="#B6382D"
        stroke="#FAF6ED"
        strokeWidth="1.4"
      />
      <circle cx="40" cy="34.5" r="5" fill="#E7B95B" />
      <path d="M40 53V64" stroke="#FAF6ED" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'ACHAAR SOCIAL.',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#173D2D] via-[#102C21] to-[#B6382D]/80 flex flex-col items-center justify-center p-6 text-center text-[#FAF6ED]"
        role="img"
        aria-label={alt}
      >
        <Flame className="w-8 h-8 text-[#E7B95B] mb-2" />
        <span className="font-display text-lg font-bold tracking-tight">{fallbackTitle}</span>
        <span className="text-xs text-[#F2E8D5]/80 mt-1">Handcrafted Indian Pickles</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
