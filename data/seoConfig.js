/**
 * Centralized SEO Configuration, Route Metadata & Schema.org Graph Builder
 * Shared 1:1 between React Helmet (`src/components/SEO.jsx`) and build-time
 * static prerendering (`scripts/prerender.js`).
 *
 * IMPORTANT: Keep this file pure JavaScript (no JSX, no React imports).
 */

import menuItems from './MenuItems.js';
import { LOCATIONS } from './locations.js';
import { FAQS, MENU_FAQS, ABOUT_FAQS, OFFICE_LUNCH_FAQS } from './faqs.js';

export const SITE_URL = 'https://breadandbite.in';
export const SITE_NAME = 'Bread & Bite';
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;
export const LASTMOD_DATE = '2026-12-08';

export const DEFAULT_GEO = {
  region: 'IN-MH',
  placename: 'Taloja Phase 1, Navi Mumbai, Maharashtra 410208, India',
  position: '19.0647;73.1209',
  icbm: '19.0647, 73.1209'
};

export const PARTY_RULES = {
  minPortions: 5,
  minGuests: 8,
  maxGuests: 150,
  bulkCartMinMeals: 5,
  bulkCartMinTotal: 1200,
  shortNoticeHours: 3,
  largeGroupPortionsThreshold: 15,
  largeNoticeHours: 24,
  advanceTokenThreshold: 3000
};

export const PARTY_STYLES = [
  {
    id: 'keema-pav',
    label: 'Chicken Keema & Ladi Pav',
    shortLabel: 'Keema Pav Party',
    note: '500g boneless Chicken Keema + 4 soft Ladi Pavs per 2 guests'
  },
  {
    id: 'korma-roti',
    label: 'Chicken Korma & Tandoori Roti',
    shortLabel: 'Korma & Roti Party',
    note: '500g Chicken Korma + 2 clay-oven Tandoori Rotis per 2 guests (add extra rotis if needed)'
  },
  {
    id: 'mixed-feast',
    label: 'Mixed Feast (Keema + Korma + Snacks)',
    shortLabel: 'Mixed Party Feast',
    note: 'Balanced 500g Keema & Korma mix, Ladi Pavs, Tandoori Rotis & Crispy Fries'
  }
];

export function calculatePartyEstimate({ guests = 10, styleId = 'keema-pav', extraRotiPerGuest = false } = {}) {
  const safeGuests = Math.max(PARTY_RULES.minGuests, Math.min(PARTY_RULES.maxGuests, Number(guests) || PARTY_RULES.minGuests));
  const portions = Math.max(PARTY_RULES.minPortions, Math.ceil(safeGuests / 2));

  const keemaPavPrice = menuItems.find((m) => m.slug === 'keema-pav-meal')?.price || 219;
  const kormaRotiPrice = menuItems.find((m) => m.slug === 'chicken-korma-roti-meal')?.price || 249;
  const rotiPrice = menuItems.find((m) => m.slug === 'tandoori-roti')?.price || 30;
  const friesPrice = menuItems.find((m) => m.slug === 'french-fries-200g')?.price || 99;

  let menuEstimate = 0;
  let breakdownLines = [];

  if (styleId === 'korma-roti') {
    const extraRotis = extraRotiPerGuest ? safeGuests : 0;
    menuEstimate = portions * kormaRotiPrice + extraRotis * rotiPrice;
    breakdownLines = [
      `${portions}× Chicken Korma & Roti Meals (${(portions * 0.5).toFixed(1)} kg Korma + ${portions * 2 + extraRotis} Tandoori Rotis)`
    ];
  } else if (styleId === 'mixed-feast') {
    const keemaCount = Math.ceil(portions / 2);
    const kormaCount = Math.max(1, portions - keemaCount);
    const friesCount = Math.max(2, Math.ceil(safeGuests / 4));
    menuEstimate = keemaCount * keemaPavPrice + kormaCount * kormaRotiPrice + friesCount * friesPrice;
    breakdownLines = [
      `${keemaCount}× Keema Pav Meals (${(keemaCount * 0.5).toFixed(1)} kg Keema + ${keemaCount * 4} Ladi Pavs)`,
      `${kormaCount}× Korma & Roti Meals (${(kormaCount * 0.5).toFixed(1)} kg Korma + ${kormaCount * 2} Tandoori Rotis)`,
      `${friesCount}× Crispy French Fries (200g boxes)`
    ];
  } else {
    menuEstimate = portions * keemaPavPrice;
    breakdownLines = [
      `${portions}× Keema Pav Meals (${(portions * 0.5).toFixed(1)} kg boneless Keema + ${portions * 4} soft Ladi Pavs)`
    ];
  }

  const isLargeOrder = portions > PARTY_RULES.largeGroupPortionsThreshold;
  const noticeHours = isLargeOrder ? PARTY_RULES.largeNoticeHours : PARTY_RULES.shortNoticeHours;
  const needsAdvanceToken = menuEstimate >= PARTY_RULES.advanceTokenThreshold || isLargeOrder;

  return {
    guests: safeGuests,
    portions,
    totalGravyKg: Number((portions * 0.5).toFixed(1)),
    menuEstimate,
    breakdownLines,
    isLargeOrder,
    noticeHours,
    noticeLabel: isLargeOrder ? '24 hrs (1 day) advance notice' : '3 hrs advance notice',
    needsAdvanceToken
  };
}

