export const BRAND = {
  name: 'Marjani',
  tagline: 'Made for Every Beautiful You',
  subtitle: 'A Treasure of Nature, Made with Love',
  location: 'Surrey, BC, Canada',
  whatsappDisplay: '+1 604-719-1321',
  whatsappUrl: 'https://wa.me/16047191321',
  instagramHandle: '@MarjaniOfficial',
  instagramUrl: 'https://www.instagram.com/marjaniofficial/',
};

export const MEDIA_ASSETS = {
  logoUrl: '/assets/aistudio/IMG-20261207-WA0014_128fcf6d.jpg',
  introVideo: '/assets/aistudio/WhatsApp_Video_2026-12-15_at_11.58.27_PM_fb6bbb71.mp4',
  velvetLookbookVideo: '/assets/aistudio/VID_20261207_103616_336_31567e13.mp4',
  velvetSuitVideo: '/assets/aistudio/VID_20261207_103705_936_e26c0b75.mp4',
  afghaniRingsVideo: '/assets/aistudio/VID_20261207_103649_366_2de2b02b.mp4',
  storyVideo: '/assets/aistudio/VID_20261207_103435_505_ca52f7d2.mp4',
  storyImage: '/assets/aistudio/marjani_story_frame.jpg',
  emeraldAfghaniDress: '/assets/aistudio/Screenshot_2026-12-15_225954_48f68011.png',
  blackCoinAfghaniDress: '/assets/aistudio/Screenshot_2026-12-15_225943_764036d0.png',
  heroPoster: '/src/assets/images/marjani_hero_poster_1796671489168.jpg',
  storyPoster: '/src/assets/images/marjani_story_poster_1796671489826.jpg',
};

