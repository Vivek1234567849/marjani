export const BRAND = {
  name: 'Marjani',
  tagline: 'Made for Every Beautiful You',
  subtitle: 'A Treasure of Nature, Made with Love',
  location: 'Surrey, BC, Canada',
  currency: 'CAD',
  whatsappDisplay: '+1 604-719-1321',
  whatsappUrl: 'https://wa.me/16047191321',
  instagramHandle: '@MarjaniOfficial',
  instagramUrl: 'https://www.instagram.com/marjaniofficial/',
};

export const MEDIA_ASSETS = {
  logoUrl: '/assets/aistudio/IMG-20261207-WA0014_128fcf6d.jpg',
  introVideo: '/assets/aistudio/WhatsApp_Video_2026-12-15_at_11.58.27_PM_fb6bbb71.mp4',
  velvetLookbookVideo: '/assets/aistudio/VID_20261207_103616_336_31567e13.mp4',
  velvetRedReel: '/assets/aistudio/WhatsApp_Video_2026-12-16_at_12.44.28_AM_fb1d2182.mp4',
  blackEmbroideredReel: '/assets/aistudio/WhatsApp_Video_2026-12-16_at_12.44.34_AM_7320f25f.mp4',
  afghaniRingsReel: '/assets/aistudio/WhatsApp_Video_2026-12-16_at_12.44.55_AM_19b807f2.mp4',
  velvetSuitVideo: '/assets/aistudio/VID_20261207_103705_936_e26c0b75.mp4',
  afghaniRingsVideo: '/assets/aistudio/VID_20261207_103649_366_2de2b02b.mp4',
  storyVideo: '/assets/aistudio/VID_20261207_103435_505_ca52f7d2.mp4',
  storyImage: '/assets/aistudio/marjani_story_frame.jpg',
  emeraldAfghaniDress: '/assets/aistudio/Screenshot_2026-12-15_225954_48f68011.png',
  blackCoinAfghaniDress: '/assets/aistudio/Screenshot_2026-12-15_225943_764036d0.png',
  plumVelvetSuit: '/src/assets/images/marjani_velvet_plum_suit_1797363643730.jpg',
  ivoryAnarkali: '/src/assets/images/marjani_anarkali_ivory_1797363644378.jpg',
  tealCoordSet: '/src/assets/images/marjani_teal_coord_set_1797363641322.jpg',
  jhumkaEarrings: '/src/assets/images/marjani_jhumka_earrings_1797363644294.jpg',
  emeraldChoker: '/src/assets/images/marjani_emerald_choker_1797363644841.jpg',
  crimsonVelvetShawl: '/src/assets/images/marjani_crimson_velvet_shawl_1797363644003.jpg',
  heroPoster: '/src/assets/images/marjani_hero_poster_1796671489168.jpg',
  storyPoster: '/src/assets/images/marjani_story_poster_1796671489826.jpg',
};

export const HERO_TRIPTYCH_REELS = [
  {
    id: 'reel-velvet-red',
    eyebrow: 'Velvet Edit',
    title: 'Crimson & Maroon Velvet Suits',
    subtitle: 'Gold Zardozi & Salwar Ensembles',
    videoSrc: MEDIA_ASSETS.velvetRedReel,
    posterSrc: MEDIA_ASSETS.crimsonVelvetShawl,
    loopEndSec: 13.4,
    categoryLink: '/shop?category=Velvet+Suits',
    ctaLabel: 'Shop Velvet Suits',
  },
  {
    id: 'reel-midnight-embroidered',
    eyebrow: 'Heritage Festive',
    title: 'Midnight Embroidered Suit',
    subtitle: 'Hand-Embroidered Sleeves & Bangles',
    videoSrc: MEDIA_ASSETS.blackEmbroideredReel,
    posterSrc: MEDIA_ASSETS.blackCoinAfghaniDress,
    loopEndSec: 16.3,
    categoryLink: '/shop?category=Traditional+Dresses',
    ctaLabel: 'Shop Dresses',
  },
  {
    id: 'reel-afghani-rings',
    eyebrow: 'In Stock Now',
    title: 'Afghani Ghungroo Rings',
    subtitle: '12 Handcrafted Stone Shades',
    videoSrc: MEDIA_ASSETS.afghaniRingsReel,
    posterSrc: MEDIA_ASSETS.heroPoster,
    loopEndSec: 20.0,
    categoryLink: '/shop?category=Afghani+Rings',
    ctaLabel: 'Shop Rings',
  },
];

