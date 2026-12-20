export type FilterKey = 'all' | 'easy' | 'everyday' | 'accessories';

export type ProductGroup = 'phones' | 'accessories';

export type FallbackKind =
  | 'phone-sage'
  | 'phone-silver'
  | 'phone-flip'
  | 'case'
  | 'cable'
  | 'dock'
  | 'earbuds'
  | 'hero-table'
  | 'hero-family';

export interface ProductOption {
  label: string;
  swatchHex?: string;
}

export interface Product {
  id: string;
  name: string;
  group: ProductGroup;
  category: Exclude<FilterKey, 'all'>;
  kicker?: string;
  kickerHighlight?: boolean;
  price: number;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  fallbackKind: FallbackKind;
  optionsLabel: string;
  options: ProductOption[];
  highlights: string[];
  inTheBox: string[];
  compatibility?: string;
}

export interface HeroMedia {
  lifestyleImage: string;
  lifestyleAlt: string;
  familyImage: string;
  familyAlt: string;
}

export const HERO_MEDIA: HeroMedia = {
  lifestyleImage: '/src/assets/images/hero_lifestyle_1797772846549.jpg',
  lifestyleAlt:
    'Minimalist matte sage smartphone resting on a sunlit oak kitchen table beside reading glasses and a ceramic coffee cup',
  familyImage: '/src/assets/images/hero_family_snapshot_1797772848591.jpg',
  familyAlt: 'Grandmother and granddaughter smiling while looking at a phone together',
};

export const STORE_INFO = {
  name: 'Kindred Tech',
  phoneDisplay: '(800) 555-0194',
  phoneHref: 'tel:+18005550194',
  hours: 'Mon–Sat 8am–8pm',
  freeShippingThreshold: 50,
};

