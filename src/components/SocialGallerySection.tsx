import { Instagram, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { PRODUCTS, type Product } from '../data/products';
import { ChilliIcon, ResilientImage } from './BrandGraphics';

interface SocialGallerySectionProps {
  onSelectProduct: (product: Product) => void;
}

interface SocialTile {
  id: string;
  src: string;
  alt: string;
  caption: string;
  sticker: string;
  stickerBg: string;
  stickerText: string;
  objectPosition?: string;
  productSlug?: string;
}

const SOCIAL_TILES: SocialTile[] = [
  {
    id: 'tile-1',
    src: '/src/assets/images/hero_mango_achaar_1797324783908.jpg',
    alt: 'Open jar of raw mango pickle in golden sunlight with spices',
    caption: 'Raw mango season hits different.',
    sticker: 'AAM ACHAAR',
    stickerBg: 'bg-[#E7B95B]',
    stickerText: 'text-[#173D2D]',
    productSlug: 'classic-aam-achaar',
  },
  {
    id: 'tile-2',
    src: '/src/assets/images/product_lal_mirch_achaar_1797324786161.jpg',
    alt: 'Stuffed red chilli pickle glistening in spiced mustard oil',
    caption: 'Zero chill. Only Lal Mirch.',
    sticker: 'SPICE ALERT',
    stickerBg: 'bg-[#B6382D]',
    stickerText: 'text-[#FAF6ED]',
    productSlug: 'lal-mirch-achaar',
  },
  {
    id: 'tile-3',
    src: '/src/assets/images/product_nimbu_achaar_1797324786661.jpg',
    alt: 'Tangy lemon pickle jar with fresh cut yellow lime and carom seeds',
    caption: 'Khichdi’s eternal soulmate.',
    sticker: 'TANGY LOVE',
    stickerBg: 'bg-[#173D2D]',
    stickerText: 'text-[#FAF6ED]',
    productSlug: 'nimbu-achaar',
  },
  {
    id: 'tile-4',
    src: '/src/assets/images/product_garlic_achaar_1797324787412.jpg',
    alt: 'Spiced whole garlic cloves in crimson masala oil',
    caption: 'Garlic lovers, assemble.',
    sticker: 'CULT FAV',
    stickerBg: 'bg-[#E7B95B]',
    stickerText: 'text-[#173D2D]',
    productSlug: 'garlic-achaar',
  },
  {
    id: 'tile-5',
    src: '/src/assets/images/story_indian_kitchen_1797324787756.jpg',
    alt: 'Sun-curing pickle jars on a sunny kitchen windowsill',
    caption: 'Morning sunlight on the windowsill.',
    sticker: 'KITCHEN DIARIES',
    stickerBg: 'bg-[#FAF6ED]',
    stickerText: 'text-[#173D2D]',
  },
  {
    id: 'tile-6',
    src: '/src/assets/images/product_aam_achaar_1797324784596.jpg',
    alt: 'Ceramic tasting spoon with Classic Aam Achaar on travertine',
    caption: 'One spoon is never enough.',
    sticker: 'DESI DRAMA',
    stickerBg: 'bg-[#B6382D]',
    stickerText: 'text-[#FAF6ED]',
    productSlug: 'classic-aam-achaar',
  },
];

export function SocialGallerySection({ onSelectProduct }: SocialGallerySectionProps) {
  const handleTileClick = (tile: SocialTile) => {
    if (tile.productSlug) {
      const matched = PRODUCTS.find((p) => p.slug === tile.productSlug);
      if (matched) {
        onSelectProduct(matched);
        return;
      }
    }
    window.open(BRAND_CONFIG.instagramUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="bg-[#F2E8D5] bg-spice-dots py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#B6382D]">
              <ChilliIcon className="w-4 h-4" color="#B6382D" stemColor="#173D2D" />
              <span>{BRAND_CONFIG.instagramHandle}</span>
            </div>
            <h2 className="font-display font-black text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.02] tracking-tight text-[#173D2D]">
              SPREAD THE
              <br />
              <span className="text-[#B6382D] italic">ACHAAR LOVE.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="text-sm text-[#173D2D]/80 max-w-xs">
              Tag your paratha plates, hostel tiffins, and late-night snack upgrades with{' '}
              <span className="font-bold text-[#173D2D]">{BRAND_CONFIG.instagramHandle}</span>.
            </p>
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#173D2D] text-[#FAF6ED] text-xs font-bold tracking-[0.12em] uppercase border border-[#102C21] shadow-[3px_3px_0px_0px_#E7B95B] hover:bg-[#B6382D] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173D2D]"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              <span>FOLLOW US</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>

        {/* 6-Tile Instagram-Style Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {SOCIAL_TILES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => handleTileClick(tile)}
              className="group relative aspect-square overflow-hidden border-2 border-[#173D2D] bg-[#FAF6ED] shadow-[4px_4px_0px_0px_#173D2D] hover:-translate-y-1 transition-all duration-200 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6382D]"
              aria-label={`${tile.caption} — ${tile.productSlug ? 'View product details' : 'Visit @achaarsocial on Instagram'}`}
            >
              <ResilientImage
                src={tile.src}
                alt={tile.alt}
                fallbackTitle={tile.sticker}
                className={`w-full h-full object-cover ${
                  tile.objectPosition ?? 'object-center'
                } group-hover:scale-105 transition-transform duration-300`}
              />

              {/* Playful Corner Graphic Sticker */}
              <span
                className={`absolute top-3 left-3 px-2.5 py-1 border border-[#102C21] text-[10px] font-bold tracking-[0.14em] uppercase -rotate-2 shadow-[2px_2px_0px_0px_#102C21] ${tile.stickerBg} ${tile.stickerText}`}
              >
                {tile.sticker}
              </span>

              {/* Measured Contrast Scrim Caption */}
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-[#102C21]/90 via-[#102C21]/55 to-transparent flex items-end justify-between gap-2">
                <p className="text-xs sm:text-sm font-medium text-[#FAF6ED] leading-snug">
                  {tile.caption}
                </p>
                <ArrowUpRight className="w-4 h-4 text-[#E7B95B] shrink-0 opacity-85 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
