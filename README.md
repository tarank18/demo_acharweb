# ACHAAR SOCIAL.

> *Old-school recipes. New-school attitude.*

A bold, editorial brand showcase and product catalogue for **ACHAAR SOCIAL**, built with React, TypeScript, Vite, and Tailwind CSS. Customers can browse flavours, inspect jar sizes and ingredients, and place orders directly through WhatsApp — with zero checkout friction.

---

## Features

- **Editorial Brand Experience**: Warm beige (`#F2E8D5`), forest green (`#173D2D`), deep green (`#102C21`), chilli red (`#B6382D`), and mustard yellow (`#E7B95B`) palette paired with `Playfair Display` and `DM Sans`.
- **Interactive Product Catalogue**: Category filtering (`All`, `Tangy & Classic`, `Fiery & Bold`, `Cult Favourites`) backed by a dedicated data module (`src/data/products.ts`).
- **Product Detail Modal**: Image gallery switcher, `250g` / `500g` size selector, quantity stepper, spice level meter, ingredient list, and storage instructions.
- **One-Click WhatsApp Ordering**: Pre-filled, URL-encoded WhatsApp messages (`https://wa.me/...`) from product cards, the product detail view, the navbar, and the floating enquiry button.

---

## Configuration

### Change the WhatsApp Business Number
Open `src/config/brand.ts` and update `whatsappPhoneNumber`:

```ts
export const BRAND_CONFIG = {
  whatsappPhoneNumber: '919876543210', // Country code + number, no '+' or spaces
  // ...
};
```

### Manage Products
All product titles, prices, jar sizes (`250g` / `500g`), spice ratings, ingredients, and images live in `src/data/products.ts`.

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Production Build

```bash
npm run build
```

This generates the optimized static bundle in the `dist/` directory.

---

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects Vite (`vercel.json` is included):
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.
