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
  introVideo: '/assets/optimized/intro_fast.mp4',
  velvetLookbookVideo: '/assets/optimized/velvet_red_fast.mp4',
  velvetRedReel: '/assets/optimized/velvet_red_fast.mp4',
  blackEmbroideredReel: '/assets/optimized/black_suit_fast.mp4',
  afghaniRingsReel: '/assets/optimized/afghani_rings_fast.mp4',
  velvetSuitVideo: '/assets/optimized/velvet_suit_catalog_fast.mp4',
  afghaniRingsVideo: '/assets/optimized/afghani_rings_catalog_fast.mp4',
  storyVideo: '/assets/aistudio/VID_20261207_103435_505_ca52f7d2.mp4',
  storyImage: '/assets/aistudio/marjani_story_frame.jpg',
  blackCoinAfghaniDress: '/assets/optimized/black_coin_dress.jpg',
  blackCoinAngle: '/assets/optimized/black_coin_angle.jpg',
  blackCoinDetail: '/assets/optimized/black_coin_detail.jpg',
  // User-uploaded real boutique photography
  emeraldAfghaniReal1: '/assets/optimized/emerald_afghani_real_1.jpg',
  emeraldAfghaniReal2: '/assets/optimized/emerald_afghani_real_2.jpg',
  saffronAfghaniFront: '/assets/optimized/saffron_afghani_front.jpg',
  saffronAfghaniDetail: '/assets/optimized/saffron_afghani_detail.jpg',
  royalBanarasiAfghani: '/assets/optimized/royal_banarasi_afghani.jpg',
  obsidianPeacockAfghani: '/assets/optimized/obsidian_peacock_afghani.jpg',
  raniMarigoldBanarasi: '/assets/optimized/rani_marigold_banarasi.jpg',
  cobaltLaceAfghani: '/assets/optimized/cobalt_lace_afghani.jpg',
  noirRoseAfghani: '/assets/optimized/noir_rose_afghani.jpg',
  turquoiseCoralAfghani: '/assets/optimized/turquoise_coral_afghani.jpg',
  fuchsiaVelvetAfghani: '/assets/optimized/fuchsia_velvet_afghani.jpg',
  midnightTangerineAfghani: '/assets/optimized/midnight_tangerine_afghani.jpg',
  violetBanarasiAfghani: '/assets/optimized/violet_banarasi_afghani.jpg',
  emeraldAfghaniMannequin: '/assets/optimized/emerald_afghani_mannequin.jpg',
  obsidianEarringsDisplay: '/assets/optimized/obsidian_earrings_display.jpg',
  obsidianEarringsHand: '/assets/optimized/obsidian_earrings_hand.jpg',
  obsidianEarringsCloseup: '/assets/optimized/obsidian_earrings_closeup.jpg',
  emeraldEarringsFront: '/assets/optimized/emerald_earrings_front.jpg',
  emeraldEarringsSide: '/assets/optimized/emerald_earrings_side.jpg',
  yellowEarringsFront: '/assets/optimized/yellow_earrings_front.jpg',
  yellowEarringsAngle: '/assets/optimized/yellow_earrings_angle.jpg',
  yellowEarringsSide: '/assets/optimized/yellow_earrings_side.jpg',
  orangeEarringsFront: '/assets/optimized/orange_earrings_front.jpg',
  orangeEarringsSide: '/assets/optimized/orange_earrings_side.jpg',
  ringSunburstYellow: '/assets/optimized/ring_sunburst_yellow.jpg',
  ringEmeraldStar: '/assets/optimized/ring_emerald_star.jpg',
  ringCobaltLotus: '/assets/optimized/ring_cobalt_lotus.jpg',
  ringRainbowStar: '/assets/optimized/ring_rainbow_star.jpg',
  ringTurquoiseGhungroo: '/assets/optimized/ring_turquoise_ghungroo.jpg',
  // Frames extracted directly from real catalog videos
  velvetSuitVideo1: '/assets/optimized/velvet_suit_video_1.jpg',
  velvetSuitVideo2: '/assets/optimized/velvet_suit_video_2.jpg',
  velvetSuitVideo3: '/assets/optimized/velvet_suit_video_3.jpg',
  afghaniRingVideoBlue: '/assets/optimized/afghani_ring_video_blue.jpg',
  afghaniRingVideoGreen: '/assets/optimized/afghani_ring_video_green.jpg',
  afghaniRingVideoIvory: '/assets/optimized/afghani_ring_video_ivory.jpg',
};

export const HERO_TRIPTYCH_REELS = [
  {
    id: 'reel-velvet-red',
    productId: 'fuchsia-velvet-afghani-gown',
    eyebrow: 'Velvet Edit',
    title: 'Crimson & Velvet Ensembles',
    subtitle: 'Handcrafted Borders & Lacework',
    videoSrc: MEDIA_ASSETS.velvetRedReel,
    posterSrc: MEDIA_ASSETS.fuchsiaVelvetAfghani,
    categoryLink: '/shop?category=Velvet+Suits',
    ctaLabel: 'Shop Velvet Suits',
  },
  {
    id: 'reel-midnight-embroidered',
    productId: 'midnight-coin-afghani-gown',
    eyebrow: 'Heritage Festive',
    title: 'Midnight Embroidered Suit',
    subtitle: 'Hand-Embroidered Sleeves & Coins',
    videoSrc: MEDIA_ASSETS.blackEmbroideredReel,
    posterSrc: MEDIA_ASSETS.blackCoinAfghaniDress,
    categoryLink: '/shop?category=Traditional+Dresses',
    ctaLabel: 'Shop Dresses',
  },
  {
    id: 'reel-afghani-rings',
    productId: 'afghani-ghungroo-ring',
    eyebrow: 'In Stock Now',
    title: 'Afghani Ghungroo Rings',
    subtitle: 'Handcrafted Stone & Bell Designs',
    videoSrc: MEDIA_ASSETS.afghaniRingsReel,
    posterSrc: MEDIA_ASSETS.afghaniRingVideoBlue,
    categoryLink: '/shop?category=Afghani+Rings',
    ctaLabel: 'Shop Rings',
  },
];