export const CATEGORY_TILES = [
  {
    id: 'Traditional Dresses',
    title: 'Afghani & Anarkalis',
    subtitle: 'Mirror-Work & Border Trim',
    image: MEDIA_ASSETS.blackCoinAfghaniDress,
    isVideo: false,
  },
  {
    id: 'Velvet Suits',
    title: 'Velvet Edit',
    subtitle: '3-Piece Suits & Shawls',
    image: MEDIA_ASSETS.plumVelvetSuit,
    isVideo: false,
  },
  {
    id: 'Co-ord Sets',
    title: 'Silk Co-ords',
    subtitle: 'Artisanal Daily Formals',
    image: MEDIA_ASSETS.tealCoordSet,
    isVideo: false,
  },
  {
    id: 'Fine Jewelry',
    title: 'Heritage Jewelry',
    subtitle: 'Jhumkas, Chokers & Gold',
    image: MEDIA_ASSETS.jhumkaEarrings,
    isVideo: false,
  },
];

// Featured Studio Video Releases
export const FEATURED_RELEASES = [
  {
    id: 'velvet-3-piece-suit',
    name: 'Velvet 3-Piece Embroidered Suit',
    category: 'Velvet Suits',
    material: 'Soft Plush Velvet · Chiffon Piko Dupatta · Plain Trouser',
    price: 185,
    videoSrc: MEDIA_ASSETS.velvetSuitVideo,
    image: MEDIA_ASSETS.plumVelvetSuit,
    tag: 'PRE-ORDER',
    variants: [
      'Deep Plum (M)',
      'Midnight Black (M)',
      'Emerald Green (L)',
      'Sapphire Blue (L)',
      'Royal Maroon (XL)',
    ],
    swatches: [
      { label: 'Deep Plum (M)', color: '#3F1D45' },
      { label: 'Midnight Black (M)', color: '#1F1E1C' },
      { label: 'Emerald Green (L)', color: '#184A3A' },
      { label: 'Sapphire Blue (L)', color: '#1A365D' },
      { label: 'Royal Maroon (XL)', color: '#6E1D2A' },
    ],
    description:
      'Intricately embroidered neckline and sleeve detailing crafted on rich soft velvet, complete with a chiffon dupatta with piko border and tailored plain velvet trouser.',
  },
  {
    id: 'afghani-ghungroo-ring',
    name: 'Handmade Afghani Statement Ring',
    category: 'Afghani Rings',
    material: 'Oxidized Silver Tone · Hand-Set Stones · Ghungroo Drops',
    price: 45,
    videoSrc: MEDIA_ASSETS.afghaniRingsVideo,
    image: MEDIA_ASSETS.heroPoster,
    tag: 'HANDMADE',
    variants: [
      'Royal Lapis Blue',
      'Burnt Terracotta',
      'Vibrant Tangerine',
      'Emerald Jade',
      'Warm Ivory',
      'Turquoise Sky',
    ],
    swatches: [
      { label: 'Royal Lapis Blue', color: '#1D3E8A' },
      { label: 'Burnt Terracotta', color: '#9C4D2A' },
      { label: 'Vibrant Tangerine', color: '#D96B27' },
      { label: 'Emerald Jade', color: '#1E6F4E' },
      { label: 'Warm Ivory', color: '#E8DFC5' },
      { label: 'Turquoise Sky', color: '#2B8EAD' },
    ],
    description:
      'One-of-a-kind Afghani three-stone statement rings accented with delicate metallic ghungroo bells, handcrafted to pair effortlessly with festive and everyday looks.',
  },
];

