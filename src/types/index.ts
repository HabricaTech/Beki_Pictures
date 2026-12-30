export type PortfolioCategory =
  | "All"
  | "Weddings"
  | "Graduations"
  | "Portraits"
  | "Baby Showers"
  | "Birthdays"
  | "Celebrations"
  | "Cultural Events";

export type PortfolioCollectionSlug =
  | "weddings"
  | "graduations"
  | "events"
  | "portraits"
  | "cultural"
  | "birthdays"
  | "films";

export interface PortfolioCollection {
  slug: PortfolioCollectionSlug;
  number: string;
  title: string;
  shortDescription: string;
  introDescription: string;
  coverImage: string;
  coverAlt: string;
  isPlaceholder: boolean;
  /** Dedicated widescreen hero banner for /portfolio/[slug] */
  heroImage?: string;
  heroAlt?: string;
  heroIsPlaceholder?: boolean;
  /** PortfolioItem categories included in this collection (for photo collections) */
  categories: Array<Exclude<PortfolioCategory, "All">>;
  /** True for the Films & Videography collection */
  isFilmCollection?: boolean;
  /** Service title prefilled on /contact?service=... */
  bookingService: string;
  /** Prefilled WhatsApp inquiry message */
  whatsappMessage: string;
  seoTitle: string;
  seoDescription: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  examples: string[];
  image: string;
  imageAlt: string;
  isPlaceholder: boolean;
  aspectRatio: "portrait" | "landscape" | "wide";
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  caption: string;
  location: string;
  image: string;
  alt: string;
  width?: number;
  height?: number;
  aspect: "portrait" | "landscape" | "tall" | "square";
  featured?: boolean;
  /**
   * True when displaying temporary layout placeholder photography.
   * Set to false once official Beki Pictures client assets are added.
   */
  isPlaceholder: boolean;
}

export interface FilmItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  /**
   * Optional Cloudinary / external MP4 or YouTube/Vimeo embed URL.
   * When omitted, the player displays a clear studio preview notice.
   */
  videoUrl?: string;
  featured?: boolean;
  isPlaceholder: boolean;
}

export interface ApproachPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface ContactSubmission {
  fullName: string;
  phone: string;
  service: string;
  eventDate: string;
  message: string;
  website?: string; // Honeypot field for spam protection
}