export const PARTY_PACKAGES = (() => {
  const keemaPavMeal = menuItems.find((m) => m.slug === 'keema-pav-meal')?.price || 219;
  const kormaRotiMeal = menuItems.find((m) => m.slug === 'chicken-korma-roti-meal')?.price || 249;
  const burgerPrice = menuItems.find((m) => m.slug === 'crispy-chicken-burger')?.price || 149;
  const friesPrice = menuItems.find((m) => m.slug === 'french-fries-200g')?.price || 99;
  const lavaCakePrice = menuItems.find((m) => m.slug === 'choco-lava-cake')?.price || 89;

  return [
    {
      title: 'Small House Gathering',
      serves: '8–10 Guests · 5 Portions',
      price: `From ₹${(keemaPavMeal * 5).toLocaleString('en-IN')}`,
      details: `5× Keema Pav Meals (2.5 kg boneless Chicken Keema + 20 soft Ladi Pavs) for ₹${(keemaPavMeal * 5).toLocaleString('en-IN')}, or 5× Korma & Roti Meals (2.5 kg Korma + 10 Tandoori Rotis) for ₹${(kormaRotiMeal * 5).toLocaleString('en-IN')}.`
    },
    {
      title: 'Office Team Lunch',
      serves: '15–20 Guests · 10 Portions',
      price: `From ₹${(keemaPavMeal * 10).toLocaleString('en-IN')}`,
      details: `10× Keema Pav Meals (5 kg boneless Chicken Keema + 40 soft Ladi Pavs) for ₹${(keemaPavMeal * 10).toLocaleString('en-IN')}, or 10× Korma & Roti Meals (5 kg Korma + 20 Tandoori Rotis) for ₹${(kormaRotiMeal * 10).toLocaleString('en-IN')}.`
    },
    {
      title: 'Celebration Feast',
      serves: '30–100+ Guests · 16+ Portions',
      price: 'Custom Bulk Quote',
      details: `Custom bulk quote on 500g Chicken Keema & Korma tubs, Tandoori Rotis, Ladi Pavs, Crispy Chicken Burgers (₹${burgerPrice}), French Fries (₹${friesPrice}), and Warm Choco Lava Cakes (₹${lavaCakePrice}).`
    }
  ];
})();

export const PARTY_FAQS = [
  {
    question: 'What is the minimum size for Bread & Bite party or bulk orders?',
    answer: 'Party quotes start from 5 main portions (2.5 kg of Chicken Keema or Chicken Korma, serving 8–10 guests, from ₹1,095) up to 100+ guests across Navi Mumbai. Smaller orders under 5 portions can be placed directly via our Menu & Cart.'
  },
  {
    question: 'How far in advance should I request a party or office lunch quote?',
    answer: 'Orders of 5–15 portions (8–30 guests) need at least 3 hours advance notice around our daily kitchen slots (11:15 AM – 3:30 PM & 7:00 PM – 10:15 PM IST). Large events of 16+ portions (30–100+ guests) require 24 hours (1 day) advance notice so fresh Halal chicken and bakery pavs can be sourced.'
  },
  {
    question: 'How does pricing and delivery work on separate party quotes?',
    answer: 'Direct kitchen party orders have zero aggregator commissions, zero packaging fees, and 100% free doorstep delivery across Taloja, Kharghar, Kamothe, Kalamboli, Panvel, and CBD Belapur (above ₹699). We share your final custom bulk quote directly on WhatsApp.'
  },
  {
    question: 'What are the payment and booking confirmation terms for party orders?',
    answer: 'After confirming availability on WhatsApp, smaller bulk orders can pay on delivery via Cash or UPI QR. Large custom orders (₹3,000+ or 16+ portions) may require a small advance booking confirmation via UPI once your quote is approved.'
  }
];