// Full Boutique Apparel & Dresses Catalog (6 pieces)
export const APPAREL_PRODUCTS = [
  {
    id: 'midnight-coin-afghani-gown',
    name: 'Midnight Velvet-Trim Afghani Gown',
    category: 'Traditional Dresses',
    material: 'Hand-Mirror Bodice · Geometric Print · Gold Coin & Velvet Trim',
    price: 175,
    image: MEDIA_ASSETS.blackCoinAfghaniDress,
    tag: 'BEST SELLER',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Midnight & Crimson', color: '#1F1E1C' },
      { label: 'Crimson Velvet', color: '#9B1B1B' },
      { label: 'Antique Gold Trim', color: '#C6A15B' },
    ],
    description:
      'Floor-length geometric black and jewel-toned Afghani dress featuring an artisanal mirror-work neckline and rich crimson velvet sleeve and hem borders accented with gold coin tassels.',
  },
  {
    id: 'emerald-floral-afghani-set',
    name: 'Emerald Floral Afghani Ensemble',
    category: 'Traditional Dresses',
    material: 'Mirror-Embroidered Yoke · Pom-Pom Border · Shalwar & Cap',
    price: 160,
    image: MEDIA_ASSETS.emeraldAfghaniDress,
    tag: 'NEW ARRIVAL',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Emerald & Magenta', color: '#176E3A' },
      { label: 'Magenta Accent', color: '#C2186A' },
    ],
    description:
      'Vibrant emerald green floral-printed frock paired with a vivid magenta shalwar, traditional embroidered yoke, playful magenta pom-pom edging, and matching embroidered cap.',
  },
  {
    id: 'amira-plum-velvet-suit',
    name: 'Amira Plum Velvet 3-Piece Suit',
    category: 'Velvet Suits',
    material: 'Plush Silk Velvet · Zardozi Neckline · Chiffon Dupatta',
    price: 195,
    image: MEDIA_ASSETS.plumVelvetSuit,
    tag: 'WINTER EDIT',
    variants: ['S', 'M', 'L', 'XL'],
    swatches: [
      { label: 'Deep Plum', color: '#431D3B' },
      { label: 'Antique Gold', color: '#C6A15B' },
    ],
    description:
      'Deep wine-plum velvet tunic finished with fine antique gold zardozi embroidery along the neckline and hem, paired with straight velvet trousers and an embroidered chiffon dupatta.',
  },
  {
    id: 'noorani-ivory-anarkali',
    name: 'Noorani Ivory Champagne Anarkali',
    category: 'Traditional Dresses',
    material: 'Flowing Georgette · Champagne Embroidery · Organza Dupatta',
    price: 210,
    image: MEDIA_ASSETS.ivoryAnarkali,
    tag: 'FESTIVE EDIT',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Warm Ivory', color: '#EFE7D8' },
      { label: 'Champagne Gold', color: '#C6A15B' },
    ],
    description:
      'Graceful flared ivory pishwas dress illuminated with subtle champagne threadwork along the bodice, sleeves, and sweeping hemline, finished with a scalloped organza dupatta.',
  },
  {
    id: 'botanical-teal-coord',
    name: 'Marjani Botanical Teal Co-ord Set',
    category: 'Co-ord Sets',
    material: 'Silk-Cotton Blend · Hand-Embroidered Collar · Wide Trousers',
    price: 155,
    image: MEDIA_ASSETS.tealCoordSet,
    tag: 'NEW ARRIVAL',
    variants: ['S', 'M', 'L', 'XL'],
    swatches: [
      { label: 'Botanical Teal', color: '#1F494D' },
      { label: 'Gold Threadwork', color: '#C6A15B' },
    ],
    description:
      'Signature deep teal two-piece co-ord inspired by the Marjani palette, tailored with delicate floral sleeve and pocket embroidery and effortless wide-leg drape.',
  },
  {
    id: 'rani-crimson-velvet-shawl',
    name: 'Rani Crimson Embroidered Velvet Shawl',
    category: 'Velvet Suits',
    material: 'Micro-Plush Velvet · Heritage Paisley Gold Border',
    price: 135,
    image: MEDIA_ASSETS.crimsonVelvetShawl,
    tag: 'LIMITED RUN',
    variants: ['Full Shawl (2.5 yd)'],
    swatches: [
      { label: 'Crimson Maroon', color: '#6E141E' },
      { label: 'Antique Zari', color: '#C6A15B' },
    ],
    description:
      'Sumptuous crimson velvet wrap framed with heritage paisley motifs in antique zari, crafted to drape effortlessly over ivory anarkalis and formal ensembles.',
  },
];