export const PRODUCTS: Product[] = [
  {
    id: 'clearphone-5',
    name: 'Techie Phone',
    group: 'phones',
    category: 'easy',
    kicker: 'Most Popular',
    kickerHighlight: true,
    price: 249,
    summary: 'Extra-loud speaker, large-print menu mode, and 3-day battery life.',
    description:
      'Designed from the ground up to feel calm and predictable. Choose between a classic app layout or oversized high-contrast home tiles, hear every caller clearly even in a busy kitchen, and go days between charges.',
    image: '/src/assets/images/phone_clearphone_1797772847190.jpg',
    imageAlt: 'Techie Phone in matte sage green with large home icons',
    fallbackKind: 'phone-sage',
    optionsLabel: 'Finish',
    options: [
      { label: 'Matte Sage', swatchHex: '#6F8974' },
      { label: 'Warm Slate', swatchHex: '#4E5854' },
      { label: 'Soft Cream', swatchHex: '#DCD8CE' },
    ],
    highlights: [
      '6.1-inch anti-glare screen with 1-tap Large Text mode',
      'Extra-loud front speaker rated M4/T4 for hearing-aid compatibility',
      'Up to 3 days of everyday battery life on a single charge',
      'Unlocked for AT&T, T-Mobile, Verizon, and most prepaid SIMs',
    ],
    inTheBox: [
      'Techie Phone (unlocked)',
      '6-foot braided USB-C charging cable & wall adapter',
      'Illustrated 24-page large-print Quick Start Booklet',
      'SIM pin and pre-installed clear screen guard',
    ],
    compatibility: 'Works with any standard U.S. 4G LTE / 5G nano-SIM carrier.',
  },
  {
    id: 'everyday-12',
    name: 'Kindred Everyday 12',
    group: 'phones',
    category: 'everyday',
    kicker: 'All-Around Pick',
    kickerHighlight: false,
    price: 449,
    summary: 'Sharp family camera, fast charging, and an easy-to-read 6.4-inch screen.',
    description:
      'A crisp, reliable smartphone for photos, video calls, banking, and maps—without clutter or confusing pop-ups. Ships with clean essential apps ready to use and a battery that tops up in under an hour.',
    image: '/src/assets/images/phone_everyday_1797772847992.jpg',
    imageAlt: 'Kindred Everyday 12 brushed aluminum smartphone',
    fallbackKind: 'phone-silver',
    optionsLabel: 'Finish',
    options: [
      { label: 'Brushed Silver', swatchHex: '#C9CDD0' },
      { label: 'Deep Forest', swatchHex: '#1E4637' },
      { label: 'Charcoal', swatchHex: '#2B3033' },
    ],
    highlights: [
      'Bright 6.4-inch outdoor-readable screen (auto-adjusts to room light)',
      '50MP point-and-shoot camera built for sharp indoor family photos',
      'Fast USB-C charging reaches 70% in about 35 minutes',
      '5 years of automatic security updates included',
    ],
    inTheBox: [
      'Kindred Everyday 12 (unlocked, 128 GB storage)',
      'Braided USB-C charging cable & fast wall adapter',
      'Large-print setup guide & photo transfer checklist',
      'SIM tool',
    ],
    compatibility: 'Unlocked for all major U.S. carriers, supports physical SIM and eSIM.',
  },
  {
    id: 'flip-classic',
    name: 'Kindred Flip Classic',
    group: 'phones',
    category: 'easy',
    kicker: 'Physical Keys',
    kickerHighlight: false,
    price: 149,
    summary: 'Real raised keypad buttons, one-touch emergency dial, and loud ringtone.',
    description:
      'Close it to hang up, open it to answer. Big, well-spaced keys with crisp white lettering make dialing effortless without squinting at a touchscreen, while a dedicated side button calls your trusted contact instantly.',
    image: '/src/assets/images/phone_flip_1797772847874.jpg',
    imageAlt: 'Kindred Flip Classic charcoal flip phone with large physical keypad',
    fallbackKind: 'phone-flip',
    optionsLabel: 'Finish',
    options: [
      { label: 'Charcoal', swatchHex: '#33393D' },
      { label: 'Forest Green', swatchHex: '#1E4637' },
    ],
    highlights: [
      'Large backlit physical buttons with satisfying tactile click',
      'Dedicated programmable one-touch emergency call button',
      'Loud 100dB ringtone and clear voice amplification',
      'Up to 5 days of standby time; includes desktop charging cradle',
    ],
    inTheBox: [
      'Kindred Flip Classic (unlocked)',
      'Simple drop-in charging cradle & wall plug',
      'Large-print instruction booklet',
      'Replaceable long-life battery',
    ],
    compatibility: '4G LTE voice & text unlocked for major U.S. carriers.',
  },
  {
    id: 'silicone-case',
    name: 'Easy-Grip Silicone Case',
    group: 'accessories',
    category: 'accessories',
    price: 24,
    summary: 'Soft non-slip texture with raised edges to guard your screen.',
    description:
      'A matte, velvety finish that stays secure in dry hands and slides easily out of coat pockets without clinging to lint. Raised corners cushion drops on tile or pavement.',
    image: '/src/assets/images/acc_case_1797772848295.jpg',
    imageAlt: 'Matte terracotta soft-grip silicone phone case',
    fallbackKind: 'case',
    optionsLabel: 'Model & Color',
    options: [
      { label: 'Terracotta · Techie Phone', swatchHex: '#B65B3F' },
      { label: 'Forest · Techie Phone', swatchHex: '#1E4637' },
      { label: 'Terracotta · Everyday 12', swatchHex: '#B65B3F' },
      { label: 'Sage · Everyday 12', swatchHex: '#6F8974' },
    ],
    highlights: [
      'Micro-textured grip prevents slips from nightstands or kitchen counters',
      'Soft microfiber lining protects the back of your phone',
      'Large embossed side buttons are easy to feel without looking',
    ],
    inTheBox: ['1 Easy-Grip Silicone Case'],
  },
  {
    id: 'braided-cable',
    name: 'Braided 6ft USB-C Cable',
    group: 'accessories',
    category: 'accessories',
    price: 19,
    summary: 'Extra-long cord with wide easy-hold plugs that resist fraying.',
    description:
      'Reach comfortably from the wall outlet to your favorite armchair or bedside table. Generously sculpted rubber plug ends give your fingers a firm grip when plugging in or unplugging.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD5QV3ZAsO9sEtiAreX6xoZM9vRy8ovSXPZy7vE5Ug8TB1KS7_9qSea3Iim-WGB0FRH3832oOn71h8CThTOqOO2KPM5uz-gagmZ0ItTMRu29ZIHIEkvK7sT-oeILHV8FEXn7d3eOWg4dAU3Ns33_ONA5uYiz0gX4gAE3TwlDaWqB0ziCOVmczfdn-6kdMW3gF_r7gCUBVGs25CRHsg5OSK5vHtKjeRMFnaEsSCCczsRo2sBww',
    imageAlt: 'Woven sage-green 6-foot braided USB-C charging cable',
    fallbackKind: 'cable',
    optionsLabel: 'Color',
    options: [
      { label: 'Woven Sage', swatchHex: '#6F8974' },
      { label: 'Charcoal', swatchHex: '#33393D' },
    ],
    highlights: [
      'Full 6-foot (1.8 m) reach with tangle-free woven fabric jacket',
      'Oversized ribbed grips make connecting effortless',
      'Supports fast safe charging for all Kindred phones and modern tablets',
    ],
    inTheBox: ['1 Braided 6ft USB-C Cable', '1 reusable soft cord tie'],
  },
  {
    id: 'charging-dock',
    name: 'Bedside Charging Dock',
    group: 'accessories',
    category: 'accessories',
    price: 39,
    summary: 'Set your phone down to charge—no fumbling with tiny plugs.',
    description:
      'Weighted natural oak base holds your phone at a gentle reading angle so the time stays visible at night. Drop it onto the rest when you turn in, even with a protective case on.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBmHZAPgMxDfLVoDSqm9S3gqPln_qeB9ZcNL51nd2DDB9teApTAFjBvA_pQOqfUCHz8TY4qEVJN4jvGIj2UE8D9agjipO7c-q-gFMY-3JbzF1YU342Ks7KbOsHMmsfwzpZ51nu09W0ZjF2kDWaJbSz0QdtC_U8_4wapuHynMYm7A8qjOpD_13c5dVToJ0cMQdU7_OzTjinnYCpnv0AXB0upVkUSvuwej0cgthb1DqDFx1hB',
    imageAlt: 'Light oak and aluminum upright bedside charging stand',
    fallbackKind: 'dock',
    optionsLabel: 'Finish',
    options: [
      { label: 'Light Oak & Silver', swatchHex: '#C8A983' },
      { label: 'Walnut & Charcoal', swatchHex: '#6B523F' },
    ],
    highlights: [
      'Weighted non-slip cork underside keeps the stand firmly in place',
      'Dim warm charging indicator never lights up a dark bedroom',
      'Works seamlessly with the Easy-Grip Silicone Case installed',
    ],
    inTheBox: ['1 Bedside Charging Dock', '4-foot USB-C power cord', 'Wall adapter'],
  },
  {
    id: 'clear-earbuds',
    name: 'Clear-Voice Earbuds',
    group: 'accessories',
    category: 'accessories',
    price: 59,
    summary: 'One-tap pairing and crisp voice clarity for calls and podcasts.',
    description:
      'Tuned specifically for spoken word and phone conversations instead of booming bass. Open the smooth pebble case to connect automatically, with gentle touch-free side buttons that prevent accidental hang-ups.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDfrOZl2Q-QjWVwh1b8TBKMRl1ntj3VLJFAEkaLb-i-SlZxPSQpwCTPAHXIOlRL0NrQRcDj4IVEn8wiqOP5LtLjbtjBCQwzjyddKOAE_e-_trZWdBhavuyFyoZ7oF-iDpLhAVUCei-X5DY5JdY4H2fYtLFGEx1DkXcpIHh-TAolbb6JJQ_Mm2wyUHHzvX4QVpbWwD4QyTM8sfauyN__hxWmx9NLeT0sUdn6SJQU6AJeqlwTyYEJ',
    imageAlt: 'Matte cream wireless earbuds in an open pebble charging case',
    fallbackKind: 'earbuds',
    optionsLabel: 'Color',
    options: [
      { label: 'Matte Cream', swatchHex: '#EAE5D9' },
      { label: 'Matte Sage', swatchHex: '#6F8974' },
    ],
    highlights: [
      'Speech-focused microphones filter out kitchen and street background noise',
      'Physical click button on each bud prevents accidental pauses',
      'Includes 4 soft silicone ear-tip sizes for all-day comfort',
    ],
    inTheBox: [
      'Clear-Voice Earbuds & pebble charging case',
      '4 sizes of soft silicone ear tips (XS, S, M, L)',
      'Short USB-C charging cable & large-print pairing card',
    ],
  },
];

export const QUICK_GUIDE_STEPS = [
  {
    step: '01',
    title: 'Charge it first',
    body: 'Plug in the included 6-foot cable for 30 minutes or place your phone on the bedside dock. A large battery number appears right in the center of the screen.',
  },
  {
    step: '02',
    title: 'Move your existing number',
    body: 'Keep the phone number you already know. Slide your current carrier SIM card into the side tray, or call us at (800) 555-0194 and we will walk you through it step by step.',
  },
  {
    step: '03',
    title: 'Turn on large print & loud voice',
    body: 'Open Settings → Easy Display to pick your favorite text size, icon brightness, and speaker volume. You can adjust them anytime in two taps.',
  },
  {
    step: '04',
    title: 'Set your trusted contacts',
    body: 'Pin up to six family members or doctors right on the home screen so calling them takes one single tap—no scrolling through tiny lists.',
  },
];