export const OFFICE_LUNCH_TIERS = (() => {
  const keemaPavMeal = menuItems.find((m) => m.slug === 'keema-pav-meal')?.price || 219;
  const kormaRotiMeal = menuItems.find((m) => m.slug === 'chicken-korma-roti-meal')?.price || 249;
  const burgerCombo = menuItems.find((m) => m.slug === 'burger-fries-combo')?.price || 229;

  return [
    {
      title: 'Solo Desk Lunch',
      audience: '1 Person · Quick & Filling',
      price: `₹${burgerCombo} – ₹${kormaRotiMeal}`,
      details: `Crispy Chicken Burger + 200g Fries Combo (₹${burgerCombo}) or Chicken Korma & 2 Tandoori Roti Meal (₹${kormaRotiMeal}) packed hot for single-person desk lunches.`
    },
    {
      title: '2-Colleague Share Meal',
      audience: '2 Adults · ~₹110–₹125 / Person',
      price: `₹${keemaPavMeal} – ₹${kormaRotiMeal}`,
      details: `One full 500g Keema Pav Meal (₹${keemaPavMeal}) or 500g Chicken Korma & Roti Meal (₹${kormaRotiMeal}) comfortably feeds two colleagues without watery gravy.`
    },
    {
      title: 'Office Team Lunch (8–30 Staff)',
      audience: '5–15 Portions · 3 hrs Notice',
      price: `From ₹${(keemaPavMeal * 5).toLocaleString('en-IN')}`,
      details: `Bulk 500g Chicken Keema (Kheema) & Korma tubs with fresh Ladi Pavs and Tandoori Rotis. Zero packaging fees and free delivery across Belapur, Kharghar & Taloja MIDC.`
    }
  ];
})();

