import { ArrowUpRight } from 'lucide-react';
import { buildGeneralEnquiryWhatsAppUrl } from '../config/brand';
import { ChilliIcon, ResilientImage } from './BrandGraphics';

export function OurStorySection() {
  const whatsappUrl = buildGeneralEnquiryWhatsAppUrl(
    'Hello ACHAAR SOCIAL! I loved reading your story and would like to know more about your jars.'
  );

  return (
    <section id="our-story" className="bg-[#FAF6ED] py-16 sm:py-24 border-b border-[#173D2D]/15 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetrical Magazine-Style Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Columns: Large Editorial Lifestyle Photograph */}
          <div className="lg:col-span-7 relative">
            <div className="relative">
              {/* Architectural Green Offset Block */}
              <div
                className="hidden sm:block absolute -bottom-4 -left-4 w-full h-full bg-[#173D2D] border-2 border-[#102C21]"
                aria-hidden="true"
              />

              <div className="relative border-2 border-[#173D2D] bg-[#E8DCC4] aspect-[4/3] overflow-hidden shadow-[6px_6px_0px_0px_#173D2D]">
                <ResilientImage
                  src="/src/assets/images/story_indian_kitchen_1797324787756.jpg"
                  alt="Sun-cured Indian pickle jars on a sunlit kitchen windowsill beside a brass masala spice box, raw green mangoes, dried red chillies, and a stone mortar and pestle"
                  fallbackTitle="ROOTED IN TRADITION"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Rotated Magazine Mini Label */}
              <div
                className="absolute -top-3 right-4 sm:right-8 rotate-[2.5deg] bg-[#E7B95B] text-[#173D2D] px-4 py-1.5 border-2 border-[#173D2D] shadow-[3px_3px_0px_0px_#173D2D]"
                aria-hidden="true"
              >
                <span className="text-[11px] font-bold tracking-[0.16em] uppercase whitespace-nowrap">
                  SUN-CURED KITCHEN RITUALS
                </span>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Editorial Story & Pull-Quote */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-[#B6382D]">
              <ChilliIcon className="w-4 h-4" color="#B6382D" stemColor="#173D2D" />
              <span>OUR STORY</span>
            </div>

            <h2 className="font-display font-black text-[clamp(2rem,3.8vw,3.15rem)] leading-[1.03] tracking-tight text-[#173D2D]">
              ROOTED IN TRADITION.
              <br />
              <span className="text-[#B6382D] italic">DRESSED FOR TODAY.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#173D2D]/85 leading-relaxed">
              Some flavours never go out of style. Inspired by the timeless magic of Indian kitchens,
              ACHAAR SOCIAL celebrates the taste, memories and little traditions that make every
              meal special.
            </p>

            {/* Magazine Pull-Quote / Table Pairing Block */}
            <div className="p-6 bg-[#F2E8D5] border-2 border-[#173D2D] space-y-3">
              <p className="font-display italic text-lg sm:text-xl text-[#173D2D] leading-snug">
                &ldquo;One spoon on hot parathas, dal-chawal, or late-night noodles — and suddenly
                dinner has main-character energy.&rdquo;
              </p>
              <div className="pt-2 border-t border-[#173D2D]/15 flex items-center justify-between text-xs font-bold tracking-[0.12em] uppercase text-[#173D2D]/75">
                <span>SMALL-BATCH CRAFT</span>
                <span>SINCE DAY ONE</span>
              </div>
            </div>

            <div className="pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#173D2D] border-b-2 border-[#B6382D] pb-1 hover:text-[#B6382D] transition-colors"
              >
                <span>SAY HELLO ON WHATSAPP</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
