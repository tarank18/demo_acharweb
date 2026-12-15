import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, buildGeneralEnquiryWhatsAppUrl } from '../config/brand';
import { ChilliIcon } from './BrandGraphics';

export function Footer() {
  const whatsappUrl = buildGeneralEnquiryWhatsAppUrl();

  return (
    <footer id="contact" className="bg-[#102C21] text-[#FAF6ED] pt-16 sm:pt-20 pb-10 border-t-4 border-[#B6382D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Final Heroic Headline Row */}
        <div className="pb-12 border-b border-[#F2E8D5]/15 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <h2 className="font-display font-black text-[clamp(2.2rem,5vw,4.25rem)] leading-[0.98] tracking-tight text-[#FAF6ED]">
              GOOD FOOD DESERVES
              <br />
              <span className="text-[#E7B95B] italic">GREAT ACHAAR.</span>
            </h2>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#B6382D] text-[#FAF6ED] text-xs sm:text-sm font-bold tracking-[0.12em] uppercase border-2 border-[#FAF6ED]/20 shadow-[4px_4px_0px_0px_#E7B95B] hover:bg-[#9E2E24] hover:-translate-y-0.5 transition-all duration-150 self-start lg:self-end whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>CHAT &amp; ORDER ON WHATSAPP</span>
          </a>
        </div>

        {/* Brand Info, Quick Links & Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 border-b border-[#F2E8D5]/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="inline-flex items-center gap-2.5 text-[#FAF6ED]">
              <ChilliIcon className="w-6 h-6" color="#E7B95B" stemColor="#FAF6ED" />
              <span className="font-display text-2xl font-black tracking-tight">
                {BRAND_CONFIG.name}
              </span>
            </a>
            <p className="text-base font-medium text-[#E7B95B]">{BRAND_CONFIG.tagline}</p>
            <p className="text-sm text-[#F2E8D5]/75 max-w-sm leading-relaxed">
              Small-batch Indian pickles crafted with bold spices, heirloom spirit, and zero boring
              bites. Orders fulfilled directly via WhatsApp.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#E7B95B]">
              EXPLORE
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F2E8D5]/85">
              <li>
                <a href="#home" className="hover:text-[#E7B95B] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#our-achaar" className="hover:text-[#E7B95B] transition-colors">
                  Our Achaar
                </a>
              </li>
              <li>
                <a href="#our-story" className="hover:text-[#E7B95B] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#E7B95B] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Social */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#E7B95B]">
              ORDER &amp; CONNECT
            </h3>
            <ul className="space-y-3 text-sm text-[#F2E8D5]/90">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#E7B95B] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E7B95B] shrink-0" />
                  <span>WhatsApp: +{BRAND_CONFIG.whatsappPhoneNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#E7B95B] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#E7B95B] shrink-0" />
                  <span>Instagram: {BRAND_CONFIG.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#E7B95B] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#E7B95B] shrink-0" />
                  <span>{BRAND_CONFIG.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F2E8D5]/60">
          <p>&copy; {new Date().getFullYear()} {BRAND_CONFIG.name} All rights reserved.</p>
          <p>{BRAND_CONFIG.location} · {BRAND_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
