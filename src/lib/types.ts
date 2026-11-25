export interface RateItem {
  purity: string;
  ratePerGram: number;
  ratePer10g?: number;
  ratePerKg?: number;
  changeToday: number; // e.g. +25 or -10
  trend: "up" | "down" | "neutral";
}

export interface MetalRates {
  gold24k: RateItem;
  gold22k: RateItem;
  gold18k: RateItem;
  silver999: RateItem;
  silver925: RateItem;
  lastUpdated: string;
  currency: string;
}

export interface DisplaySettings {
  showImages: boolean; // Master toggle to show or remove image spaces
  hideImagePanels: boolean; // Hide editorial image blocks
  tickerSpeed: "slow" | "normal" | "fast";
  showTickerOnAllPages: boolean;
  compactCardsMode: boolean;
}

export interface SectionImageConfig {
  id: string;
  title: string;
  page: string;
  description: string;
  defaultAssetKey: string;
}

export interface PaymentSettings {
  qrCodeUrl: string | null;
  upiId: string;
  accountName: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  branch: string;
  instructions?: string;
  whatsappNumber: string;
  onlinePortalUrl?: string;
}

export type CollectionLayoutType =
  "standard" | "featured-wide" | "split-reversed" | "atelier-spotlight" | "minimal-card";

export type InstagramContentType = "reel" | "post";

export interface InstagramMediaItem {
  id: string;
  type: InstagramContentType;
  title: string;
  mediaUrl: string; // custom image/video url or asset key
  postUrl: string; // instagram link
  caption: string;
  viewsOrLikes: string; // e.g. "284K views" or "18.4K likes"
  audioTrack?: string;
  tag?: string;
  aspectRatio?: "vertical" | "square";
}

export interface InstagramFeedConfig {
  enabled: boolean;
  handle: string;
  profileUrl: string;
  followersCount: string;
  postsCount: string;
  tagline: string;
  embedCode?: string; // Official Instagram widget HTML / iframe / script code
  items: InstagramMediaItem[];
}

export interface CollectionItem {
  id: string;
  name: string;
  title: string;
  subtitle: string;
  detail: string;
  purity: string;
  craft: string;
  pieceCount: string;
  imageUrl?: string | null;
  defaultAssetKey?: string;
  alt?: string;
  theme: "maroon" | "ivory" | "sandstone";
  layoutType: CollectionLayoutType;
  badge?: string;
  route: string;
  order: number;
}

export interface StoreSettings {
  rates: MetalRates;
  display: DisplaySettings;
  sectionImages: Record<string, string | null>; // id -> custom Image URL/Base64 or null if deleted
  payment: PaymentSettings;
  collections: CollectionItem[];
  instagram?: InstagramFeedConfig;
  adminNote?: string;
}