export const STATIC_ROUTES_META = {
  '/': {
    title: 'Bread & Bite | 500g Chicken Keema & Korma Navi Mumbai',
    description: 'Order fresh 500g Chicken Keema (Kheema) ₹199, Chicken Korma ₹199, hot Tandoori Roti & Ladi Pav. Zero pack fee, hot delivery in Taloja, Kharghar & Panvel.',
    keywords: 'bread and bite, bread and bite taloja, chicken keema 500g, chicken kheema navi mumbai, keema pav taloja, kheema pav kharghar, chicken korma kharghar, cloud kitchen taloja phase 1, food delivery navi mumbai, tandoori roti delivery panvel, halal chicken gravy kamothe',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    geo: DEFAULT_GEO,
    faqs: FAQS
  },
  '/menu/': {
    title: 'Menu & Prices: 500g Keema ₹199, Korma | Bread & Bite',
    description: 'Full menu & direct prices: 500g Chicken Keema (Kheema) ₹199, Korma ₹199, Tandoori Roti ₹30, Ladi Pav ₹30, Burgers & Lava Cake. Zero packaging fee.',
    keywords: 'bread and bite menu, chicken keema taloja, chicken kheema price, chicken korma price, choco lava cake navi mumbai, keema pav navi mumbai, ladi pav online, tandoori roti delivery, cloud kitchen menu navi mumbai',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    geo: DEFAULT_GEO,
    faqs: MENU_FAQS
  },
  '/party-orders/': {
    title: 'Party & Bulk Food Orders Navi Mumbai | From ₹1,095',
    description: 'Order bulk 500g Chicken Keema (Kheema) platters, Chicken Korma & house party boxes across Taloja, Kharghar, Panvel & CBD Belapur. Free delivery ₹699+.',
    keywords: 'party food order navi mumbai, house party catering taloja, bulk chicken keema kharghar, bulk kheema pav panvel, office lunch delivery cbd belapur, corporate lunch boxes navi mumbai',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    geo: DEFAULT_GEO,
    faqs: PARTY_FAQS
  },
  '/office-lunch-navi-mumbai/': {
    title: 'Office Lunch Delivery Navi Mumbai | Bread & Bite',
    description: 'Hot homestyle office lunches in CBD Belapur, Kharghar & Taloja MIDC. 500g Halal Chicken Keema, Korma, Tandoori Roti & team platters with zero pack fees.',
    keywords: 'office lunch delivery cbd belapur, office lunch kharghar, taloja midc lunch delivery, corporate team lunch navi mumbai, non veg meal box belapur, daily office lunch taloja',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    geo: DEFAULT_GEO,
    faqs: OFFICE_LUNCH_FAQS
  },
  '/about/': {
    title: 'About Bread & Bite | Halal Cloud Kitchen Taloja',
    description: 'Inside Bread & Bite in Sector 11, Taloja Phase 1: weighed 500g 100% Halal chicken gravies, separate veg cookware, and direct doorstep delivery.',
    keywords: 'about bread and bite, halal cloud kitchen taloja, halal food navi mumbai, 500g chicken keema taloja, homestyle non veg food kharghar',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    geo: DEFAULT_GEO,
    faqs: ABOUT_FAQS
  },
  '/reviews/': {
    title: 'Customer Reviews & Ratings | Bread & Bite Navi Mumbai',
    description: 'Read live customer reviews synced from our Google Business Profile in Taloja, Navi Mumbai, and share your feedback on our 500g Keema & Korma.',
    keywords: 'bread and bite reviews, taloja cloud kitchen reviews, chicken keema reviews kharghar, navi mumbai food delivery feedback',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    geo: DEFAULT_GEO
  },
  '/contact/': {
    title: 'Order on WhatsApp +91 93256 29256 | Bread & Bite',
    description: 'Direct WhatsApp food orders (+91 93256 29256) from Shop 12, Sector 11, Taloja Phase 1. Open daily 11:15 AM–3:30 PM & 7:00 PM–10:15 PM IST.',
    keywords: 'bread and bite contact, food delivery taloja phase 1, whatsapp food order navi mumbai, restaurant contact kharghar, cloud kitchen address taloja',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    geo: DEFAULT_GEO,
    faqs: FAQS
  },
  '/privacy/': {
    title: 'Privacy Policy | Bread & Bite Cloud Kitchen',
    description: 'Privacy Policy for Bread & Bite Cloud Kitchen, Navi Mumbai. How we collect, handle, and protect your order details.',
    keywords: 'bread and bite privacy policy',
    robots: 'index, follow',
    geo: DEFAULT_GEO
  },
  '/terms/': {
    title: 'Terms of Service | Bread & Bite Cloud Kitchen',
    description: 'Terms and conditions for placing orders, delivery minimums, and kitchen slots at Bread & Bite Cloud Kitchen, Navi Mumbai.',
    keywords: 'bread and bite terms of service, delivery minimum taloja kharghar panvel',
    robots: 'index, follow',
    geo: DEFAULT_GEO
  },
  '/cart/': {
    title: 'Your Cart & Checkout | Bread & Bite Navi Mumbai',
    description: 'Review your cart items and complete your food order with Bread & Bite across Taloja, Kharghar, Kamothe, Kalamboli, Panvel & Belapur.',
    keywords: 'bread and bite cart checkout',
    robots: 'noindex, follow',
    geo: DEFAULT_GEO
  },
  '/thank-you/': {
    title: 'Order Confirmation | Bread & Bite Navi Mumbai',
    description: 'Order confirmation for Bread & Bite Cloud Kitchen, Navi Mumbai.',
    keywords: 'bread and bite order confirmation',
    robots: 'noindex, nofollow',
    geo: DEFAULT_GEO
  },
  '/404': {
    title: 'Page Not Found - 404 | Bread & Bite Navi Mumbai',
    description: 'The requested page was not found. Return to Bread & Bite to order 500g Chicken Keema, Chicken Korma, hot rotis, and pav in Navi Mumbai.',
    keywords: 'bread and bite 404',
    robots: 'noindex, follow',
    geo: DEFAULT_GEO
  }
};

export function normalizeCanonicalUrl(url = '/') {
  if (!url || url === '/') return `${SITE_URL}/`;
  if (url === '/404') return `${SITE_URL}/404`;
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  const basePath = cleanPath.split('?')[0].replace(/\/+$/, '');
  return `${SITE_URL}${basePath}/`;
}

export function clampTitle(title) {
  const raw = (title || 'Bread & Bite | Online Food Delivery in Navi Mumbai').trim();
  if (raw.length <= 60) return raw;
  return raw.slice(0, 57).replace(/\s+\S*$/, '') + '...';
}