// Featured Studio Video Releases
export const FEATURED_RELEASES = [
  {
    id: 'velvet-3-piece-suit',
    name: 'Velvet 3-Piece Embroidered Suit',
    category: 'Velvet Suits',
    material: 'Soft Plush Velvet · Chiffon Piko Dupatta · Plain Trouser',
    price: 185,
    videoSrc: MEDIA_ASSETS.velvetSuitVideo,
    image: MEDIA_ASSETS.heroPoster,
    tag: 'Pre-Order · Limited Stock',
    variants: [
      'Deep Plum (Medium)',
      'Midnight Black (Medium)',
      'Emerald Green (Large)',
      'Sapphire Blue (Large)',
      'Royal Maroon (Extra Large)',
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
    tag: 'Handmade with Love',
    variants: [
      'Royal Lapis Blue',
      'Burnt Terracotta',
      'Vibrant Tangerine',
      'Emerald Jade',
      'Warm Ivory',
      'Turquoise Sky',
    ],
    description:
      'One-of-a-kind Afghani three-stone statement rings accented with delicate metallic ghungroo bells, handcrafted to pair effortlessly with festive and everyday looks.',
  },
];

// Traditional Afghani Dresses Collection (Uploaded Storefront Photos)
export const AFGHANI_DRESSES = [
  {
    id: 'emerald-floral-afghani-set',
    name: 'Emerald Floral Afghani Ensemble',
    category: 'Traditional Dresses',
    material: 'Mirror-Embroidered Yoke · Pom-Pom Border · Shalwar & Cap',
    price: 160,
    image: MEDIA_ASSETS.emeraldAfghaniDress,
    tag: 'Custom & In-Stock',
    variants: ['Small', 'Medium', 'Large', 'Custom Fit'],
    description:
      'Vibrant emerald green floral-printed frock paired with a vivid magenta shalwar, traditional embroidered yoke, playful magenta pom-pom edging, and matching embroidered cap.',
  },
  {
    id: 'midnight-coin-afghani-gown',
    name: 'Midnight Velvet-Trim Afghani Gown',
    category: 'Traditional Dresses',
    material: 'Hand-Mirror Bodice · Geometric Print · Gold Coin & Velvet Trim',
    price: 175,
    image: MEDIA_ASSETS.blackCoinAfghaniDress,
    tag: 'Limited Edition',
    variants: ['Small', 'Medium', 'Large', 'Custom Fit'],
    description:
      'Floor-length geometric black and jewel-toned Afghani dress featuring an artisanal mirror-work neckline and rich crimson velvet sleeve and hem borders accented with gold coin tassels.',
  },
];

// Curated Jewelry Collection (Sample showcase collection)
export const PRODUCTS = [
  {
    id: 'noor-crescent-pendant',
    name: 'Noor Crescent Pearl Pendant',
    category: 'Necklaces',
    material: '18k Gold Vermeil · Freshwater Pearl',
    price: 165,
    image: '/src/assets/images/product_noor_necklace_1796671489535.jpg',
    tag: 'Sample Piece',
    variants: ['16 in Chain', '18 in Chain', '20 in Chain'],
    description:
      'A hand-hammered 18k gold vermeil crescent cradling a luminous natural freshwater pearl, designed to catch warm light from dawn through evening.',
  },
  {
    id: 'sana-baroque-hoops',
    name: 'Sana Baroque Pearl Hoops',
    category: 'Earrings',
    material: 'Brushed 18k Gold · Baroque Pearl',
    price: 140,
    image: '/src/assets/images/product_sana_earrings_1796671489163.jpg',
    tag: 'Sample Piece',
    variants: ['14mm Drop', '18mm Drop'],
    description:
      'Satin-brushed gold huggie hoops finished with removable organic baroque pearls for effortless day-to-evening versatility.',
  },
  {
    id: 'zara-hammered-cuff',
    name: 'Zara Sculpted Gold Cuff',
    category: 'Bracelets',
    material: 'Solid Recycled Brass · 18k Gold Plate',
    price: 195,
    image: '/src/assets/images/product_zara_cuff_1796671490001.jpg',
    tag: 'Sample Piece',
    variants: ['Small / Medium', 'Medium / Large'],
    description:
      'An architectural open-cuff silhouette shaped by hand with subtle facetwork that reflects sunlight like calm water.',
  },
  {
    id: 'mehr-dome-signet',
    name: 'Mehr Brushed Dome Signet',
    category: 'Rings',
    material: '18k Gold Vermeil · Satin Finish',
    price: 125,
    image: '/src/assets/images/product_mehr_ring_1796671489505.jpg',
    tag: 'Sample Piece',
    variants: ['Size 5', 'Size 6', 'Size 7', 'Size 8'],
    description:
      'A balanced brushed-gold dome signet paired with a slender stacking band, proportioned for everyday comfort and timeless poise.',
  },
];

export const WHY_MARJANI_PILLARS = [
  {
    index: '01',
    title: 'Premium Quality',
    description:
      'From plush embroidered velvet and chiffon dupattas to hand-set jewelry stones, every material is chosen for richness and lasting wear.',
  },
  {
    index: '02',
    title: 'Elegant Designs',
    description:
      'Timeless silhouettes combining heritage embroidery, traditional jhumka and Afghani motifs, and effortless modern grace.',
  },
  {
    index: '03',
    title: 'Beautiful Craftsmanship',
    description:
      'No mass production — each piece of clothing and handmade jewelry is treated like ocean coral: carefully crafted and one-of-a-kind.',
  },
  {
    index: '04',
    title: 'Made for Every Beautiful You',
    description:
      'Thoughtful sizing, rich jewel tones, and expressive accessories created to celebrate individuality and personal style.',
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
    image: MEDIA_ASSETS.emeraldAfghaniDress,
    caption: 'Emerald Floral Afghani Ensemble — traditional detail & rich color.',
  },
  {
    id: 'ig-3',
    image: '/src/assets/images/product_noor_necklace_1796671489535.jpg',
    caption: 'Carefully crafted treasures made with love.',
  },
  {
    id: 'ig-4',
    image: MEDIA_ASSETS.storyImage,
    caption: 'The Story Behind Marjani — Surrey, BC, Canada.',
  },
];