export const SECTION_DEFINITIONS: SectionImageConfig[] = [
  {
    id: "hero",
    title: "Main Hero Cinematic Banner",
    page: "Home Page",
    description: "The primary royal gold necklace image with expanding cinematic circle mask.",
    defaultAssetKey: "hero.jpg",
  },
  {
    id: "bridalEditorial",
    title: "Haute Heirlooms Editorial Portrait",
    page: "Home Page (Legacy Act)",
    description: "Royal heirloom fine jewellery portrait against rich burgundy backdrop.",
    defaultAssetKey: "bridal-editorial.jpg",
  },
  {
    id: "showcaseEarring",
    title: "Atelier Edit — Heirloom Earring",
    page: "Collections & Showcase",
    description: "Polki and ruby drop heirloom earring in warm lighting.",
    defaultAssetKey: "product-earring.jpg",
  },
  {
    id: "showcaseBangle",
    title: "Atelier Edit — Heritage Kada",
    page: "Collections & Showcase",
    description: "Carved antique gold kada bangle with engraved heritage pattern.",
    defaultAssetKey: "product-bangle.jpg",
  },
  {
    id: "catBridalKundan",
    title: "Collection 01 — Bridal Kundan",
    page: "Collections Catalogue",
    description: "Uncut polki foiled in 22K pure gold on burgundy velvet bust.",
    defaultAssetKey: "bridal-kundan.jpg",
  },
  {
    id: "catNakas",
    title: "Collection 02 — Temple Nakas",
    page: "Collections Catalogue",
    description: "Antique Nakas temple necklace with carved deity and peacock motifs.",
    defaultAssetKey: "nakas.jpg",
  },
  {
    id: "catItalian",
    title: "Collection 03 — Italian Gold",
    page: "Collections Catalogue",
    description: "Woven Italian gold mesh chain on ivory marble.",
    defaultAssetKey: "italian.jpg",
  },
  {
    id: "catContemporary",
    title: "Collection 04 — Featherweight",
    page: "Collections Catalogue",
    description: "Lightweight gold hoops and daily wear pendant on ceramic dish.",
    defaultAssetKey: "contemporary.jpg",
  },
  {
    id: "catFusion",
    title: "Collection 05 — Fusion Forms",
    page: "Collections Catalogue",
    description: "Sculptural fusion gold cuff and asymmetric earrings on linen.",
    defaultAssetKey: "fusion.jpg",
  },
  {
    id: "catMens",
    title: "Collection 06 — For Him (Men's)",
    page: "Collections Catalogue",
    description: "Men's solid gold link bracelet and onyx signet ring on slate.",
    defaultAssetKey: "mens.jpg",
  },
  {
    id: "catKids",
    title: "Collection 07 — Little Heirlooms (Kids)",
    page: "Collections Catalogue",
    description: "Delicate children's gold bangle with protective charms on ivory silk.",
    defaultAssetKey: "kids.jpg",
  },
  {
    id: "catDiamond",
    title: "Collection 08 — The Diamonds",
    page: "Collections & Diamonds",
    description: "Diamond solitaire ring catching a single beam of light on deep maroon.",
    defaultAssetKey: "diamond.jpg",
  },
  {
    id: "catSilverArticles",
    title: "Collection 09 — Silver Objects",
    page: "Collections & Silver",
    description: "Handcrafted 925 sterling silver ceremonial vessels and vases.",
    defaultAssetKey: "silver-articles.jpg",
  },
  {
    id: "catSilverJewellery",
    title: "Collection 10 — Oxidised Silver",
    page: "Collections & Silver",
    description: "Oxidised silver statement necklace and earrings on linen.",
    defaultAssetKey: "silver-jewellery.jpg",
  },
  {
    id: "silverRoomA",
    title: "Silver Room — Tribal Statement Necklace",
    page: "Silver Room Section",
    description: "Featured oxidised silver jewellery piece with tribal motifs.",
    defaultAssetKey: "silver-jewellery.jpg",
  },
  {
    id: "silverRoomB",
    title: "Silver Room — Hand-Engraved Vessels",
    page: "Silver Room Section",
    description: "Ceremonial silver bowls and puja lamps showcase.",
    defaultAssetKey: "silver-articles.jpg",
  },
  {
    id: "heritageHistory",
    title: "Heritage Master Goldsmith",
    page: "Heritage Page",
    description: "Archival photograph of goldsmithing mastery and heritage lineage.",
    defaultAssetKey: "heritage.jpg",
  },
];