export const OCCASION_FILTERS = [
  'All Occasions',
  'Eid & Festive',
  'Mehndi & Dholki',
  'Everyday Luxe',
];

export function getCareInstructions(category) {
  if (category === 'Velvet Suits') {
    return [
      'Dry clean only to preserve the plush velvet pile and antique zari sheen.',
      'Steam lightly from the reverse side using low heat — never press directly on embroidery.',
      'Store hung or folded inside a breathable muslin garment bag away from direct sunlight.',
    ];
  }
  if (category === 'Traditional Dresses' || category === 'Co-ord Sets') {
    return [
      'Gentle dry clean recommended to protect mirror-work, coin tassels, and pom-pom borders.',
      'Handle hand-embellished yokes with care and steam gently from the inside.',
      'Fold flat with acid-free tissue between heavy border trims when storing.',
    ];
  }
  return [
    'Keep Afghani ghungroo rings, kundan pieces, and 18k vermeil away from water, lotion, and perfume.',
    'Wipe softly with the included microfiber cloth after each wear to maintain warmth and luster.',
    'Store each jewelry piece separately inside an airtight pouch to prevent friction.',
  ];
}

export const CATEGORY_TILES = [
  {
    id: 'Traditional Dresses',
    title: 'Afghani Dresses',
    subtitle: 'Mirror-Work & Border Trim',
    image: MEDIA_ASSETS.emeraldAfghaniReal1,
    isVideo: false,
  },
  {
    id: 'Velvet Suits',
    title: 'Velvet & Festive',
    subtitle: 'Embroidered Suits & Borders',
    image: MEDIA_ASSETS.fuchsiaVelvetAfghani,
    isVideo: false,
  },
  {
    id: 'Afghani Rings',
    title: 'Afghani Rings',
    subtitle: 'Ghungroo & Floral Stones',
    image: MEDIA_ASSETS.ringTurquoiseGhungroo,
    isVideo: false,
  },
  {
    id: 'Fine Jewelry',
    title: 'Filigree Earrings',
    subtitle: 'Handcrafted Stone Drops',
    image: MEDIA_ASSETS.obsidianEarringsDisplay,
    isVideo: false,
  },
];

// Featured Studio Video Releases
export const FEATURED_RELEASES = [
  {
    id: 'velvet-3-piece-suit',
    name: 'Velvet 3-Piece Embroidered Suit',
    category: 'Velvet Suits',
    occasion: 'Eid & Festive',
    material: 'Soft Plush Velvet · Chiffon Piko Dupatta · Plain Trouser',
    price: 185,
    videoSrc: MEDIA_ASSETS.velvetSuitVideo,
    image: MEDIA_ASSETS.velvetSuitVideo1,
    images: [
      { src: MEDIA_ASSETS.velvetSuitVideo1, label: 'Collection' },
      { src: MEDIA_ASSETS.velvetSuitVideo2, label: 'All 7 Shades' },
      { src: MEDIA_ASSETS.velvetSuitVideo3, label: 'Close-Up Details' },
    ],
    fitNote: 'Straight tailored silhouette · True to size · Custom length available',
    origin: 'Hand-finished artisan studio · Dispatched from Surrey, BC',
    deliveryInfo: 'Pre-order piece · Estimated dispatch in 10–14 business days across Canada & USA.',
    highlights: [
      'Plush micro-silk velvet kameez with antique gold zardozi neckline & cuffs',
      'Matching straight-cut velvet trouser with relaxed ankle drape',
      'Lightweight chiffon dupatta finished with fine piko & gold lace edging',
      'Available in 5 jewel tones with complimentary WhatsApp sizing guidance',
    ],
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
    occasion: 'Mehndi & Dholki',
    material: 'Oxidized Silver Tone · Hand-Set Stones · Ghungroo Drops',
    price: 45,
    videoSrc: MEDIA_ASSETS.afghaniRingsVideo,
    image: MEDIA_ASSETS.afghaniRingVideoBlue,
    images: [
      { src: MEDIA_ASSETS.afghaniRingVideoBlue, label: 'Royal Lapis' },
      { src: MEDIA_ASSETS.afghaniRingVideoGreen, label: 'Emerald Jade' },
      { src: MEDIA_ASSETS.afghaniRingVideoIvory, label: 'Warm Ivory' },
    ],
    fitNote: 'Open adjustable band · Comfortably fits ring sizes 5–9',
    origin: 'Handcrafted artisan jewelry · Stocked in Surrey, BC',
    deliveryInfo: 'In stock now · Dispatches within 1–2 business days or local Surrey pickup.',
    highlights: [
      'Three-stone hand-set cabochon crown framed in antique filigree',
      'Delicate oxidized ghungroo bell drops that catch soft movement',
      'Lightweight adjustable band for all-evening festive comfort',
      'Presented in a soft Marjani keepsake pouch ready for gifting',
    ],
    tag: 'HANDMADE',
    variants: [
      'Royal Lapis Blue',
      'Emerald Jade',
      'Warm Ivory',
      'Burnt Terracotta',
      'Vibrant Tangerine',
      'Turquoise Sky',
    ],
    swatches: [
      { label: 'Royal Lapis Blue', color: '#1D3E8A' },
      { label: 'Emerald Jade', color: '#1E6F4E' },
      { label: 'Warm Ivory', color: '#E8DFC5' },
      { label: 'Burnt Terracotta', color: '#9C4D2A' },
      { label: 'Vibrant Tangerine', color: '#D96B27' },
      { label: 'Turquoise Sky', color: '#2B8EAD' },
    ],
    description:
      'One-of-a-kind handcrafted Afghani three-stone statement rings accented with delicate metallic ghungroo bells, captured directly from our studio showcase.',
  },
];