export function clampDescription(description) {
  const raw = (description || 'Order 500g Chicken Keema, Korma, Tandoori Roti, soft Pav & warm Choco Lava Cake across Navi Mumbai.').trim();
  if (raw.length <= 155) return raw;
  return raw.slice(0, 152).replace(/\s+\S*$/, '') + '...';
}

function buildMenuSectionsSchema() {
  const groups = new Map();
  for (const item of menuItems) {
    if (!groups.has(item.category)) {
      groups.set(item.category, []);
    }
    groups.get(item.category).push({
      '@type': 'MenuItem',
      name: item.shortName || item.name,
      description: item.description,
      url: `${SITE_URL}/menu/${item.slug}/`,
      image: `${SITE_URL}${item.image.split('?')[0]}`,
      suitableForDiet: item.type === 'Veg' ? 'https://schema.org/VegetarianDiet' : 'https://schema.org/HalalDiet',
      offers: {
        '@type': 'Offer',
        price: String(item.price),
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: `${SITE_URL}/menu/${item.slug}/`
      }
    });
  }

  return Array.from(groups.entries()).map(([sectionName, items]) => ({
    '@type': 'MenuSection',
    name: sectionName,
    hasMenuItem: items
  }));
}

export function buildRestaurantSchema(pageImage = DEFAULT_IMAGE) {
  return {
    '@type': ['Restaurant', 'FoodEstablishment'],
    '@id': `${SITE_URL}/#restaurant`,
    name: 'Bread & Bite',
    alternateName: ['Bread & Bite Cloud Kitchen', 'Bread and Bite Taloja', 'Bread and Bite Navi Mumbai'],
    description: 'Homestyle cloud kitchen in Sector 11, Taloja Phase 1, Navi Mumbai serving weighed 500g 100% Halal Chicken Keema (Kheema), Chicken Korma, Tandoori Roti, Ladi Pav, burgers & desserts.',
    slogan: 'Full 500g homestyle Halal chicken portions delivered hot across Navi Mumbai',
    image: [
      `${SITE_URL}/images/chicken-keema.webp`,
      `${SITE_URL}/images/chicken-korma.webp`,
      `${SITE_URL}/images/keema-pav-meal.webp`,
      `${SITE_URL}/images/crispy-chicken-burger.webp`,
      `${SITE_URL}/images/choco-lava-cake.webp`,
      pageImage
    ],
    logo: `${SITE_URL}/Logo.png`,
    url: `${SITE_URL}/`,
    telephone: '+919325629256',
    email: 'breadandbite777@gmail.com',
    priceRange: '₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI, PhonePe, Google Pay, Paytm',
    servesCuisine: ['Mughlai', 'North Indian', 'Fast Food', 'Burgers', 'Desserts'],
    acceptsReservations: false,
    sameAs: [
      'https://share.google/ox3zcbvcndYA6nPKP',
      'https://www.instagram.com/bread_and_bite/',
      'https://link.zomato.com/xqzv/rshare?id=10960061830563279',
      'https://www.swiggy.com/direct/brand/675246?source=swiggy-direct&subSource=generic'
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shop 12, Ground Floor, Sector 11, Taloja Phase 1',
      addressLocality: 'Taloja, Navi Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '410208',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 19.0647,
      longitude: 73.1209
    },
    hasMap: 'https://share.google/ox3zcbvcndYA6nPKP',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '11:15',
        closes: '15:30'
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '19:00',
        closes: '22:15'
      }
    ],
    areaServed: [
      ...LOCATIONS.map((loc) => ({
        '@type': 'AdministrativeArea',
        name: loc.fullName || loc.name,
        postalCode: loc.pinCode
      })),
      {
        '@type': 'GeoCircle',
        geoMidpoint: {
          '@type': 'GeoCoordinates',
          latitude: 19.0647,
          longitude: 73.1209
        },
        geoRadius: '15000'
      },
      { '@type': 'City', name: 'Navi Mumbai' }
    ],
    hasMenu: {
      '@type': 'Menu',
      name: 'Bread & Bite Kitchen Menu',
      url: `${SITE_URL}/menu/`,
      hasMenuSection: buildMenuSectionsSchema()
    },
    potentialAction: [
      {
        '@type': 'OrderAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_URL}/menu/`,
          inLanguage: 'en-IN',
          actionPlatform: [
            'https://schema.org/DesktopWebPlatform',
            'https://schema.org/MobileWebPlatform'
          ]
        },
        deliveryMethod: 'https://schema.org/DeliveryModeOwnFleet'
      },
      {
        '@type': 'OrderAction',
        name: 'Order on WhatsApp',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: 'https://wa.me/919325629256',
          actionPlatform: ['https://schema.org/MobileWebPlatform']
        }
      }
    ]
  };
}