// Full Fine Jewelry & Statement Adornment Catalog (6 pieces)
export const PRODUCTS = [
  {
    id: 'kundan-pearl-jhumkas',
    name: 'Kundan Pearl Bridal Jhumkas',
    category: 'Fine Jewelry',
    subCategory: 'Earrings',
    material: 'Antique Gold Finish · Kundan Stones · Pearl Tassels',
    price: 85,
    image: MEDIA_ASSETS.jhumkaEarrings,
    tag: 'BEST SELLER',
    variants: ['Standard Pair'],
    swatches: [
      { label: 'Antique Gold & Pearl', color: '#C6A15B' },
      { label: 'Ruby & Emerald', color: '#8A243B' },
    ],
    description:
      'Handcrafted heirloom-style dome jhumkas crowned with uncut kundan stones and delicate cascading freshwater pearl tassels.',
  },
  {
    id: 'rukh-emerald-choker',
    name: 'Rukh Emerald Gold Choker Set',
    category: 'Fine Jewelry',
    subCategory: 'Necklaces',
    material: 'Faceted Emerald Glass · Filigree Antique Gold · Matching Studs',
    price: 145,
    image: MEDIA_ASSETS.emeraldChoker,
    tag: 'NEW ARRIVAL',
    variants: ['Choker + Studs'],
    swatches: [
      { label: 'Emerald & Gold', color: '#1B5E3F' },
      { label: 'Antique Gold', color: '#C6A15B' },
    ],
    description:
      'Sculpted oval emerald-green cabochons set inside ornate filigree gold links, accompanied by matching pear-drop stud earrings.',
  },
  {
    id: 'noor-crescent-pendant',
    name: 'Noor Crescent Pearl Pendant',
    category: 'Fine Jewelry',
    subCategory: 'Necklaces',
    material: '18k Gold Vermeil · Freshwater Pearl',
    price: 165,
    image: '/src/assets/images/product_noor_necklace_1796671489535.jpg',
    tag: 'BEST SELLER',
    variants: ['16 in', '18 in', '20 in'],
    swatches: [
      { label: '18k Gold & Pearl', color: '#C6A15B' },
      { label: 'Warm Pearl', color: '#F3ECE1' },
    ],
    description:
      'A hand-hammered 18k gold vermeil crescent cradling a luminous natural freshwater pearl, designed to catch warm light from dawn through evening.',
  },
  {
    id: 'sana-baroque-hoops',
    name: 'Sana Baroque Pearl Hoops',
    category: 'Fine Jewelry',
    subCategory: 'Earrings',
    material: 'Brushed 18k Gold · Baroque Pearl',
    price: 140,
    image: '/src/assets/images/product_sana_earrings_1796671489163.jpg',
    tag: 'NEW ARRIVAL',
    variants: ['14mm Drop', '18mm Drop'],
    swatches: [
      { label: 'Brushed Gold', color: '#C6A15B' },
      { label: 'Ivory Pearl', color: '#EFE8DB' },
    ],
    description:
      'Satin-brushed gold huggie hoops finished with removable organic baroque pearls for effortless day-to-evening versatility.',
  },
  {
    id: 'zara-hammered-cuff',
    name: 'Zara Sculpted Gold Cuff',
    category: 'Fine Jewelry',
    subCategory: 'Bracelets',
    material: 'Solid Recycled Brass · 18k Gold Plate',
    price: 195,
    image: '/src/assets/images/product_zara_cuff_1796671490001.jpg',
    tag: 'ARTISAN PIECE',
    variants: ['S / M', 'M / L'],
    swatches: [{ label: 'Hammered Gold', color: '#C6A15B' }],
    description:
      'An architectural open-cuff silhouette shaped by hand with subtle facetwork that reflects sunlight like calm water.',
  },
  {
    id: 'mehr-dome-signet',
    name: 'Mehr Brushed Dome Signet',
    category: 'Fine Jewelry',
    subCategory: 'Rings',
    material: '18k Gold Vermeil · Satin Finish',
    price: 125,
    image: '/src/assets/images/product_mehr_ring_1796671489505.jpg',
    tag: 'ARTISAN PIECE',
    variants: ['Size 5', 'Size 6', 'Size 7', 'Size 8'],
    swatches: [{ label: 'Satin Gold', color: '#C6A15B' }],
    description:
      'A balanced brushed-gold dome signet paired with a slender stacking band, proportioned for everyday comfort and timeless poise.',
  },
];