// Full Boutique Apparel & Dresses Catalog (12 real pieces)
export const APPAREL_PRODUCTS = [
  {
    id: 'midnight-coin-afghani-gown',
    name: 'Midnight Velvet-Trim Afghani Gown',
    category: 'Traditional Dresses',
    occasion: 'Mehndi & Dholki',
    material: 'Hand-Mirror Bodice · Geometric Print · Gold Coin & Velvet Trim',
    price: 175,
    image: MEDIA_ASSETS.blackCoinAfghaniDress,
    images: [
      { src: MEDIA_ASSETS.blackCoinAfghaniDress, label: 'Front' },
      { src: MEDIA_ASSETS.blackCoinAngle, label: 'Side Flare' },
      { src: MEDIA_ASSETS.blackCoinDetail, label: 'Mirror & Coin' },
    ],
    fitNote: 'Floor-length flared kalidar cut · Full movement · Custom fit available',
    origin: 'Heritage Afghani craft · Curated by Marjani, Surrey BC',
    deliveryInfo: 'Ships within 3–5 business days across Canada & USA · Local pickup available.',
    highlights: [
      'Authentic multi-color hand-mirror & geometric embroidered bodice',
      'Rich crimson velvet cuff and sweeping hem borders',
      'Hand-stitched antique gold coin tassels that shimmer with movement',
      'Full flared skirt silhouette designed for Mehndi, Dholki & festive nights',
    ],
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
    occasion: 'Mehndi & Dholki',
    material: 'Mirror-Embroidered Yoke · Pom-Pom Border · Flared Frock',
    price: 160,
    image: MEDIA_ASSETS.emeraldAfghaniReal1,
    images: [
      { src: MEDIA_ASSETS.emeraldAfghaniReal1, label: 'Front' },
      { src: MEDIA_ASSETS.emeraldAfghaniReal2, label: 'Courtyard View' },
      { src: MEDIA_ASSETS.emeraldAfghaniMannequin, label: 'Full Garment' },
    ],
    fitNote: 'Flared gathered frock with bell sleeves · True to size · Custom fit available',
    origin: 'Hand-embroidered festive studio · Surrey, BC',
    deliveryInfo: 'Ships within 3–5 business days · Custom tailoring option included.',
    highlights: [
      'Vibrant emerald floral print with pleated flared silhouette',
      'Colorful butterfly mirror-work yoke with geometric border stitching',
      'Playful magenta pom-pom edging along bell sleeves and lower hemline',
      'Lightweight breathable drape designed for Mehndi, Dholki & festive days',
    ],
    tag: 'NEW ARRIVAL',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Emerald & Magenta', color: '#176E3A' },
      { label: 'Magenta Accent', color: '#C2186A' },
    ],
    description:
      'Vibrant emerald green floral-printed Afghani frock adorned with a traditional butterfly mirror-work yoke, flared embroidered sleeves, and playful magenta pom-pom edging.',
  },
  {
    id: 'saffron-emerald-afghani-dress',
    name: 'Saffron & Emerald Mirror Afghani Dress',
    category: 'Traditional Dresses',
    occasion: 'Mehndi & Dholki',
    material: 'Floral Print · Emerald Mirror-Work Yoke · Gold Coin Borders',
    price: 170,
    image: MEDIA_ASSETS.saffronAfghaniFront,
    images: [
      { src: MEDIA_ASSETS.saffronAfghaniFront, label: 'Front View' },
      { src: MEDIA_ASSETS.saffronAfghaniDetail, label: 'Mirror Detail' },
    ],
    fitNote: 'Gathered knee-length festive frock · Full bell sleeves · Custom fit available',
    origin: 'Heritage Afghani craft · Curated by Marjani, Surrey BC',
    deliveryInfo: 'Ships within 3–5 business days across Canada & USA · Local pickup available.',
    highlights: [
      'Radiant saffron-orange floral print paired with a deep emerald bodice',
      'Hand-finished mirror-work square yoke with antique gold floral embroidery',
      'Row of dangling antique gold coins along the waist, cuffs & emerald hem border',
      'Matching embroidered neckline trim designed for joyful Mehndi & Dholki nights',
    ],
    tag: 'BEST SELLER',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Saffron & Emerald', color: '#E85A0C' },
      { label: 'Emerald Gold Trim', color: '#145A32' },
    ],
    description:
      'Bright saffron-orange floral Afghani frock anchored by a rich emerald green mirror-work bodice and finished with shimmering antique gold coin tassels at the waist, cuffs, and hemline.',
  },
  {
    id: 'royal-banarasi-afghani-dress',
    name: 'Royal Banarasi Multi-Tone Afghani Dress',
    category: 'Traditional Dresses',
    occasion: 'Mehndi & Dholki',
    material: 'Banarasi Brocade · Mirror-Work Bodice · Gold Coin Hem',
    price: 185,
    image: MEDIA_ASSETS.royalBanarasiAfghani,
    images: [
      { src: MEDIA_ASSETS.royalBanarasiAfghani, label: 'Full View' },
      { src: MEDIA_ASSETS.royalBanarasiAfghani, label: 'Bodice Work', zoom: 1.55, origin: '50% 24%' },
      { src: MEDIA_ASSETS.royalBanarasiAfghani, label: 'Brocade Hem', zoom: 1.55, origin: '50% 78%' },
    ],
    fitNote: 'Generous pleated flare · Flowing bell sleeves · True to size',
    origin: 'Artisanal jewel-tone collection · Surrey, BC',
    deliveryInfo: 'Ships within 3–5 business days across Canada & USA · Gift wrapping available.',
    highlights: [
      'Vibrant color-blocked royal purple, magenta & emerald Banarasi brocade tiers',
      'Intricate multicolored geometric mirror-work bodice with fine thread stitching',
      'Antique gold coin tassel edging across the cuffs and sweeping lower hem',
      'Includes matching lime-green accent dupatta for an effortless festive look',
    ],
    tag: 'LIMITED RUN',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Purple, Magenta & Green', color: '#5A1E7A' },
      { label: 'Festive Magenta', color: '#C81D77' },
      { label: 'Emerald Gold', color: '#12733A' },
    ],
    description:
      'Celebratory jewel-toned Afghani frock crafted in shimmering royal purple, magenta, and emerald Banarasi brocade, topped with a geometric mirror-work bodice and gold coin trim.',
  },
  {
    id: 'obsidian-peacock-afghani-gown',
    name: 'Obsidian Peacock Mirror Afghani Gown',
    category: 'Traditional Dresses',
    occasion: 'Mehndi & Dholki',
    material: 'Flowing Black Crepe · Peacock Mirror-Work Sleeves · Fringe Yoke',
    price: 185,
    image: MEDIA_ASSETS.obsidianPeacockAfghani,
    images: [
      { src: MEDIA_ASSETS.obsidianPeacockAfghani, label: 'Full View' },
      { src: MEDIA_ASSETS.obsidianPeacockAfghani, label: 'Peacock Sleeves', zoom: 1.55, origin: '50% 24%' },
      { src: MEDIA_ASSETS.obsidianPeacockAfghani, label: 'Scallop Hem', zoom: 1.5, origin: '50% 82%' },
    ],
    fitNote: 'Floor-length A-line flare · Statement bell sleeves · True to size',
    origin: 'Heritage Afghani craft · Curated by Marjani, Surrey BC',
    deliveryInfo: 'Ships within 3–5 business days across Canada & USA · Local pickup available.',
    highlights: [
      'Deep obsidian black flowing skirt finished with yellow scallop edging',
      'Hand-embroidered multicolor scalloped mirror-work bodice with tassel fringe',
      'Statement flared sleeves accented with vibrant peacock motifs & brocade bands',
      'Effortless silhouette built for statement Mehndi, Dholki & cultural evenings',
    ],
    tag: 'NEW ARRIVAL',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Obsidian & Peacock', color: '#1A1918' },
      { label: 'Crimson Mirror Accent', color: '#B22222' },
      { label: 'Gold & Emerald', color: '#136B42' },
    ],
    description:
      'Dramatic floor-length black Afghani gown elevated with a scalloped multicolor mirror-work bodice, tassel fringe detailing, and bold peacock-embroidered bell sleeves.',
  },
  {
    id: 'rani-marigold-banarasi-dress',
    name: 'Rani Pink & Marigold Banarasi Dress',
    category: 'Traditional Dresses',
    occasion: 'Mehndi & Dholki',
    material: 'Banarasi Brocade · Mirror-Work Yoke · Yellow Dupatta',
    price: 185,
    image: MEDIA_ASSETS.raniMarigoldBanarasi,
    images: [
      { src: MEDIA_ASSETS.raniMarigoldBanarasi, label: 'Full View' },
      { src: MEDIA_ASSETS.raniMarigoldBanarasi, label: 'Mirror Yoke', zoom: 1.55, origin: '50% 24%' },
      { src: MEDIA_ASSETS.raniMarigoldBanarasi, label: 'Coin Hem', zoom: 1.55, origin: '50% 80%' },
    ],
    fitNote: 'Pleated knee-length festive frock · Bell sleeves · Matching dupatta included',
    origin: 'Artisanal jewel-tone collection · Surrey, BC',
    deliveryInfo: 'Ships within 3–5 business days across Canada & USA · Gift wrapping available.',
    highlights: [
      'Color-blocked rani pink, marigold yellow & emerald green Banarasi brocade',
      'Traditional vertical mirror-work chest panel with colorful thread stitching',
      'Antique gold coin tassel trim lining both sleeve cuffs and lower hem',
      'Comes paired with a bright marigold dupatta finished with gota fringe',
    ],
    tag: 'BEST SELLER',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Rani Pink & Marigold', color: '#D81B60' },
      { label: 'Marigold Gold', color: '#F4C40E' },
      { label: 'Emerald Border', color: '#12733A' },
    ],
    description:
      'Joyful festive frock crafted in woven rani pink, marigold yellow, and emerald Banarasi brocade, completed with mirror-work embroidery, gold coin tassels, and a matching dupatta.',
  },
  {
    id: 'cobalt-lace-afghani-gown',
    name: 'Cobalt Floral Ivory-Lace Afghani Gown',
    category: 'Traditional Dresses',
    occasion: 'Mehndi & Dholki',
    material: 'Floral Cotton-Silk · Ivory Lace Bodice · Silver Coin Trim',
    price: 175,
    image: MEDIA_ASSETS.cobaltLaceAfghani,
    images: [
      { src: MEDIA_ASSETS.cobaltLaceAfghani, label: 'Full View' },
      { src: MEDIA_ASSETS.cobaltLaceAfghani, label: 'Lace Yoke', zoom: 1.55, origin: '50% 22%' },
      { src: MEDIA_ASSETS.cobaltLaceAfghani, label: 'Hem Border', zoom: 1.55, origin: '50% 84%' },
    ],
    fitNote: 'Full ankle-length flared silhouette · Wide bell sleeves · Custom fit available',
    origin: 'Heritage Afghani craft · Curated by Marjani, Surrey BC',
    deliveryInfo: 'Ships within 3–5 business days across Canada & USA · Local pickup available.',
    highlights: [
      'Vibrant cobalt blue rose-print fabric with soft breathable drape',
      'Ornate ivory crochet-lace yoke backed in rich crimson red',
      'Delicate dangling silver coin trim framing the embroidered waist seam',
      'Matching wide ivory lace borders across flared sleeves and sweeping hem',
    ],
    tag: 'NEW ARRIVAL',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Cobalt Blue & Ivory', color: '#1B3FD1' },
      { label: 'Crimson Accent', color: '#9E1B1B' },
    ],
    description:
      'Striking cobalt blue floral Afghani maxi framed with an intricate crimson-backed ivory lace yoke, silver waist coins, and wide scalloped lace sleeve and hem borders.',
  },
  {
    id: 'noir-rose-afghani-maxi',
    name: 'Noir Rose Border Afghani Maxi',
    category: 'Traditional Dresses',
    occasion: 'Everyday Luxe',
    material: 'Printed Floral Crepe · Square Coin Yoke · Scalloped Border',
    price: 165,
    image: MEDIA_ASSETS.noirRoseAfghani,
    images: [
      { src: MEDIA_ASSETS.noirRoseAfghani, label: 'Full View' },
      { src: MEDIA_ASSETS.noirRoseAfghani, label: 'Coin Neckline', zoom: 1.55, origin: '50% 20%' },
      { src: MEDIA_ASSETS.noirRoseAfghani, label: 'Floral Hem', zoom: 1.55, origin: '50% 80%' },
    ],
    fitNote: 'Relaxed gathered maxi cut · Flowing bell sleeves · True to size',
    origin: 'Curated boutique collection · Surrey, BC',
    deliveryInfo: 'Ships within 3–5 business days across Canada & USA · Local pickup available.',
    highlights: [
      'Rich jet-black floral rose print with dramatic ivory-and-gold border arches',
      'Square neckline decorated with three rows of antique gold coin trims',
      'Wide flared sleeves edged with scalloped floral motifs and gold lace',
      'Lightweight everyday-to-festive comfort with effortless full-length drape',
    ],
    tag: 'FESTIVE EDIT',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Noir & Rose', color: '#1B1A19' },
      { label: 'Marigold & Crimson', color: '#C81D4E' },
    ],
    description:
      'Timeless black rose-printed Afghani maxi highlighted by a coin-trimmed square bodice, flowing bell sleeves, and bold ivory-and-gold scalloped floral hem borders.',
  },
  {
    id: 'turquoise-coral-afghani-gown',
    name: 'Turquoise & Coral Medallion Afghani Gown',
    category: 'Traditional Dresses',
    occasion: 'Mehndi & Dholki',
    material: 'Contrast Floral Print · Mirror-Work Yoke · Beaded Medallion',
    price: 180,
    image: MEDIA_ASSETS.turquoiseCoralAfghani,
    images: [
      { src: MEDIA_ASSETS.turquoiseCoralAfghani, label: 'Full View' },
      { src: MEDIA_ASSETS.turquoiseCoralAfghani, label: 'Medallion Detail', zoom: 1.55, origin: '50% 26%' },
      { src: MEDIA_ASSETS.turquoiseCoralAfghani, label: 'Border Trim', zoom: 1.55, origin: '50% 84%' },
    ],
    fitNote: 'Full pleated ankle-length skirt · Contrast turquoise sleeves · True to size',
    origin: 'Heritage Afghani craft · Curated by Marjani, Surrey BC',
    deliveryInfo: 'Ships within 3–5 business days across Canada & USA · Local pickup available.',
    highlights: [
      'Vibrant coral-pink floral skirt paired with contrasting turquoise sleeves',
      'Hand-stitched multicolor geometric mirror-work bodice with fine trim',
      'Statement beaded coin waist medallion with cascading colorful tassels',
      'Finished with cheerful yellow zig-zag edging at cuffs and hemline',
    ],
    tag: 'LIMITED RUN',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Coral & Turquoise', color: '#E03C4B' },
      { label: 'Peacock Turquoise', color: '#0E7C7B' },
    ],
    description:
      'Artisanal coral-and-turquoise Afghani dress featuring a geometric mirror-work yoke, contrast printed bell sleeves, and a handcrafted beaded coin medallion resting at the waist.',
  },
  {
    id: 'fuchsia-velvet-afghani-gown',
    name: 'Fuchsia Velvet-Hem Lace Afghani Gown',
    category: 'Traditional Dresses',
    occasion: 'Eid & Festive',
    material: 'Floral Print · Ivory Lace Yoke · Emerald Velvet Hem',
    price: 190,
    image: MEDIA_ASSETS.fuchsiaVelvetAfghani,
    images: [
      { src: MEDIA_ASSETS.fuchsiaVelvetAfghani, label: 'Full View' },
      { src: MEDIA_ASSETS.fuchsiaVelvetAfghani, label: 'Lace Yoke', zoom: 1.55, origin: '50% 22%' },
      { src: MEDIA_ASSETS.fuchsiaVelvetAfghani, label: 'Velvet Hem', zoom: 1.55, origin: '50% 86%' },
    ],
    fitNote: 'Floor-length flared silhouette · Weighted emerald velvet border · True to size',
    origin: 'Small-batch festive atelier · Surrey, BC',
    deliveryInfo: 'Ships within 3–5 business days across Canada & USA · Gift wrapping available.',
    highlights: [
      'Luminous hot fuchsia micro-floral print with rich full-length pleats',
      'Detailed crimson-backed ivory crochet-lace bodice with silver coins',
      'Plush deep emerald green velvet bottom border for elevated drape',
      'Coordinating scalloped lace cuffs accented with delicate silver coin drops',
    ],
    tag: 'WINTER EDIT',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Fuchsia & Emerald', color: '#D81B60' },
      { label: 'Deep Emerald Velvet', color: '#0D3B26' },
    ],
    description:
      'Regal fuchsia floral Afghani maxi uniting intricate crimson-backed ivory lacework, shimmering silver coin trim, and a sumptuous deep emerald green velvet hem.',
  },
  {
    id: 'midnight-tangerine-afghani-gown',
    name: 'Midnight & Tangerine Mirror Afghani Gown',
    category: 'Traditional Dresses',
    occasion: 'Mehndi & Dholki',
    material: 'Floral Print · Circular Mirror-Work Bodice · Silver Coin Waist',
    price: 180,
    image: MEDIA_ASSETS.midnightTangerineAfghani,
    images: [
      { src: MEDIA_ASSETS.midnightTangerineAfghani, label: 'Full View' },
      { src: MEDIA_ASSETS.midnightTangerineAfghani, label: 'Mirror Bodice', zoom: 1.55, origin: '50% 22%' },
      { src: MEDIA_ASSETS.midnightTangerineAfghani, label: 'Orange Hem', zoom: 1.55, origin: '50% 88%' },
    ],
    fitNote: 'Floor-length flared kalidar silhouette · Contrast tangerine bell sleeves',
    origin: 'Heritage Afghani craft · Curated by Marjani, Surrey BC',
    deliveryInfo: 'Ships within 3–5 business days across Canada & USA · Local pickup available.',
    highlights: [
      'Deep midnight black rose-print skirt framed by bold tangerine borders',
      'Hand-stitched circular geometric mirror-work bodice in jewel tones',
      'Delicate row of antique silver coins along the gathered waist seam',
      'Yellow scalloped trim accenting flared sleeve cuffs and lower hemline',
    ],
    tag: 'NEW ARRIVAL',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Midnight & Tangerine', color: '#E85A0C' },
      { label: 'Jet Black Floral', color: '#1B1A19' },
    ],
    description:
      'Striking black floral Afghani maxi framed with vibrant tangerine-orange bell sleeves, a circular multicolor mirror-work bodice, and dangling silver waist coins.',
  },
  {
    id: 'violet-banarasi-afghani-dress',
    name: 'Royal Violet Banarasi Mirror Dress',
    category: 'Traditional Dresses',
    occasion: 'Eid & Festive',
    material: 'Woven Banarasi Brocade · Multicolor Mirror Yoke · Pom-Pom Hem',
    price: 185,
    image: MEDIA_ASSETS.violetBanarasiAfghani,
    images: [
      { src: MEDIA_ASSETS.violetBanarasiAfghani, label: 'Full View' },
      { src: MEDIA_ASSETS.violetBanarasiAfghani, label: 'Brocade Yoke', zoom: 1.55, origin: '50% 22%' },
      { src: MEDIA_ASSETS.violetBanarasiAfghani, label: 'Gold Paisley Hem', zoom: 1.55, origin: '50% 84%' },
    ],
    fitNote: 'Gathered knee-length festive frock · Matching dupatta accent · True to size',
    origin: 'Small-batch festive atelier · Surrey, BC',
    deliveryInfo: 'Ships within 3–5 business days across Canada & USA · Gift wrapping available.',
    highlights: [
      'Rich royal violet Banarasi woven brocade speckled with gold & emerald motifs',
      'Vibrant multicolor geometric embroidered bodice with antique sheen',
      'Wide antique gold paisley brocade border edged with emerald pom-poms',
      'Coordinated mirror-and-yellow scallop trims lining both flared cuffs',
    ],
    tag: 'FESTIVE EDIT',
    variants: ['S', 'M', 'L', 'Custom Fit'],
    swatches: [
      { label: 'Royal Violet & Gold', color: '#4B286D' },
      { label: 'Emerald Pom-Pom', color: '#12733A' },
    ],
    description:
      'Luminous royal violet Banarasi brocade frock finished with a colorful embroidered bodice, wide antique gold paisley border, and playful emerald green pom-pom edging.',
  },
];

