import { MessageCircle } from 'lucide-react';
import { buildGeneralEnquiryWhatsAppUrl } from '../config/brand';

export function FloatingWhatsAppButton() {
  const enquiryUrl = buildGeneralEnquiryWhatsAppUrl();

  return (
    <a
      href={enquiryUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or enquire on WhatsApp"
      title="Order or chat with ACHAAR SOCIAL on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 sm:px-5 sm:py-3.5 bg-[#173D2D] text-[#FAF6ED] border-2 border-[#FAF6ED] shadow-[4px_4px_0px_0px_#B6382D] hover:bg-[#B6382D] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7B95B]"
    >
      <MessageCircle className="w-5 h-5 text-[#E7B95B] shrink-0" />
      <span className="hidden sm:inline text-xs font-bold tracking-[0.12em] uppercase whitespace-nowrap">
        WHATSAPP US
      </span>
    </a>
  );
}