export const SIZE_GUIDE_ROWS = [
  { size: 'Small (S)', chest: '36"', waist: '30"', length: '44" – 52"' },
  { size: 'Medium (M)', chest: '39"', waist: '33"', length: '45" – 53"' },
  { size: 'Large (L)', chest: '42"', waist: '36"', length: '46" – 54"' },
  { size: 'Extra Large (XL)', chest: '45"', waist: '39"', length: '47" – 55"' },
];

export const WHY_MARJANI_PILLARS = [
  {
    index: '01',
    title: 'Artisanal Craftsmanship',
    description:
      'Every velvet suit, Afghani dress, and statement ring is treated like rare ocean coral — richly detailed and never mass produced.',
  },
  {
    index: '02',
    title: 'Surrey, BC Boutique Care',
    description:
      'Personal sizing advice, shade checks, and bespoke pre-order support directly over WhatsApp (+1 604-719-1321).',
  },
  {
    index: '03',
    title: 'Curated Rich Colors',
    description:
      'Deep emerald, jewel plum, midnight black, and natural freshwater pearl tones chosen to celebrate every complexion.',
  },
  {
    index: '04',
    title: 'Made for Every Beautiful You',
    description:
      'Thoughtful fits from Small to Custom tailoring, crafted to make every celebration and daily moment feel luminous.',
  },
];

export const INSTAGRAM_GALLERY = [
  {
    id: 'ig-1',
    image: MEDIA_ASSETS.blackCoinAfghaniDress,
    caption: 'Midnight Velvet-Trim Afghani Gown — available via @MarjaniOfficial.',
  },
  {
    id: 'ig-2',
    image: MEDIA_ASSETS.plumVelvetSuit,
    caption: 'Amira Plum Velvet 3-Piece Suit — Winter Edit.',
  },
  {
    id: 'ig-3',
    image: MEDIA_ASSETS.jhumkaEarrings,
    caption: 'Kundan Pearl Bridal Jhumkas — handcrafted detail.',
  },
  {
    id: 'ig-4',
    image: MEDIA_ASSETS.storyImage,
    caption: 'The Story Behind Marjani — Surrey, BC, Canada.',
  },
];

export const PROMO_OFFER = {
  code: 'MARJANI10',
  discountPercent: 10,
  label: '10% OFF First Order',
  subtitle: 'Enjoy 10% off Velvet 3-Piece Suits, Traditional Dresses & Handmade Jewelry.',
};

export const CLIENT_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Ayesha K.',
    city: 'Surrey, BC',
    rating: 5,
    item: 'Velvet 3-Piece Embroidered Suit',
    quote:
      'The velvet fabric feels ultra plush and the neckline embroidery looks even richer in person. WhatsApp sizing help made ordering effortless.',
  },
  {
    id: 'rev-2',
    author: 'Zainab M.',
    city: 'Vancouver, BC',
    rating: 5,
    item: 'Midnight Velvet-Trim Afghani Gown',
    quote:
      'Wore the coin-trim Afghani dress to a family dholki and everyone asked where it was from. Truly crafted with love.',
  },
  {
    id: 'rev-3',
    author: 'Sana R.',
    city: 'Burnaby, BC',
    rating: 5,
    item: 'Afghani Ghungroo Ring & Jhumkas',
    quote:
      'Ordered three shades of the ghungroo rings and the kundan pearl jhumkas—packaged beautifully and lightweight enough for all evening.',
  },
];

export const ALL_CATALOG_ITEMS = [
  ...APPAREL_PRODUCTS,
  ...PRODUCTS,
  ...FEATURED_RELEASES,
];