// Full Fine Jewelry & Statement Adornment Catalog
export const PRODUCTS = [
  {
    id: 'obsidian-stone-filigree-earrings',
    name: 'Obsidian Stone Filigree Drop Earrings',
    category: 'Fine Jewelry',
    occasion: 'Everyday Luxe',
    subCategory: 'Earrings',
    material: 'Polished Black Stone · Braided Antique Brass Filigree · Hook Drop',
    price: 38,
    image: MEDIA_ASSETS.obsidianEarringsDisplay,
    images: [
      { src: MEDIA_ASSETS.obsidianEarringsDisplay, label: 'Display View' },
      { src: MEDIA_ASSETS.obsidianEarringsHand, label: 'In Hand' },
      { src: MEDIA_ASSETS.obsidianEarringsCloseup, label: 'Stone Angle' },
    ],
    fitNote: 'Lightweight daily-wear drop · Comfortable shepherd hook closure',
    origin: 'Handcrafted artisan jewelry · Stocked in Surrey, BC',
    deliveryInfo: 'In stock now · Ships in 1–2 business days or local Surrey pickup.',
    highlights: [
      'Smooth polished jet-black round stone cabs in sculpted bezels',
      'Hand-braided antique gold and silver-tone filigree side rims',
      'Lightweight balanced drop pairs seamlessly with Afghani & western outfits',
      'Packaged inside a protective Marjani velvet keepsake pouch',
    ],
    tag: 'HANDMADE',
    variants: ['Standard Pair'],
    swatches: [
      { label: 'Obsidian Black & Brass', color: '#1C1B1A' },
      { label: 'Antique Filigree', color: '#B08D4F' },
    ],
    description:
      'Handcrafted artisan drop earrings showcasing smooth black stone cabochons wrapped in braided antique brass-and-silver filigree rims.',
  },
  {
    id: 'emerald-stone-filigree-earrings',
    name: 'Emerald Green Stone Filigree Drop Earrings',
    category: 'Fine Jewelry',
    occasion: 'Mehndi & Dholki',
    subCategory: 'Earrings',
    material: 'Emerald Green Stone · Intricate Filigree Band · Hook Drop',
    price: 38,
    image: MEDIA_ASSETS.emeraldEarringsFront,
    images: [
      { src: MEDIA_ASSETS.emeraldEarringsFront, label: 'Front View' },
      { src: MEDIA_ASSETS.emeraldEarringsSide, label: 'Side Filigree' },
    ],
    fitNote: 'Lightweight daily & festive drop · Shepherd hook closure',
    origin: 'Handcrafted artisan jewelry · Stocked in Surrey, BC',
    deliveryInfo: 'In stock now · Ships in 1–2 business days or local Surrey pickup.',
    highlights: [
      'Vibrant emerald green round cabochon stones with glossy satin finish',
      'Deep sculpted side band woven with braided antique gold filigree',
      'Pairs effortlessly with emerald, magenta & black traditional dresses',
      'Packaged inside a soft Marjani keepsake pouch ready for gifting',
    ],
    tag: 'HANDMADE',
    variants: ['Standard Pair'],
    swatches: [
      { label: 'Emerald Jade & Gold', color: '#12855A' },
      { label: 'Antique Filigree', color: '#B08D4F' },
    ],
    description:
      'Vibrant handcrafted drop earrings featuring polished emerald green stone cabochons set inside intricately braided antique brass-and-silver filigree rims.',
  },
  {
    id: 'yellow-stone-filigree-earrings',
    name: 'Marigold Yellow Stone Filigree Drop Earrings',
    category: 'Fine Jewelry',
    occasion: 'Mehndi & Dholki',
    subCategory: 'Earrings',
    material: 'Marigold Yellow Stone · Beaded Brass & Silver Filigree · Hook Drop',
    price: 38,
    image: MEDIA_ASSETS.yellowEarringsFront,
    images: [
      { src: MEDIA_ASSETS.yellowEarringsFront, label: 'Front View' },
      { src: MEDIA_ASSETS.yellowEarringsAngle, label: '3/4 Angle' },
      { src: MEDIA_ASSETS.yellowEarringsSide, label: 'Side Filigree' },
    ],
    fitNote: 'Lightweight daily & festive drop · Comfortable shepherd hook closure',
    origin: 'Handcrafted artisan jewelry · Stocked in Surrey, BC',
    deliveryInfo: 'In stock now · Ships in 1–2 business days or local Surrey pickup.',
    highlights: [
      'Bright marigold yellow cabochon stones with smooth satin glow',
      'Deep sculpted side band lined with braided brass & beaded detailing',
      'Effortless pop of warmth for Mehndi, Dholki & casual ethnic looks',
      'Packaged inside a soft Marjani keepsake pouch ready for gifting',
    ],
    tag: 'NEW ARRIVAL',
    variants: ['Standard Pair'],
    swatches: [
      { label: 'Marigold Yellow & Brass', color: '#F2C90C' },
      { label: 'Antique Filigree', color: '#B08D4F' },
    ],
    description:
      'Vibrant handcrafted drop earrings showcasing sunny marigold yellow cabochon stones encased in braided antique brass-and-silver beaded filigree bands.',
  },
  {
    id: 'orange-stone-filigree-earrings',
    name: 'Tangerine Orange Stone Filigree Drop Earrings',
    category: 'Fine Jewelry',
    occasion: 'Mehndi & Dholki',
    subCategory: 'Earrings',
    material: 'Tangerine Orange Stone · Beaded Brass & Silver Filigree · Hook Drop',
    price: 38,
    image: MEDIA_ASSETS.orangeEarringsFront,
    images: [
      { src: MEDIA_ASSETS.orangeEarringsFront, label: 'Front View' },
      { src: MEDIA_ASSETS.orangeEarringsSide, label: 'Side Filigree' },
    ],
    fitNote: 'Lightweight daily & festive drop · Comfortable shepherd hook closure',
    origin: 'Handcrafted artisan jewelry · Stocked in Surrey, BC',
    deliveryInfo: 'In stock now · Ships in 1–2 business days or local Surrey pickup.',
    highlights: [
      'Bold tangerine-orange smooth cabochon stones in sculpted bezels',
      'Deep handcrafted silver-tone band trimmed with antique brass beads',
      'Matches saffron, emerald, black & coral traditional dresses beautifully',
      'Packaged inside a soft Marjani keepsake pouch ready for gifting',
    ],
    tag: 'NEW ARRIVAL',
    variants: ['Standard Pair'],
    swatches: [
      { label: 'Tangerine & Brass', color: '#E85A0C' },
      { label: 'Antique Filigree', color: '#B08D4F' },
    ],
    description:
      'Artisan drop earrings crafted with glossy tangerine-orange cabochon stones framed in hand-braided antique brass-and-silver beaded rims.',
  },
  {
    id: 'sunburst-yellow-ring',
    name: 'Sunburst Yellow Scallop Afghani Ring',
    category: 'Afghani Rings',
    occasion: 'Mehndi & Dholki',
    subCategory: 'Rings',
    material: 'Marigold Cabochon Stone · Scalloped Antique Brass Halo',
    price: 42,
    image: MEDIA_ASSETS.ringSunburstYellow,
    images: [
      { src: MEDIA_ASSETS.ringSunburstYellow, label: 'On Hand' },
      { src: MEDIA_ASSETS.ringSunburstYellow, label: 'Stone & Halo', zoom: 1.55, origin: '50% 54%' },
    ],
    fitNote: 'Open adjustable band · Comfortably fits ring sizes 5–9',
    origin: 'Handcrafted artisan jewelry · Stocked in Surrey, BC',
    deliveryInfo: 'In stock now · Ships in 1–2 business days or local Surrey pickup.',
    highlights: [
      'Luminous marigold yellow dome cabochon centerpiece',
      'Delicate open-work scalloped antique brass halo border',
      'Lightweight adjustable shank built for all-day festive wear',
      'Delivered in a soft Marjani keepsake pouch ready for gifting',
    ],
    tag: 'HANDMADE',
    variants: ['Adjustable (Fits 5–9)'],
    swatches: [
      { label: 'Sunburst Yellow', color: '#F2C10A' },
      { label: 'Antique Brass', color: '#9E8242' },
    ],
    description:
      'Statement round Afghani cocktail ring featuring a vibrant marigold yellow stone framed by an intricately scalloped antique brass halo.',
  },
  {
    id: 'emerald-star-ring',
    name: 'Emerald Star Flower Afghani Ring',
    category: 'Afghani Rings',
    occasion: 'Eid & Festive',
    subCategory: 'Rings',
    material: 'Deep Emerald Inlay · Sculpted Antique Brass Petals',
    price: 42,
    image: MEDIA_ASSETS.ringEmeraldStar,
    images: [
      { src: MEDIA_ASSETS.ringEmeraldStar, label: 'On Hand' },
      { src: MEDIA_ASSETS.ringEmeraldStar, label: 'Petal Detail', zoom: 1.55, origin: '43% 45%' },
    ],
    fitNote: 'Open adjustable band · Comfortably fits ring sizes 5–9',
    origin: 'Handcrafted artisan jewelry · Stocked in Surrey, BC',
    deliveryInfo: 'In stock now · Ships in 1–2 business days or local Surrey pickup.',
    highlights: [
      'Seven-petal star flower motif with rich deep emerald green inlay',
      'Warm hand-finished antique brass outline framing each petal',
      'Pairs effortlessly with emerald dresses and gold-trimmed festive looks',
      'Delivered in a soft Marjani keepsake pouch ready for gifting',
    ],
    tag: 'HANDMADE',
    variants: ['Adjustable (Fits 5–9)'],
    swatches: [
      { label: 'Deep Emerald', color: '#0F6B43' },
      { label: 'Antique Brass', color: '#9E8242' },
    ],
    description:
      'Handcrafted seven-petal Afghani star flower ring filled with deep emerald green stone inlay and outlined in warm antique brass.',
  },
  {
    id: 'cobalt-lotus-ring',
    name: 'Cobalt Lotus Flower Afghani Ring',
    category: 'Afghani Rings',
    occasion: 'Everyday Luxe',
    subCategory: 'Rings',
    material: 'Royal Cobalt Inlay · Hand-Finished Antique Brass Frame',
    price: 42,
    image: MEDIA_ASSETS.ringCobaltLotus,
    images: [
      { src: MEDIA_ASSETS.ringCobaltLotus, label: 'On Hand' },
      { src: MEDIA_ASSETS.ringCobaltLotus, label: 'Petal Detail', zoom: 1.55, origin: '47% 47%' },
    ],
    fitNote: 'Open adjustable band · Comfortably fits ring sizes 5–9',
    origin: 'Handcrafted artisan jewelry · Stocked in Surrey, BC',
    deliveryInfo: 'In stock now · Ships in 1–2 business days or local Surrey pickup.',
    highlights: [
      'Six-petal lotus silhouette finished in rich royal cobalt blue inlay',
      'Rounded antique brass edges with warm handcrafted character',
      'Versatile statement size suited to both festive & modern styling',
      'Delivered in a soft Marjani keepsake pouch ready for gifting',
    ],
    tag: 'HANDMADE',
    variants: ['Adjustable (Fits 5–9)'],
    swatches: [
      { label: 'Royal Cobalt', color: '#142B8C' },
      { label: 'Antique Brass', color: '#9E8242' },
    ],
    description:
      'Artisanal six-petal lotus flower ring showcasing glossy royal cobalt blue petals set cleanly inside a warm antique brass bezel.',
  },
  {
    id: 'rainbow-star-ring',
    name: 'Multicolor Rainbow Star Afghani Ring',
    category: 'Afghani Rings',
    occasion: 'Mehndi & Dholki',
    subCategory: 'Rings',
    material: 'Multi-Shade Inlay Petals · Antique Brass Frame',
    price: 45,
    image: MEDIA_ASSETS.ringRainbowStar,
    images: [
      { src: MEDIA_ASSETS.ringRainbowStar, label: 'On Hand' },
      { src: MEDIA_ASSETS.ringRainbowStar, label: 'Color Detail', zoom: 1.55, origin: '50% 47%' },
    ],
    fitNote: 'Open adjustable band · Comfortably fits ring sizes 5–9',
    origin: 'Handcrafted artisan jewelry · Stocked in Surrey, BC',
    deliveryInfo: 'In stock now · Ships in 1–2 business days or local Surrey pickup.',
    highlights: [
      'Joyful seven-petal star in cobalt, sky, obsidian, espresso, tangerine, crimson & emerald',
      'Bright sunny yellow center cabochon framed in antique brass',
      'Effortlessly coordinates with every multicolor Afghani mirror-work dress',
      'Delivered in a soft Marjani keepsake pouch ready for gifting',
    ],
    tag: 'BEST SELLER',
    variants: ['Adjustable (Fits 5–9)'],
    swatches: [
      { label: 'Rainbow Multi', color: '#E85A0C' },
      { label: 'Emerald & Cobalt', color: '#0F6B43' },
      { label: 'Antique Brass', color: '#9E8242' },
    ],
    description:
      'Playful heirloom-style seven-petal star ring uniting jewel-toned petals around a bright yellow center—made to match every festive Afghani dress.',
  },
  {
    id: 'turquoise-ghungroo-statement-ring',
    name: 'Turquoise Sunburst Ghungroo Bell Ring',
    category: 'Afghani Rings',
    occasion: 'Mehndi & Dholki',
    subCategory: 'Rings',
    material: 'Turquoise & Sky Cabochons · Antique Brass · Oxidized Ghungroo Bells',
    price: 55,
    image: MEDIA_ASSETS.ringTurquoiseGhungroo,
    images: [
      { src: MEDIA_ASSETS.ringTurquoiseGhungroo, label: 'On Hand' },
      { src: MEDIA_ASSETS.ringTurquoiseGhungroo, label: 'Ghungroo Trim', zoom: 1.5, origin: '50% 50%' },
    ],
    fitNote: 'Open adjustable band · Comfortably fits ring sizes 5–9',
    origin: 'Handcrafted artisan jewelry · Stocked in Surrey, BC',
    deliveryInfo: 'In stock now · Ships in 1–2 business days or local Surrey pickup.',
    highlights: [
      'Oversized sunburst crown studded with glossy turquoise teardrop & sky blue stones',
      'Ring of hand-attached oxidized silver ghungroo bells that chime softly with motion',
      'Signature heirloom statement piece for Mehndi, Dholki & cultural celebrations',
      'Delivered in a protective Marjani velvet keepsake pouch',
    ],
    tag: 'LIMITED RUN',
    variants: ['Adjustable (Fits 5–9)'],
    swatches: [
      { label: 'Turquoise & Silver', color: '#1382C6' },
      { label: 'Oxidized Ghungroo', color: '#706E69' },
    ],
    description:
      'Showstopping oversized Afghani sunburst ring crafted with vibrant turquoise teardrop stones, soft periwinkle accents, and dancing oxidized ghungroo bells.',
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
    image: MEDIA_ASSETS.emeraldAfghaniReal1,
    caption: 'Emerald Floral Afghani Ensemble — handcrafted mirror work.',
  },
  {
    id: 'ig-3',
    image: MEDIA_ASSETS.ringTurquoiseGhungroo,
    caption: 'Turquoise Sunburst Ghungroo Bell Ring — in stock now.',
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
    item: 'Afghani Ghungroo Ring & Earrings',
    quote:
      'Ordered the turquoise ghungroo ring and emerald stone filigree earrings—packaged beautifully and lightweight enough for all evening.',
  },
];

export const ALL_CATALOG_ITEMS = [
  ...APPAREL_PRODUCTS,
  ...PRODUCTS,
  ...FEATURED_RELEASES,
];

