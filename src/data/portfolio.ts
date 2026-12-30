import type {
  PortfolioCategory,
  PortfolioCollection,
  PortfolioCollectionSlug,
  PortfolioItem,
} from "@/types";

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Weddings",
  "Graduations",
  "Portraits",
  "Baby Showers",
  "Celebrations",
  "Cultural Events",
];

/**
 * Official Beki Pictures portfolio photographs.
 * Verified images from @beki_pictures.ad.
 */
export const OFFICIAL_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "beki-wedding-01",
    title: "Wedding Portrait I",
    category: "Weddings",
    caption: "Wedding & engagement photography by Beki Pictures.",
    location: "Adama, Ethiopia",
    image: "/portfolio/weddings/wedding-01.jpg",
    alt: "Beki Pictures wedding photography",
    aspect: "square",
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "beki-wedding-02",
    title: "Wedding Portrait II",
    category: "Weddings",
    caption: "Wedding & engagement photography by Beki Pictures.",
    location: "Adama, Ethiopia",
    image: "/portfolio/weddings/wedding-02.jpg",
    alt: "Beki Pictures wedding photography",
    aspect: "square",
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "beki-wedding-03",
    title: "Wedding Celebration III",
    category: "Weddings",
    caption: "Wedding & engagement photography by Beki Pictures.",
    location: "Adama, Ethiopia",
    image: "/portfolio/weddings/wedding-03.jpg",
    alt: "Beki Pictures wedding photography",
    aspect: "square",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "beki-wedding-04",
    title: "Wedding Celebration IV",
    category: "Weddings",
    caption: "Wedding & engagement photography by Beki Pictures.",
    location: "Adama, Ethiopia",
    image: "/portfolio/weddings/wedding-04.jpg",
    alt: "Beki Pictures wedding photography",
    aspect: "square",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "beki-wedding-05",
    title: "Wedding Celebration V",
    category: "Weddings",
    caption: "Wedding & engagement photography by Beki Pictures.",
    location: "Adama, Ethiopia",
    image: "/portfolio/weddings/wedding-05.jpg",
    alt: "Beki Pictures wedding photography",
    aspect: "square",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "beki-wedding-06",
    title: "Wedding Celebration VI",
    category: "Weddings",
    caption: "Wedding & engagement photography by Beki Pictures.",
    location: "Adama, Ethiopia",
    image: "/portfolio/weddings/wedding-06.jpg",
    alt: "Beki Pictures wedding photography",
    aspect: "square",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "beki-wedding-07",
    title: "Wedding Celebration VII",
    category: "Weddings",
    caption: "Wedding & engagement photography by Beki Pictures.",
    location: "Adama, Ethiopia",
    image: "/portfolio/weddings/wedding-07.jpg",
    alt: "Beki Pictures wedding photography",
    aspect: "square",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "beki-wedding-08",
    title: "Wedding Celebration VIII",
    category: "Weddings",
    caption: "Wedding & engagement photography by Beki Pictures.",
    location: "Adama, Ethiopia",
    image: "/portfolio/weddings/wedding-08.jpg",
    alt: "Beki Pictures wedding photography",
    aspect: "square",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "beki-wedding-09",
    title: "Wedding Celebration IX",
    category: "Weddings",
    caption: "Wedding & engagement photography by Beki Pictures.",
    location: "Adama, Ethiopia",
    image: "/portfolio/weddings/wedding-09.jpg",
    alt: "Beki Pictures wedding photography",
    aspect: "square",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "beki-wedding-10",
    title: "Wedding Story Frame X",
    category: "Weddings",
    caption: "Wedding reel frame by Beki Pictures.",
    location: "Adama, Ethiopia",
    image: "/portfolio/weddings/wedding-10.jpg",
    alt: "Beki Pictures wedding reel still",
    aspect: "tall",
    featured: false,
    isPlaceholder: false,
  },
];

/**
 * Temporary layout placeholders used strictly for visual composition testing.
 * Never presented as completed Beki Pictures client projects.
 */
