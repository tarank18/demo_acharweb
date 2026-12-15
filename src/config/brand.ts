export const BRAND_CONFIG = {
  name: 'ACHAAR SOCIAL.',
  shortName: 'ACHAAR SOCIAL',
  tagline: 'Old-school recipes. New-school attitude.',
  /**
   * Central WhatsApp Business phone number (country code + number, no + or spaces).
   * Update this single value to change all WhatsApp order links across the site.
   */
  whatsappPhoneNumber: '919876543210',
  instagramHandle: '@achaarsocial',
  instagramUrl: 'https://instagram.com/achaarsocial',
  email: 'hello@achaarsocial.in',
  location: 'Handcrafted in India',
} as const;

export interface WhatsAppOrderPayload {
  productName: string;
  size: string;
  quantity: number;
  price: number;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildProductOrderWhatsAppUrl(payload: WhatsAppOrderPayload): string {
  const priceDisplay =
    payload.quantity > 1
      ? `${formatInr(payload.price)} per jar (Total: ${formatInr(payload.price * payload.quantity)})`
      : formatInr(payload.price);

  const message = [
    'Hello ACHAAR SOCIAL!',
    '',
    'I would like to order:',
    '',
    `Product: ${payload.productName}`,
    `Size: ${payload.size}`,
    `Quantity: ${payload.quantity}`,
    `Price: ${priceDisplay}`,
    '',
    'Please share the ordering and delivery details.',
  ].join('\n');

  return `https://wa.me/${BRAND_CONFIG.whatsappPhoneNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralEnquiryWhatsAppUrl(customNote?: string): string {
  const message =
    customNote ??
    [
      'Hello ACHAAR SOCIAL!',
      '',
      'I would love to explore your achaar range and place an order.',
      'Please share availability and delivery details.',
    ].join('\n');

  return `https://wa.me/${BRAND_CONFIG.whatsappPhoneNumber}?text=${encodeURIComponent(message)}`;
}