export const DEFAULT_COLLECTIONS: CollectionItem[] = [
  {
    id: "catBridalKundan",
    name: "Bridal Kundan Jewellery",
    title: "Bridal Kundan Jewellery",
    subtitle: "ROYAL UNCUT DIAMOND, RUBY & EMERALDS",
    detail:
      "Where gemstones meet pure gold, each Kundan piece is crafted not just for the wedding day, but for every story that follows it. Perfect for Weddings, Muhurats, and every ceremony in between.",
    purity: "22K Pure Gold",
    craft: "Heirloom",
    pieceCount: "24 Masterpieces",
    alt: "Complete bridal Kundan polki set on a burgundy velvet bust",
    theme: "maroon",
    layoutType: "featured-wide",
    defaultAssetKey: "bridal-editorial.jpg",
    route: "/collections",
    order: 1,
  },
  {
    id: "catNakas",
    name: "Nakas Temple Jewellery",
    title: "Nakas Temple Jewellery",
    subtitle: "Sacred Hand-Carved Temple Sculptures",
    detail:
      "Goddesses, peacocks and paisleys that are carved by master hands that learned from ancient temple walls. A women’s favourite, perfect for small functions, weddings, house-warming, baby showers and even your children’s wedding day.",
    purity: "22K Antique Gold",
    craft: "Nakashi Engraving",
    pieceCount: "18 Heirlooms",
    alt: "Antique Nakas temple necklace with carved deity motifs",
    theme: "sandstone",
    layoutType: "standard",
    defaultAssetKey: "nakas.jpg",
    badge: "Sacred Craft",
    route: "/collections",
    order: 2,
  },
  {
    id: "catItalian",
    name: "Italian Jewellery",
    title: "Italian Jewellery",
    subtitle: "Modern luxury",
    detail:
      "Italian artistry, Fine Jewellery in CZ and colour stone and rare High Jewellery that is crafted for every kind of elegance, from the everyday to the extraordinary. Perfect for receptions & Sangeets",
    purity: "18K Yellow & White Gold",
    craft: "Woven Mesh Links",
    pieceCount: "32 Creations",
    alt: "Woven Italian gold chain on ivory marble",
    theme: "ivory",
    layoutType: "split-reversed",
    defaultAssetKey: "italian.jpg",
    route: "/collections",
    order: 3,
  },
  {
    id: "catContemporary",
    name: "Contemporary Light weight jewellery",
    title: "Contemporary Light weight jewellery",
    subtitle: "Minimalist Everyday Elegance",
    detail:
      "Gold for everyday- modern forms that move seamlessly with you. Perfect for the modern woman’s 9 to 5, from desk to dinner and everything after.",
    purity: "Featherweight",
    craft: "Precision Casting",
    pieceCount: "40 Daily Essentials",
    alt: "Lightweight gold hoops and pendant on a ceramic dish",
    theme: "sandstone",
    layoutType: "standard",
    defaultAssetKey: "contemporary.jpg",
    route: "/collections",
    order: 4,
  },
  {
    id: "catFusion",
    name: "Fusion Jewellery",
    title: "Fusion Jewellery",
    subtitle: "Modern Geometry & Heritage",
    detail:
      "Where tradition meets modern - sculptural gold shaped in geometry, fluid lines and curves. Perfect for your Anniversaries, birthdays and every milestone worth marking",
    purity: "22K Gold",
    craft: "Architectural Form",
    pieceCount: "",
    alt: "Sculptural fusion gold cuff and asymmetric earrings on linen",
    theme: "ivory",
    layoutType: "split-reversed",
    defaultAssetKey: "fusion.jpg",
    route: "/collections",
    order: 5,
  },
  {
    id: "catMens",
    name: "Men’s Jewellery",
    title: "Men’s Jewellery",
    subtitle: "Solid Signets & Heavy Links",
    detail:
      "From minimalist to bold, jewellery that makes you stand out. Each piece is matched to your personality. Perfect for every occasion and celebration.",
    purity: "Watches Spectacles Chains Rings Bracelets Cufflinks",
    craft: "Solid Precision",
    pieceCount: "20 Signets & Cufflinks",
    alt: "Men's gold link bracelet and onyx signet ring on slate",
    theme: "maroon",
    layoutType: "atelier-spotlight",
    defaultAssetKey: "mens.jpg",
    route: "/collections",
    order: 6,
  },
  {
    id: "catKids",
    name: "Kids Jewellery",
    title: "Kids Jewellery",
    subtitle: "First Charms & Protective Bangles",
    detail:
      "First bangles and tiny auspicious charms — the beginning of a child's own personal 1956 legacy.",
    purity: "22K Safe Gold",
    craft: "Smooth Edge Polishing",
    pieceCount: "14 Tiny Charms",
    alt: "Delicate children's gold bangle with charms on ivory silk",
    theme: "ivory",
    layoutType: "minimal-card",
    defaultAssetKey: "kids.jpg",
    route: "/collections",
    order: 7,
  },
  {
    id: "catDiamond",
    name: "Diamond Jewellery",
    title: "Diamond Jewellery",
    subtitle: "Forever Diamonds",
    detail:
      "Elegant diamonds of brilliant lustre, made for your reception and just as radiant every day. Specialists in GIA-certified solitaires. Perfect for receptions, engagements and everyday wear.",
    purity: "VVS1-EF Diamonds",
    craft: "GIA-Solitaires Close&Open setting",
    pieceCount: "12 Solitaire Sets",
    alt: "Diamond solitaire ring catching a beam of light on maroon",
    theme: "maroon",
    layoutType: "atelier-spotlight",
    defaultAssetKey: "diamond.jpg",
    badge: "Certified VVS",
    route: "/collections",
    order: 8,
  },
  {
    id: "catSilverArticles",
    name: "Silver Articles",
    title: "Silver Articles",
    subtitle: "Devotional Ceremonial Vessels",
    detail:
      "Bowls, lamps and ceremonial vases — intricate hand engraving as an act of pure devotion.",
    purity: "925 Sterling Silver",
    craft: "Repoussé & Chasing",
    pieceCount: "28 Ceremonial Pieces",
    alt: "Engraved handcrafted silver bowls and vases",
    theme: "sandstone",
    layoutType: "standard",
    defaultAssetKey: "silver-articles.jpg",
    route: "/collections",
    order: 9,
  },
  {
    id: "catSilverJewellery",
    name: "Silver Jewellery",
    title: "Silver Jewellery",
    subtitle: "Tribal Motifs & Modern Ritual",
    detail:
      "Cool metal, warm memory — heritage tribal motifs softened into sophisticated modern rituals.",
    purity: "925 Oxidised Silver",
    craft: "Hand Antiqued",
    pieceCount: "35 Tribal Ornaments",
    alt: "Oxidised silver statement necklace and earrings on linen",
    theme: "ivory",
    layoutType: "split-reversed",
    defaultAssetKey: "silver-jewellery.jpg",
    route: "/collections",
    order: 10,
  },
];