/**
 * Build route-appropriate Schema.org @graph
 * - Never emits unverified/fake AggregateRating or Review nodes.
 * - Product schema is only emitted on single-dish pages (/menu/<slug>/).
 */
export function buildSchemaGraph({
  url = '/',
  title,
  description,
  image = DEFAULT_IMAGE,
  noindex = false,
  faqs = null,
  breadcrumbs = null,
  product = null,
  areaServed = null,
  customSchema = null
}) {
  const canonicalUrl = normalizeCanonicalUrl(url);
  const pageImage = image.startsWith('http')
    ? image
    : `${SITE_URL}${image.startsWith('/') ? image.split('?')[0] : `/${image.split('?')[0]}`}`;

  if (noindex) {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: clampTitle(title),
          description: clampDescription(description),
          inLanguage: 'en-IN'
        }
      ]
    };
  }

  const graph = [
    buildRestaurantSchema(pageImage),
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: 'Navi Mumbai cloud kitchen serving 500g Chicken Keema, Chicken Korma, Tandoori Roti, soft Pav, burgers & desserts.',
      publisher: { '@id': `${SITE_URL}/#restaurant` },
      inLanguage: 'en-IN'
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: clampTitle(title),
      description: clampDescription(description),
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#restaurant` },
      inLanguage: 'en-IN'
    }
  ];

  // Navigation schema on Homepage only (avoids repeating across every subpage)
  if (canonicalUrl === `${SITE_URL}/`) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#navigation`,
      name: 'Main Site Navigation',
      itemListElement: [
        { '@type': 'SiteNavigationElement', position: 1, name: 'Kitchen Menu', url: `${SITE_URL}/menu/` },
        { '@type': 'SiteNavigationElement', position: 2, name: 'Party & Bulk Orders', url: `${SITE_URL}/party-orders/` },
        { '@type': 'SiteNavigationElement', position: 3, name: 'Office Lunch Delivery', url: `${SITE_URL}/office-lunch-navi-mumbai/` },
        { '@type': 'SiteNavigationElement', position: 4, name: 'About Our Kitchen', url: `${SITE_URL}/about/` },
        { '@type': 'SiteNavigationElement', position: 5, name: 'Contact & Orders', url: `${SITE_URL}/contact/` },
        { '@type': 'SiteNavigationElement', position: 6, name: 'Food Delivery in Taloja', url: `${SITE_URL}/taloja/` },
        { '@type': 'SiteNavigationElement', position: 7, name: 'Food Delivery in Kharghar', url: `${SITE_URL}/kharghar/` }
      ]
    });
  }

  // Focused FoodDelivery / Service schema on location & party pages
  if (areaServed) {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#delivery-service`,
      name: areaServed.serviceName || `Food Delivery in ${areaServed.name} — Bread & Bite`,
      serviceType: 'Food Delivery',
      provider: { '@id': `${SITE_URL}/#restaurant` },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: areaServed.fullName || areaServed.name,
        postalCode: areaServed.pinCode
      }
    });
  }

  // Single-dish Product schema (only on dedicated /menu/<slug>/ pages)
  if (product) {
    const cleanImg = product.image.split('?')[0];
    const productNode = {
      '@type': 'Product',
      '@id': `${canonicalUrl}#product`,
      name: product.shortName || product.name,
      sku: `BB-${String(product.id).padStart(3, '0')}`,
      image: `${SITE_URL}${cleanImg}`,
      description: product.longDescription || product.description,
      category: product.category,
      brand: { '@type': 'Brand', name: SITE_NAME },
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Portion', value: product.portion || 'Standard' },
        { '@type': 'PropertyValue', name: 'Serves', value: product.serves || '1-2 People' },
        {
          '@type': 'PropertyValue',
          name: 'Dietary Standard',
          value: product.type === 'Veg' ? 'Vegetarian (Separate Cookware)' : '100% Halal Fresh Chicken'
        }
      ],
      offers: {
        '@type': 'Offer',
        price: String(product.price),
        priceCurrency: 'INR',
        priceValidUntil: '2027-12-31',
        availability: 'https://schema.org/InStock',
        url: canonicalUrl,
        seller: { '@id': `${SITE_URL}/#restaurant` },
        shippingDetails: {
          '@type': 'OfferShippingDetails',
          shippingRate: {
            '@type': 'MonetaryAmount',
            value: '39',
            currency: 'INR'
          },
          shippingDestination: {
            '@type': 'DefinedRegion',
            addressCountry: 'IN',
            addressRegion: 'MH'
          },
          deliveryTime: {
            '@type': 'ShippingDeliveryTime',
            handlingTime: {
              '@type': 'QuantitativeValue',
              minValue: 0,
              maxValue: 0,
              unitCode: 'DAY'
            },
            transitTime: {
              '@type': 'QuantitativeValue',
              minValue: 0,
              maxValue: 0,
              unitCode: 'DAY'
            }
          }
        },
        hasMerchantReturnPolicy: {
          '@type': 'MerchantReturnPolicy',
          applicableCountry: 'IN',
          returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted'
        }
      }
    };

    if (product.weightGrams) {
      productNode.weight = {
        '@type': 'QuantitativeValue',
        value: product.weightGrams,
        unitCode: 'GRM'
      };
    }

    graph.push(productNode);
  }

  // Breadcrumbs on all non-home pages
  if (canonicalUrl !== `${SITE_URL}/`) {
    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`
      }
    ];

    if (Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
      breadcrumbs.forEach((crumb, idx) => {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: crumb.name,
          item: crumb.path.startsWith('http') ? crumb.path : `${SITE_URL}${crumb.path}`
        });
      });
    } else {
      const slugLabel = canonicalUrl.replace(`${SITE_URL}/`, '').replace(/\/$/, '').replace(/-/g, ' ');
      const pageLabel = slugLabel ? slugLabel.replace(/\b\w/g, (c) => c.toUpperCase()) : 'Page';
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: pageLabel,
        item: canonicalUrl
      });
    }

    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems
    });
  }

  // FAQPage schema only when visible FAQs are rendered on the page
  if (Array.isArray(faqs) && faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    });
  }

  if (customSchema) {
    graph.push(customSchema);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}

export function getDishMeta(item) {
  const cleanImg = item.image.split('?')[0];
  const dishLabel = item.shortName || item.name;
  const brandSuffix = `₹${item.price} | Bread & Bite`;
  const maxLabelLen = 60 - brandSuffix.length - 1;
  const safeLabel = dishLabel.length <= maxLabelLen
    ? dishLabel
    : dishLabel.slice(0, maxLabelLen - 1).replace(/\s+\S*$/, '');
  const shortTitle = `${safeLabel} ${brandSuffix}`;
  const fullCandidate = `Order ${dishLabel} (₹${item.price}) in Navi Mumbai. ${item.description}`;
  const compactCandidate = `Order ${dishLabel} at ₹${item.price} fresh from Bread & Bite. Delivered hot across Taloja, Kharghar, Panvel & Navi Mumbai.`;
  const rawDesc = fullCandidate.length <= 155
    ? fullCandidate
    : (compactCandidate.length <= 155 ? compactCandidate : item.description);

  return {
    path: `/menu/${item.slug}/`,
    title: clampTitle(shortTitle),
    description: clampDescription(rawDesc),
    keywords: item.keywords || `${item.name}, bread and bite navi mumbai`,
    image: `${SITE_URL}${cleanImg}`,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    geo: DEFAULT_GEO,
    breadcrumbs: [
      { name: 'Menu', path: '/menu/' },
      { name: item.shortName || item.name, path: `/menu/${item.slug}/` }
    ],
    product: item,
    faqs: item.faqs || []
  };
}

export function getLocationMeta(loc) {
  return {
    path: `/${loc.slug}/`,
    title: clampTitle(loc.title),
    description: clampDescription(loc.description),
    keywords: loc.keywords,
    image: DEFAULT_IMAGE,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    geo: {
      region: 'IN-MH',
      placename: `${loc.fullName || loc.name}, Maharashtra ${loc.pinCode}, India`,
      position: DEFAULT_GEO.position,
      icbm: DEFAULT_GEO.icbm
    },
    breadcrumbs: [{ name: `${loc.name} Delivery`, path: `/${loc.slug}/` }],
    areaServed: loc,
    faqs: loc.faqs || []
  };
}
