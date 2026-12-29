import type { FilmItem } from "@/types";

/**
 * Official Beki Pictures films.
 * Populate with Cloudinary video URLs or embed links as studio reels are uploaded.
 */
export const OFFICIAL_FILMS: FilmItem[] = [];

export const LAYOUT_PLACEHOLDER_FILMS: FilmItem[] = [
  {
    id: "film-showreel-preview",
    title: "Beki Pictures — Studio Storytelling Preview",
    category: "Showreel",
    duration: "02:15",
    description:
      "A visual rhythm of light, movement, and celebration—crafted to preserve the atmosphere of life's defining moments.",
    thumbnail: "/placeholders/service-film.jpg",
    thumbnailAlt:
      "Layout placeholder — cinema camera filming an outdoor celebration at dusk",
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "film-wedding-preview",
    title: "Evening Vows & Celebration",
    category: "Wedding Film",
    duration: "03:40",
    description:
      "Intimate moments, natural sound, and cinematic pacing designed to let couples relive their wedding day.",
    thumbnail: "/placeholders/hero-editorial.jpg",
    thumbnailAlt:
      "Layout placeholder — golden hour couple walking in evening attire",
    isPlaceholder: true,
  },
  {
    id: "film-graduation-preview",
    title: "Graduation Day Highlights",
    category: "Graduation Film",
    duration: "01:50",
    description:
      "Celebrating academic milestones, proud families, and joyful gatherings in Adama.",
    thumbnail: "/placeholders/service-graduation.jpg",
    thumbnailAlt:
      "Layout placeholder — graduation portrait in warm afternoon light",
    isPlaceholder: true,
  },
  {
    id: "film-events-preview",
    title: "Gatherings & Cultural Moments",
    category: "Event Film",
    duration: "02:30",
    description:
      "Dynamic event coverage capturing music, laughter, and the details that bring people together.",
    thumbnail: "/placeholders/service-events.jpg",
    thumbnailAlt:
      "Layout placeholder — candlelit celebration and candid laughter",
    isPlaceholder: true,
  },
];

export const FILM_ITEMS: FilmItem[] =
  OFFICIAL_FILMS.length > 0 ? OFFICIAL_FILMS : LAYOUT_PLACEHOLDER_FILMS;
