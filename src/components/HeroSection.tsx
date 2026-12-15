import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { buildGeneralEnquiryWhatsAppUrl } from '../config/brand';
import { ChilliIcon, ResilientImage, StarburstSticker } from './BrandGraphics';

export function HeroSection() {
  const whatsappUrl = buildGeneralEnquiryWhatsAppUrl();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F2E8D5] bg-spice-dots pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Editorial Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 border border-[#173D2D] bg-[#FAF6ED] px-3 py-1.5 shadow-[2px_2px_0px_0px_#173D2D]">
              <ChilliIcon className="w-4 h-4 shrink-0" color="#B6382D" stemColor="#173D2D" />
              <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#173D2D]">
                HANDCRAFTED WITH LOVE
              </span>
            </div>

            <h1 className="font-display font-black text-[#173D2D] tracking-[-0.02em] leading-[0.96] text-[clamp(2.65rem,5.2vw,4.75rem)] max-w-xl">
              YOUR FOOD
              <br />
              NEEDS A
              <br />
              <span className="text-[#B6382D] italic pr-2">LITTLE MORE</span>
              <br />
              DRAMA.
            </h1>

            <p className="text-base sm:text-lg text-[#173D2D]/85 max-w-lg leading-relaxed font-medium">
              Bold Indian pickles. Real ingredients. Traditional recipes. Zero boring bites.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#our-achaar"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#173D2D] text-[#FAF6ED] text-xs sm:text-sm font-bold tracking-[0.12em] uppercase border border-[#102C21] shadow-[4px_4px_0px_0px_#B6382D] hover:bg-[#102C21] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6382D]"
              >
                <span>EXPLORE OUR ACHAAR</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FAF6ED] text-[#173D2D] text-xs sm:text-sm font-bold tracking-[0.12em] uppercase border-2 border-[#173D2D] hover:bg-[#E7B95B] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173D2D]"
              >
                <MessageCircle className="w-4 h-4 text-[#B6382D] shrink-0" />
                <span>ORDER ON WHATSAPP</span>
              </a>
            </div>

            {/* Playful Warning Sticker */}
            <div className="pt-3 flex items-center gap-4">
              <div className="-rotate-2 hover:rotate-0 transition-transform duration-200">
                <StarburstSticker
                  label="WARNING: EXTREMELY ADDICTIVE TASTE!"
                  sublabel="Old-school recipes · New-school attitude"
                  bgColor="#E7B95B"
                  textColor="#173D2D"
                  borderColor="#173D2D"
                />
              </div>
            </div>
          </div>

          {/* Right Side: Editorial Food Photography with Organic Composition & Floating Stamps */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Background Mustard Architectural Offset Block */}
              <div
                className="hidden sm:block absolute -top-4 -right-4 w-full h-full bg-[#E7B95B] border-2 border-[#173D2D] rounded-[28px]"
                aria-hidden="true"
              />

              {/* Main Hero Image Frame */}
              <div className="relative rounded-[28px] overflow-hidden border-2 border-[#173D2D] bg-[#FAF6ED] shadow-[8px_8px_0px_0px_#173D2D] aspect-[4/3]">
                <ResilientImage
                  src="/src/assets/images/hero_mango_achaar_1797324783908.jpg"
                  alt="Artisanal Indian raw mango pickle in an open glass jar surrounded by green mango slices, whole dried red chillies, mustard seeds, and traditional spices"
                  fallbackTitle="CLASSIC AAM ACHAAR"
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Floating Decorative Editorial Labels */}
              <div
                className="absolute -top-3 left-4 sm:-left-5 rotate-[-4deg] bg-[#B6382D] text-[#FAF6ED] px-3.5 py-1.5 border-2 border-[#102C21] shadow-[3px_3px_0px_0px_#102C21]"
                aria-hidden="true"
              >
                <span className="text-[11px] font-bold tracking-[0.16em] uppercase whitespace-nowrap">
                  100% DESI VIBES
                </span>
              </div>

              <div
                className="absolute top-1/2 -right-2 sm:-right-5 -translate-y-1/2 rotate-[3deg] bg-[#FAF6ED] text-[#173D2D] px-3.5 py-1.5 border-2 border-[#173D2D] shadow-[3px_3px_0px_0px_#173D2D]"
                aria-hidden="true"
              >
                <span className="text-[11px] font-bold tracking-[0.16em] uppercase whitespace-nowrap">
                  SPICE LEVEL: SERIOUS
                </span>
              </div>

              <div
                className="absolute -bottom-4 right-6 sm:right-10 rotate-[-2deg] bg-[#173D2D] text-[#E7B95B] px-4 py-2 border-2 border-[#102C21] shadow-[3px_3px_0px_0px_#E7B95B] flex items-center gap-2"
                aria-hidden="true"
              >
                <ChilliIcon className="w-4 h-4" color="#E7B95B" stemColor="#FAF6ED" />
                <span className="text-[11px] font-bold tracking-[0.16em] uppercase whitespace-nowrap">
                  MADE WITH LOVE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
