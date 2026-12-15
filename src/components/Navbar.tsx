import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, buildGeneralEnquiryWhatsAppUrl } from '../config/brand';
import { ChilliIcon } from './BrandGraphics';

const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'OUR ACHAAR', href: '#our-achaar' },
  { label: 'OUR STORY', href: '#our-story' },
  { label: 'CONTACT', href: '#contact' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappUrl = buildGeneralEnquiryWhatsAppUrl();

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F2E8D5]/95 backdrop-blur-md border-b border-[#173D2D]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark with Chilli Icon */}
        <a
          href="#home"
          className="inline-flex items-center gap-2 text-[#173D2D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6382D]"
          aria-label="ACHAAR SOCIAL Home"
        >
          <ChilliIcon className="w-6 h-6 shrink-0" color="#B6382D" stemColor="#173D2D" />
          <span className="font-display text-xl sm:text-2xl font-black tracking-tight">
            {BRAND_CONFIG.name}
          </span>
        </a>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-7 text-xs font-bold tracking-[0.14em] text-[#173D2D]"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#B6382D] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#B6382D] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6382D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary WhatsApp Action & Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-[#B6382D] text-[#FAF6ED] text-xs font-bold tracking-[0.1em] uppercase border border-[#102C21] shadow-[2px_2px_0px_0px_#102C21] hover:bg-[#9E2E24] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173D2D]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>ORDER ON WHATSAPP</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#173D2D] border border-[#173D2D]/25 bg-[#FAF6ED] hover:bg-[#E7B95B]/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6382D]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#FAF6ED] border-b border-[#173D2D]/20 px-4 py-5 space-y-4"
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 px-2 text-sm font-bold tracking-[0.12em] text-[#173D2D] hover:text-[#B6382D] border-b border-[#173D2D]/10 last:border-none"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
            className="flex items-center justify-center gap-2 w-full py-3.5 px-4 bg-[#B6382D] text-[#FAF6ED] text-xs font-bold tracking-[0.12em] uppercase border border-[#102C21] shadow-[3px_3px_0px_0px_#102C21]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>ORDER ON WHATSAPP</span>
          </a>
        </div>
      )}
    </header>
  );
}