export const LAYOUT_PLACEHOLDER_ITEMS: PortfolioItem[] = [
  {
    id: "placeholder-wedding-01",
    title: "Golden Hour Couple Study",
    category: "Weddings",
    caption: "Layout placeholder — Wedding & engagement editorial framing.",
    location: "Adama, Ethiopia",
    image: "/placeholders/service-wedding.jpg",
    alt: "Layout placeholder image for wedding photography",
    aspect: "tall",
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "placeholder-portrait-01",
    title: "Warm Studio Portrait Study",
    category: "Portraits",
    caption: "Layout placeholder — Studio portrait lighting and composition.",
    location: "Adama, Ethiopia",
    image: "/placeholders/service-portrait.jpg",
    alt: "Layout placeholder image for studio portrait photography",
    aspect: "portrait",
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "placeholder-graduation-01",
    title: "Academic Milestone Study",
    category: "Graduations",
    caption: "Layout placeholder — Outdoor graduation portrait framing.",
    location: "Adama, Ethiopia",
    image: "/placeholders/cover-graduation.jpg",
    alt: "Layout placeholder image for graduation photography",
    aspect: "portrait",
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "placeholder-celebration-01",
    title: "Evening Gathering Study",
    category: "Celebrations",
    caption: "Layout placeholder — Candid celebration and warm ambient light.",
    location: "Adama, Ethiopia",
    image: "/placeholders/service-events.jpg",
    alt: "Layout placeholder image for celebration event photography",
    aspect: "landscape",
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "placeholder-cultural-01",
    title: "Golden Hour Heritage Study",
    category: "Cultural Events",
    caption: "Layout placeholder — Cultural celebration and evening storytelling.",
    location: "Adama, Ethiopia",
    image: "/placeholders/hero-editorial.jpg",
    alt: "Layout placeholder image for cultural event photography",
    aspect: "landscape",
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "placeholder-baby-shower-01",
    title: "Intimate Keepsake Study",
    category: "Baby Showers",
    caption: "Layout placeholder — Family milestone and archival print detail.",
    location: "Adama, Ethiopia",
    image: "/placeholders/service-print.jpg",
    alt: "Layout placeholder image for baby shower and family keepsakes",
    aspect: "square",
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "placeholder-portrait-02",
    title: "Studio Craft Study",
    category: "Portraits",
    caption: "Layout placeholder — Behind-the-lens studio preparation.",
    location: "German City Mall, Adama",
    image: "/placeholders/intro-studio.jpg",
    alt: "Layout placeholder image for studio craft",
    aspect: "portrait",
    featured: false,
    isPlaceholder: true,
  },
  {
    id: "placeholder-wedding-02",
    title: "Dusk Cinema & Stills Study",
    category: "Weddings",
    caption: "Layout placeholder — Evening reception storytelling.",
    location: "Adama, Ethiopia",
    image: "/placeholders/service-film.jpg",
    alt: "Layout placeholder image for wedding film and stills",
    aspect: "landscape",
    featured: false,
    isPlaceholder: true,
  },
];

const officialCategories = new Set(
  OFFICIAL_PORTFOLIO_ITEMS.map((item) => item.category)
);

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  ...OFFICIAL_PORTFOLIO_ITEMS,
  ...LAYOUT_PLACEHOLDER_ITEMS.filter(
    (item) => !officialCategories.has(item.category)
  ),
];

/**
 * Six dedicated editorial portfolio collections displayed on /portfolio
 * and routed to /portfolio/[slug].
 */
