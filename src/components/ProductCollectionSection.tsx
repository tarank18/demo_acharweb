import { useMemo, useState } from 'react';
import { Eye, MessageCircle } from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type Product,
  type ProductCategory,
} from '../data/products';
import { buildProductOrderWhatsAppUrl, formatInr } from '../config/brand';
import { ChilliIcon, ResilientImage } from './BrandGraphics';

interface ProductCollectionSectionProps {
  onSelectProduct: (product: Product) => void;
}

export function ProductCollectionSection({ onSelectProduct }: ProductCollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') {
      return PRODUCTS;
    }
    return PRODUCTS.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="our-achaar" className="bg-[#F2E8D5] py-16 sm:py-24 border-b border-[#173D2D]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Category Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#173D2D]/15">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block text-[11px] font-bold tracking-[0.2em] uppercase text-[#B6382D]">
              SMALL-BATCH LINEUP
            </span>
            <h2 className="font-display font-black text-[clamp(2.15rem,4.2vw,3.5rem)] leading-[1.02] tracking-tight text-[#173D2D]">
              MEET YOUR NEW
              <br />
              <span className="text-[#B6382D] italic">FOOD CRUSHES.</span>
            </h2>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-2 p-1.5 bg-[#FAF6ED] border border-[#173D2D]/25 self-start lg:self-end"
            role="tablist"
            aria-label="Filter achaar by flavour category"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-bold tracking-[0.08em] uppercase transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6382D] ${
                    isActive
                      ? 'bg-[#173D2D] text-[#FAF6ED] shadow-[2px_2px_0px_0px_#B6382D]'
                      : 'text-[#173D2D]/80 hover:text-[#173D2D] hover:bg-[#F2E8D5]'
                  }`}
                >
                  {category === 'All' ? 'All Jars (4)' : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10">
          {filteredProducts.map((product) => {
            const defaultSize = product.sizes[0];
            const quickOrderUrl = buildProductOrderWhatsAppUrl({
              productName: product.name,
              size: defaultSize.size,
              quantity: 1,
              price: product.price,
            });

            return (
              <article
                key={product.id}
                className={`group relative flex flex-col justify-between border-2 border-[#173D2D] ${product.cardBgClass} shadow-[6px_6px_0px_0px_#173D2D] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#173D2D] transition-all duration-200`}
              >
                {/* Top Editorial Image Frame */}
                <div className="relative p-4 pb-0">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="block w-full text-left overflow-hidden border border-[#173D2D]/20 aspect-[4/3] bg-[#E8DCC4] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6382D]"
                    aria-label={`View details for ${product.name}`}
                  >
                    <ResilientImage
                      src={product.image}
                      alt={`${product.name} artisanal glass jar`}
                      fallbackTitle={product.name}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </button>

                  {/* Single Category Sticker */}
                  <div
                    className={`absolute top-7 left-7 px-3 py-1 border border-[#102C21] shadow-[2px_2px_0px_0px_#102C21] -rotate-2 ${product.tagBgClass} ${product.tagTextClass}`}
                  >
                    <span className="text-[11px] font-bold tracking-[0.14em] uppercase whitespace-nowrap">
                      {product.tag}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
                  <div className="space-y-3">
                    {/* Metadata row: unboxed text with subtle separators */}
                    <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#173D2D]/75">
                      <span className="uppercase tracking-[0.12em]">{product.category}</span>
                      <div className="flex items-center gap-1" aria-label={`Spice level ${product.spiceLevel} out of 5`}>
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <ChilliIcon
                            key={idx}
                            className={`w-3.5 h-3.5 ${
                              idx < product.spiceLevel ? 'opacity-100' : 'opacity-20'
                            }`}
                            color="#B6382D"
                            stemColor="#173D2D"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Title + Price Baseline */}
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl sm:text-[1.75rem] font-black tracking-tight text-[#173D2D] leading-tight">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:text-[#B6382D] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>
                      <div className="text-right shrink-0">
                        <span className="font-mono text-xl font-bold text-[#173D2D] tabular-nums">
                          {formatInr(product.price)}
                        </span>
                        <span className="block text-[11px] font-medium text-[#173D2D]/65 tabular-nums">
                          250g jar
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-[#173D2D]/85 leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#173D2D]/15">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-transparent text-[#173D2D] border-2 border-[#173D2D] text-xs font-bold tracking-[0.1em] uppercase hover:bg-[#173D2D] hover:text-[#FAF6ED] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173D2D]"
                    >
                      <Eye className="w-4 h-4 shrink-0" />
                      <span>VIEW PRODUCT</span>
                    </button>

                    <a
                      href={quickOrderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#B6382D] text-[#FAF6ED] border-2 border-[#102C21] text-xs font-bold tracking-[0.1em] uppercase hover:bg-[#9E2E24] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6382D]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>ORDER ON WHATSAPP</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