export const DEFAULT_INSTAGRAM_FEED: InstagramFeedConfig = {
  enabled: true,
  handle: "@lalithajewellerymart",
  profileUrl: "https://www.instagram.com/lalithajewellerymart/",
  followersCount: "485K+",
  postsCount: "1,420",
  tagline: "Daily new arrivals and gold and silver rate updates, to the artistry behind our gold, and the stories of our heritage and customers — follow along on Instagram.",
  items: [
    {
      id: "insta-1",
      type: "reel",
      title: "Royal Vivaha Choker in 22K Gold",
      mediaUrl: "bridalEditorial",
      postUrl: "https://www.instagram.com/lalithajewellerymart/",
      caption:
        "Grace sculpted in pure 22 Karat gold with hand-cut Burma rubies and uncut diamonds. An heirloom crafted for generations of royal brides. 👑✨ #LalithaJewelleryMart #BridalJewellery #22KGold #IndianWedding",
      viewsOrLikes: "284K views",
      audioTrack: "Original Audio • Lalitha Royal Weddings",
      tag: "Bridal Couture",
      aspectRatio: "vertical",
    },
    {
      id: "insta-2",
      type: "reel",
      title: "Nakas Temple Goddess Repoussé",
      mediaUrl: "catNakas",
      postUrl: "https://www.instagram.com/lalithajewellerymart/",
      caption:
        "Witness the divine patience behind Nakas repoussé art. Master artisans hand-chasing sacred temple motifs in pure 24K gold foil. 🪔 #TempleJewellery #HeritageGold #MasterCraft",
      viewsOrLikes: "412K views",
      audioTrack: "Vedic Flute Symphony • Temple Echoes",
      tag: "Nakas Temple",
      aspectRatio: "vertical",
    },
    {
      id: "insta-3",
      type: "reel",
      title: "Solitaire Brilliance Light Performance",
      mediaUrl: "catDiamond",
      postUrl: "https://www.instagram.com/lalithajewellerymart/",
      caption:
        "Triple excellent cut, D-flawless brilliance. Watch the light performance and fire dispersion of our signature solitaire diamond rings. 💎 #SolitaireDiamonds #FineJewellery #LalithaDiamonds",
      viewsOrLikes: "196K views",
      audioTrack: "Atelier Acoustic Strings • Lalitha Solitaires",
      tag: "Solitaires",
      aspectRatio: "vertical",
    },
    {
      id: "insta-4",
      type: "post",
      title: "Imperial Polki & Zambian Emerald Necklace",
      mediaUrl: "catBridalKundan",
      postUrl: "https://www.instagram.com/lalithajewellerymart/",
      caption:
        "The majestic symphony of luminous Zambian drops set amidst uncut polki diamonds. A statement crafted for grand soirées. 🌿👑 #PolkiJewellery #RoyalNecklace #LalithaCouture",
      viewsOrLikes: "28.4K likes",
      tag: "Imperial Polki",
      aspectRatio: "square",
    },
    {
      id: "insta-5",
      type: "post",
      title: "Contemporary Everyday Featherlight Bangles",
      mediaUrl: "catContemporary",
      postUrl: "https://www.instagram.com/lalithajewellerymart/",
      caption:
        "Understated everyday luxury. Featherlight flexible gold crafted with Italian precision meshes and silky smooth contours. #ContemporaryGold #EverydayLuxury #ModernElegance",
      viewsOrLikes: "16.8K likes",
      tag: "Contemporary",
      aspectRatio: "square",
    },
    {
      id: "insta-6",
      type: "post",
      title: "Sanctified 999.9 Fine Silver Pooja Collection",
      mediaUrl: "catSilverArticles",
      postUrl: "https://www.instagram.com/lalithajewellerymart/",
      caption:
        "Purity sanctified. Hand-engraved 999.9 fine silver pooja articles, kalash, and diyas for festive pujas and auspicious housewarmings. 🕉️ #SilverPooja #SilverArticles #PureSilver",
      viewsOrLikes: "21.3K likes",
      tag: "Pure Silver 999",
      aspectRatio: "square",
    },
  ],
};

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  rates: {
    gold24k: {
      purity: "24 Karat (99.9% Pure Gold)",
      ratePerGram: 8890,
      ratePer10g: 88900,
      changeToday: 45,
      trend: "up",
    },
    gold22k: {
      purity: "22 Karat (91.6% Hallmark Gold)",
      ratePerGram: 8149,
      ratePer10g: 81490,
      changeToday: 40,
      trend: "up",
    },
    gold18k: {
      purity: "18 Karat (75.0% Fine Diamond Gold)",
      ratePerGram: 6668,
      ratePer10g: 66680,
      changeToday: 30,
      trend: "up",
    },
    silver999: {
      purity: "Fine Silver (99.9%)",
      ratePerGram: 104,
      ratePerKg: 104000,
      changeToday: -1,
      trend: "down",
    },
    silver925: {
      purity: "Sterling Silver (92.5%)",
      ratePerGram: 96,
      ratePerKg: 96000,
      changeToday: -1,
      trend: "down",
    },
    lastUpdated: new Date().toISOString(),
    currency: "INR",
  },
  display: {
    showImages: true,
    hideImagePanels: false,
    tickerSpeed: "normal",
    showTickerOnAllPages: true,
    compactCardsMode: false,
  },
  sectionImages: {},
  payment: {
    qrCodeUrl: null,
    upiId: "lalithajewellerymart@upi",
    accountName: "Lalitha Jewellery Mart",
    bankName: "HDFC Bank",
    accountNumber: "50200084920194",
    ifscCode: "HDFC0001234",
    branch: "Heritage Flagship Quarter, Mysore",
    instructions: "Please mention your Name / Scheme Account Number in the payment remarks.",
    whatsappNumber: "8197799994",
    onlinePortalUrl: "https://form.qfixonline.com/laithamart",
  },
  collections: DEFAULT_COLLECTIONS,
  instagram: DEFAULT_INSTAGRAM_FEED,
  adminNote: "Market rates verified with Bullion Association standards.",
};
