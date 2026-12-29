import type { PortfolioCategory, PortfolioItem } from "@/types";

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
 * Add verified Beki Pictures images here (Cloudinary URLs or /public/portfolio/...).
 * When populated, these will appear first without placeholder notices.
 */
export const OFFICIAL_PORTFOLIO_ITEMS: PortfolioItem[] = [];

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
    image: "/placeholders/service-graduation.jpg",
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

export const PORTFOLIO_ITEMS: PortfolioItem[] =
  OFFICIAL_PORTFOLIO_ITEMS.length > 0
    ? OFFICIAL_PORTFOLIO_ITEMS
    : LAYOUT_PLACEHOLDER_ITEMS;