export const PORTFOLIO_COLLECTIONS: PortfolioCollection[] = [
  {
    slug: "weddings",
    number: "01",
    title: "Wedding Photography",
    shortDescription:
      "Intimate vows, candid joy, and timeless couple portraits preserved with editorial grace.",
    introDescription:
      "From quiet morning preparations to the celebration at dusk, our wedding photography focuses on genuine emotion, human connection, and the details you will want to remember for decades.",
    coverImage: "/portfolio/weddings/wedding-01.jpg",
    coverAlt: "Wedding Photography by Beki Pictures",
    isPlaceholder: false,
    heroImage: "/placeholders/hero-weddings-v2.jpg",
    heroAlt:
      "AI-generated still-life hero preview of deep red wedding roses on ivory silk",
    heroIsPlaceholder: true,
    categories: ["Weddings"],
    bookingService: "Wedding & Engagement",
    whatsappMessage:
      "Hello Beki Pictures, I would like to inquire about Wedding Photography.",
    seoTitle: "Wedding Photography",
    seoDescription:
      "Explore Wedding & Engagement photography by Beki Pictures in Adama, Ethiopia. Timeless wedding storytelling and couple portraits.",
  },
  {
    slug: "graduations",
    number: "02",
    title: "Graduation Photography",
    shortDescription:
      "Dignified individual and group portraits honoring years of dedication and achievement.",
    introDescription:
      "Graduation is one of life's proudest milestones. We craft confident, celebratory portraits for graduates, families, and friend groups in Adama.",
    coverImage: "/placeholders/cover-graduation.jpg",
    coverAlt: "Layout placeholder cover for Graduation Photography collection",
    isPlaceholder: true,
    heroImage: "/placeholders/hero-graduations.jpg",
    heroAlt:
      "AI-generated widescreen editorial hero preview for Graduation Photography",
    heroIsPlaceholder: true,
    categories: ["Graduations"],
    bookingService: "Graduation Photography",
    whatsappMessage:
      "Hello Beki Pictures, I would like to inquire about Graduation Photography.",
    seoTitle: "Graduation Photography",
    seoDescription:
      "Celebrate academic milestones with Graduation Photography by Beki Pictures in Adama, Ethiopia.",
  },
  {
    slug: "events",
    number: "03",
    title: "Event Photography",
    shortDescription:
      "Birthdays, baby showers, anniversaries, and family gatherings captured as they unfold.",
    introDescription:
      "Every celebration has its own rhythm—laughter, warm lighting, and the people who gathered to mark the occasion. We document events unobtrusively and completely.",
    coverImage: "/placeholders/service-events.jpg",
    coverAlt: "Layout placeholder cover for Event Photography collection",
    isPlaceholder: true,
    heroImage: "/placeholders/hero-events.jpg",
    heroAlt:
      "AI-generated widescreen editorial hero preview for Event Photography",
    heroIsPlaceholder: true,
    categories: ["Celebrations", "Baby Showers"],
    bookingService: "Events & Celebrations",
    whatsappMessage:
      "Hello Beki Pictures, I would like to inquire about Event Photography.",
    seoTitle: "Event Photography",
    seoDescription:
      "Event photography for birthdays, baby showers, anniversaries, and celebrations in Adama, Ethiopia by Beki Pictures.",
  },
  {
    slug: "portraits",
    number: "04",
    title: "Portrait Photography",
    shortDescription:
      "Personal, studio, and creative portraits shaped by natural light and thoughtful direction.",
    introDescription:
      "Inside our studio at German City Mall or on location, our portrait sessions are calm, personal, and tailored to bring out confidence and individuality.",
    coverImage: "/placeholders/service-portrait.jpg",
    coverAlt: "Layout placeholder cover for Portrait Photography collection",
    isPlaceholder: true,
    heroImage: "/placeholders/hero-portraits-v2.jpg",
    heroAlt:
      "AI-generated still-life hero preview of a medium-format camera in warm studio light",
    heroIsPlaceholder: true,
    categories: ["Portraits"],
    bookingService: "Portrait & Personal Photography",
    whatsappMessage:
      "Hello Beki Pictures, I would like to inquire about Portrait Photography.",
    seoTitle: "Portrait Photography",
    seoDescription:
      "Studio and outdoor Portrait Photography in Adama, Ethiopia by Beki Pictures.",
  },
  {
    slug: "cultural",
    number: "05",
    title: "Cultural Photography",
    shortDescription:
      "Rich traditions, attire, ceremonies, and heritage moments documented with respect and warmth.",
    introDescription:
      "Cultural celebrations carry deep meaning across generations. We approach traditional ceremonies and heritage gatherings with care for color, texture, and storytelling.",
    coverImage: "/placeholders/hero-editorial.jpg",
    coverAlt: "Layout placeholder cover for Cultural Photography collection",
    isPlaceholder: true,
    heroImage: "/placeholders/hero-cultural.jpg",
    heroAlt:
      "AI-generated widescreen editorial hero preview for Cultural Photography",
    heroIsPlaceholder: true,
    categories: ["Cultural Events"],
    bookingService: "Events & Celebrations",
    whatsappMessage:
      "Hello Beki Pictures, I would like to inquire about Cultural Photography.",
    seoTitle: "Cultural Photography",
    seoDescription:
      "Cultural event and heritage photography in Adama, Ethiopia by Beki Pictures.",
  },
  {
    slug: "films",
    number: "06",
    title: "Films & Videography",
    shortDescription:
      "Cinematic highlight reels, wedding films, and event videography crafted to move.",
    introDescription:
      "Through motion, ambient sound, and deliberate pacing, our films bring your most meaningful occasions back to life.",
    coverImage: "/placeholders/service-film.jpg",
    coverAlt: "Layout placeholder cover for Films & Videography collection",
    isPlaceholder: true,
    heroImage: "/placeholders/hero-films.jpg",
    heroAlt:
      "AI-generated widescreen editorial hero preview for Films & Videography",
    heroIsPlaceholder: true,
    categories: [],
    isFilmCollection: true,
    bookingService: "Video Production",
    whatsappMessage:
      "Hello Beki Pictures, I would like to inquire about Films & Videography.",
    seoTitle: "Films & Videography",
    seoDescription:
      "Cinematic wedding films, graduation reels, and event videography by Beki Pictures in Adama, Ethiopia.",
  },
];

export function getCollectionBySlug(
  slug: string
): PortfolioCollection | undefined {
  return PORTFOLIO_COLLECTIONS.find((c) => c.slug === slug);
}

export function getCollectionItems(collection: PortfolioCollection): {
  items: PortfolioItem[];
  hasOfficialAssets: boolean;
} {
  const officialMatches = OFFICIAL_PORTFOLIO_ITEMS.filter((item) =>
    collection.categories.includes(item.category)
  );
  if (officialMatches.length > 0) {
    return { items: officialMatches, hasOfficialAssets: true };
  }

  const placeholderMatches = LAYOUT_PLACEHOLDER_ITEMS.filter((item) =>
    collection.categories.includes(item.category)
  );
  return { items: placeholderMatches, hasOfficialAssets: false };
}

export function getOtherCollections(
  currentSlug: PortfolioCollectionSlug
): PortfolioCollection[] {
  return PORTFOLIO_COLLECTIONS.filter((c) => c.slug !== currentSlug);
}
