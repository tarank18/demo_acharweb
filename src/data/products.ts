export type JarSize = '250g' | '500g';

export type ProductCategory = 'Tangy & Classic' | 'Fiery & Bold' | 'Cult Favourites';

export interface ProductSizeOption {
  size: JarSize;
  price: number;
  servingsNote: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  price: number;
  tag: string;
  category: ProductCategory;
  spiceLevel: number; // 1 to 5
  spiceLabel: string;
  flavourProfile: string[];
  pairings: string[];
  ingredients: string[];
  storageInfo: string;
  image: string;
  gallery: {
    src: string;
    alt: string;
    objectPosition?: string;
    scaleClass?: string;
  }[];
  cardBgClass: string;
  tagBgClass: string;
  tagTextClass: string;
  sizes: ProductSizeOption[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'classic-aam-achaar',
    slug: 'classic-aam-achaar',
    name: 'CLASSIC AAM ACHAAR',
    shortDescription: 'Tangy raw mango pieces blended with bold traditional Indian spices.',
    longDescription:
      'Hand-cut raw green mangoes sun-cured and tossed in cold-pressed mustard oil with coarsely crushed fenugreek, fennel, nigella, and Kashmiri red chilli. Bright, punchy, and unmistakably nostalgic — the jar that starts every conversation at the dining table.',
    price: 249,
    tag: 'THE CLASSIC',
    category: 'Tangy & Classic',
    spiceLevel: 3,
    spiceLabel: 'Medium-High Heat',
    flavourProfile: ['Tangy Raw Mango', 'Toasted Mustard', 'Earthy Fenugreek'],
    pairings: ['Aloo Paratha & Curd', 'Dal Chawal', 'Khichdi', 'Cheese Toastie'],
    ingredients: [
      'Raw Green Mango',
      'Mustard Oil',
      'Salt',
      'Yellow Mustard Seeds',
      'Fenugreek (Methi)',
      'Fennel Seeds (Saunf)',
      'Nigella Seeds (Kalonji)',
      'Turmeric',
      'Red Chilli Powder',
      'Asafoetida (Hing)',
    ],
    storageInfo:
      'Store in a cool, dry place away from direct moisture. Always use a clean, dry spoon when scooping.',
    image: '/src/assets/images/product_aam_achaar_1797324784596.jpg',
    gallery: [
      {
        src: '/src/assets/images/product_aam_achaar_1797324784596.jpg',
        alt: 'Classic Aam Achaar glass jar on travertine with ceramic tasting spoon',
      },
      {
        src: '/src/assets/images/hero_mango_achaar_1797324783908.jpg',
        alt: 'Raw green mangoes, red chillies, and whole spices beside Aam Achaar jar',
      },
      {
        src: '/src/assets/images/story_indian_kitchen_1797324787756.jpg',
        alt: 'Sun-curing mango pickle jars and traditional brass spice box',
      },
    ],
    cardBgClass: 'bg-[#FAF6ED]',
    tagBgClass: 'bg-[#E7B95B]',
    tagTextClass: 'text-[#173D2D]',
    sizes: [
      { size: '250g', price: 249, servingsNote: 'Everyday table jar' },
      { size: '500g', price: 449, servingsNote: 'Family & hostel stash' },
    ],
  },
  {
    id: 'lal-mirch-achaar',
    slug: 'lal-mirch-achaar',
    name: 'LAL MIRCH ACHAAR',
    shortDescription: 'A bold, fiery chilli pickle for serious spice lovers.',
    longDescription:
      'Plump, sun-warmed red chillies stuffed generously with an aromatic spice blend of amchur, roasted mustard, cumin, and ajwain, then steeped in rich mustard oil. Built for people who ask for extra chilli oil on everything.',
    price: 279,
    tag: 'SPICE ALERT',
    category: 'Fiery & Bold',
    spiceLevel: 5,
    spiceLabel: 'Serious Heat',
    flavourProfile: ['Fiery Red Chilli', 'Tangy Amchur', 'Roasted Spice Masala'],
    pairings: ['Chole Bhature', 'Dal Makhani & Naan', 'Stuffed Kulcha', 'Ramen & Noodles'],
    ingredients: [
      'Whole Red Chillies',
      'Mustard Oil',
      'Dry Mango Powder (Amchur)',
      'Mustard Seeds',
      'Fennel Seeds',
      'Carom Seeds (Ajwain)',
      'Nigella Seeds',
      'Black Salt & Sea Salt',
      'Turmeric',
      'Asafoetida',
    ],
    storageInfo:
      'Keep lid tightly sealed after every use in a cool, dry cabinet. Use a dry spoon to preserve richness.',
    image: '/src/assets/images/product_lal_mirch_achaar_1797324786161.jpg',
    gallery: [
      {
        src: '/src/assets/images/product_lal_mirch_achaar_1797324786161.jpg',
        alt: 'Lal Mirch Achaar stuffed red chilli pickle jar on sandstone',
      },
      {
        src: '/src/assets/images/product_lal_mirch_achaar_1797324786161.jpg',
        alt: 'Close-up of spiced stuffed red chillies glistening in mustard oil',
        objectPosition: 'object-right-bottom',
        scaleClass: 'scale-125',
      },
      {
        src: '/src/assets/images/story_indian_kitchen_1797324787756.jpg',
        alt: 'Whole red chillies and traditional masala dabba in sunlit kitchen',
      },
    ],
    cardBgClass: 'bg-[#EADBC1]',
    tagBgClass: 'bg-[#B6382D]',
    tagTextClass: 'text-[#FAF6ED]',
    sizes: [
      { size: '250g', price: 279, servingsNote: 'Bold table size' },
      { size: '500g', price: 499, servingsNote: 'Spice lover double jar' },
    ],
  },
  {
    id: 'nimbu-achaar',
    slug: 'nimbu-achaar',
    name: 'NIMBU ACHAAR',
    shortDescription: 'A tangy lemon pickle bursting with nostalgic homemade flavour.',
    longDescription:
      'Juicy thin-skinned lemons cured slowly with black salt, roasted ajwain, crushed black pepper, and gentle red chilli warmth. Bright, zesty, and deeply comforting — it brings instant zing to even the simplest bowl of khichdi.',
    price: 229,
    tag: 'TANGY LOVE',
    category: 'Tangy & Classic',
    spiceLevel: 2,
    spiceLabel: 'Zesty & Gentle Warmth',
    flavourProfile: ['Sun-Cured Lemon', 'Black Salt Zing', 'Warm Ajwain'],
    pairings: ['Moong Dal Khichdi', 'Curd Rice', 'Poha & Upma', 'Tiffin Rotis'],
    ingredients: [
      'Fresh Thin-Skinned Lemons',
      'Black Salt & Rock Salt',
      'Carom Seeds (Ajwain)',
      'Crushed Black Pepper',
      'Red Chilli Powder',
      'Turmeric',
      'Cumin Seeds',
      'Asafoetida',
    ],
    storageInfo:
      'Store in a cool, dry place away from sunlight. Always scoop with a clean, completely dry spoon.',
    image: '/src/assets/images/product_nimbu_achaar_1797324786661.jpg',
    gallery: [
      {
        src: '/src/assets/images/product_nimbu_achaar_1797324786661.jpg',
        alt: 'Nimbu Achaar lemon pickle jar beside fresh cut lemon and carom seeds',
      },
      {
        src: '/src/assets/images/product_nimbu_achaar_1797324786661.jpg',
        alt: 'Detail of brass spoon lifting spiced preserved lemon wedges',
        objectPosition: 'object-top',
        scaleClass: 'scale-125',
      },
      {
        src: '/src/assets/images/story_indian_kitchen_1797324787756.jpg',
        alt: 'Sun-cured jars lining an Indian kitchen windowsill',
      },
    ],
    cardBgClass: 'bg-[#E5E8DC]',
    tagBgClass: 'bg-[#173D2D]',
    tagTextClass: 'text-[#FAF6ED]',
    sizes: [
      { size: '250g', price: 229, servingsNote: 'Tiffin & table jar' },
      { size: '500g', price: 419, servingsNote: 'Value pantry jar' },
    ],
  },
  {
    id: 'garlic-achaar',
    slug: 'garlic-achaar',
    name: 'GARLIC ACHAAR',
    shortDescription: 'Rich, aromatic garlic pickle with a punch of Indian spices.',
    longDescription:
      'Whole peeled garlic cloves simmered gently until tender and infused in a deeply savoury, chilli-kissed spice oil with mustard, fenugreek, and tamarind tang. Unapologetically punchy, rich, and dangerously scoopable.',
    price: 299,
    tag: 'CULT FAVOURITE',
    category: 'Cult Favourites',
    spiceLevel: 4,
    spiceLabel: 'Bold & Aromatic',
    flavourProfile: ['Slow-Infused Garlic', 'Deep Chilli Oil', 'Savoury Spice Punch'],
    pairings: ['Butter Naan & Dal Tadka', 'Fried Rice', 'Sourdough Toast', 'Rajma Chawal'],
    ingredients: [
      'Whole Garlic Cloves',
      'Mustard Oil',
      'Kashmiri Red Chilli',
      'Tamarind Pulp',
      'Mustard Seeds',
      'Fenugreek Seeds',
      'Turmeric',
      'Sea Salt',
      'Curry Leaves',
      'Asafoetida',
    ],
    storageInfo:
      'Keep jar tightly closed in a cool, dry place. Ensure cloves remain coated in oil and use a dry spoon.',
    image: '/src/assets/images/product_garlic_achaar_1797324787412.jpg',
    gallery: [
      {
        src: '/src/assets/images/product_garlic_achaar_1797324787412.jpg',
        alt: 'Garlic Achaar jar filled with whole spiced garlic cloves in crimson masala oil',
      },
      {
        src: '/src/assets/images/product_garlic_achaar_1797324787412.jpg',
        alt: 'Roasted garlic and brass tasting spoon of garlic pickle',
        objectPosition: 'object-left',
        scaleClass: 'scale-125',
      },
      {
        src: '/src/assets/images/hero_mango_achaar_1797324783908.jpg',
        alt: 'Traditional Indian spices and condiment table setting',
      },
    ],
    cardBgClass: 'bg-[#F5E2DA]',
    tagBgClass: 'bg-[#E7B95B]',
    tagTextClass: 'text-[#173D2D]',
    sizes: [
      { size: '250g', price: 299, servingsNote: 'Signature batch jar' },
      { size: '500g', price: 539, servingsNote: 'Obsessed edition' },
    ],
  },
];

export const PRODUCT_CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Tangy & Classic',
  'Fiery & Bold',
  'Cult Favourites',
];
