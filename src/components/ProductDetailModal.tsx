import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, X, PackageCheck } from 'lucide-react';
import type { JarSize, Product } from '../data/products';
import { buildProductOrderWhatsAppUrl, formatInr } from '../config/brand';
import { ChilliIcon, ResilientImage } from './BrandGraphics';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<JarSize>('250g');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  // Reset modal selections whenever a new product opens
  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]?.size ?? '250g');
      setQuantity(1);
      setActiveImageIndex(0);
    }
  }, [product]);

  // Escape key & scroll lock handling
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeSizeOption =
    product.sizes.find((option) => option.size === selectedSize) ?? product.sizes[0];
  const unitPrice = activeSizeOption.price;
  const totalPrice = unitPrice * quantity;
  const activeGalleryItem = product.gallery[activeImageIndex] ?? product.gallery[0];

  const whatsappOrderUrl = buildProductOrderWhatsAppUrl({
    productName: product.name,
    size: activeSizeOption.size,
    quantity,
    price: unitPrice,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#102C21]/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FAF6ED] border-2 border-[#173D2D] shadow-[10px_10px_0px_0px_#102C21] my-auto overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Utility Bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#F2E8D5] border-b border-[#173D2D]/20 shrink-0">
          <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#173D2D]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#B6382D]">{product.tag}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 border border-[#173D2D]/30 bg-[#FAF6ED] text-[#173D2D] hover:bg-[#173D2D] hover:text-[#FAF6ED] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6382D]"
            aria-label="Close product details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body: Scrollable 2-Column Editorial Detail Layout */}
        <div className="overflow-y-auto p-5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Product Image Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[4/3] overflow-hidden border-2 border-[#173D2D] bg-[#E8DCC4]">
                <ResilientImage
                  src={activeGalleryItem.src}
                  alt={activeGalleryItem.alt}
                  fallbackTitle={product.name}
                  loading="eager"
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    activeGalleryItem.objectPosition ?? 'object-center'
                  } ${activeGalleryItem.scaleClass ?? 'scale-100'}`}
                />
              </div>

              {/* Gallery Thumbnails */}
              <div className="grid grid-cols-3 gap-3">
                {product.gallery.map((item, index) => {
                  const isSelected = index === activeImageIndex;
                  return (
                    <button
                      key={`${product.id}-thumb-${index}`}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      className={`aspect-[4/3] overflow-hidden border-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6382D] ${
                        isSelected
                          ? 'border-[#B6382D] shadow-[2px_2px_0px_0px_#B6382D]'
                          : 'border-[#173D2D]/25 opacity-75 hover:opacity-100'
                      }`}
                      aria-label={`View gallery image ${index + 1} for ${product.name}`}
                    >
                      <ResilientImage
                        src={item.src}
                        alt={item.alt}
                        fallbackTitle={product.name}
                        className={`w-full h-full object-cover ${
                          item.objectPosition ?? 'object-center'
                        } ${item.scaleClass ?? 'scale-100'}`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Flavour & Pairing Strip */}
              <div className="pt-2 border-t border-[#173D2D]/15 space-y-3">
                <div>
                  <h4 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#173D2D]/70 mb-1.5">
                    BEST PAIRED WITH
                  </h4>
                  <p className="text-sm font-medium text-[#173D2D]">
                    {product.pairings.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Contiguous Purchase & Specification Module */}
            <div className="lg:col-span-6 space-y-6">
              {/* Title & Dynamic Price */}
              <div className="space-y-2 pb-5 border-b border-[#173D2D]/15">
                <h2
                  id="pdp-product-title"
                  className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#173D2D] leading-[1.05]"
                >
                  {product.name}
                </h2>
                <div className="flex items-baseline gap-3 pt-1">
                  <span className="font-mono text-2xl sm:text-3xl font-bold text-[#B6382D] tabular-nums">
                    {formatInr(totalPrice)}
                  </span>
                  {quantity > 1 && (
                    <span className="text-xs font-medium text-[#173D2D]/70 tabular-nums">
                      ({formatInr(unitPrice)} × {quantity} jars)
                    </span>
                  )}
                  <span className="text-xs font-medium text-[#173D2D]/70">
                    · {activeSizeOption.servingsNote}
                  </span>
                </div>
              </div>

              {/* Detailed Description */}
              <p className="text-sm sm:text-base text-[#173D2D]/85 leading-relaxed">
                {product.longDescription}
              </p>

              {/* Spice Level Meter */}
              <div className="flex items-center justify-between gap-4 py-3 px-4 bg-[#F2E8D5] border border-[#173D2D]/20">
                <div>
                  <span className="block text-[11px] font-bold tracking-[0.14em] uppercase text-[#173D2D]/70">
                    SPICE LEVEL
                  </span>
                  <span className="text-sm font-bold text-[#173D2D]">{product.spiceLabel}</span>
                </div>
                <div className="flex items-center gap-1" aria-label={`Spice level ${product.spiceLevel} out of 5`}>
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <ChilliIcon
                      key={idx}
                      className={`w-5 h-5 ${idx < product.spiceLevel ? 'opacity-100' : 'opacity-20'}`}
                      color="#B6382D"
                      stemColor="#173D2D"
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection & Quantity Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Size Selection */}
                <div className="space-y-2">
                  <span className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[#173D2D]">
                    SELECT JAR SIZE
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {product.sizes.map((option) => {
                      const isSelected = option.size === selectedSize;
                      return (
                        <button
                          key={option.size}
                          type="button"
                          onClick={() => setSelectedSize(option.size)}
                          className={`py-2.5 px-3 border-2 text-center transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6382D] ${
                            isSelected
                              ? 'bg-[#173D2D] text-[#FAF6ED] border-[#173D2D] shadow-[2px_2px_0px_0px_#B6382D]'
                              : 'bg-[#FAF6ED] text-[#173D2D] border-[#173D2D]/30 hover:border-[#173D2D]'
                          }`}
                        >
                          <span className="block text-sm font-bold tabular-nums">{option.size}</span>
                          <span className="block text-[11px] opacity-80 tabular-nums">
                            {formatInr(option.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity Selector */}
                <div className="space-y-2">
                  <span className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[#173D2D]">
                    QUANTITY
                  </span>
                  <div className="inline-flex items-center border-2 border-[#173D2D] bg-[#FAF6ED] h-[54px] w-full justify-between px-2">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      className="w-10 h-10 inline-flex items-center justify-center text-[#173D2D] hover:bg-[#F2E8D5] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-mono text-base font-bold text-[#173D2D] tabular-nums px-4">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      className="w-10 h-10 inline-flex items-center justify-center text-[#173D2D] hover:bg-[#F2E8D5] transition-colors cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Primary WhatsApp Order Button */}
              <div className="space-y-2">
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full py-4 px-6 bg-[#B6382D] text-[#FAF6ED] border-2 border-[#102C21] shadow-[4px_4px_0px_0px_#102C21] text-sm font-bold tracking-[0.12em] uppercase hover:bg-[#9E2E24] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173D2D]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>ORDER ON WHATSAPP · {formatInr(totalPrice)}</span>
                </a>
                <p className="text-[11px] text-center text-[#173D2D]/70">
                  Direct order via WhatsApp — no online checkout or account required.
                </p>
              </div>

              {/* Ingredients & Storage Info */}
              <div className="space-y-4 pt-4 border-t border-[#173D2D]/15 text-sm">
                <div>
                  <h4 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#173D2D] mb-1.5">
                    INGREDIENTS
                  </h4>
                  <p className="text-[#173D2D]/85 leading-relaxed">
                    {product.ingredients.join(', ')}.
                  </p>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 bg-[#F2E8D5]/70 border border-[#173D2D]/15">
                  <PackageCheck className="w-4 h-4 text-[#173D2D] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#173D2D]">
                      STORAGE INFORMATION
                    </h4>
                    <p className="text-xs sm:text-sm text-[#173D2D]/80 mt-0.5 leading-relaxed">
                      {product.storageInfo}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
