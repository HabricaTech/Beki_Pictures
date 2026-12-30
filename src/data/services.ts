import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    id: "birthday-photography",
    number: "01",
    slug: "birthday-photography",
    title: "Birthday Photography",
    shortTitle: "Birthday Photography",
    description:
      "Joyful birthday portraits, milestone celebrations, and candid moments with family and friends.",
    longDescription:
      "From milestone birthdays to intimate gatherings, we capture the energy, details, and laughter that make every birthday unforgettable.",
    examples: [
      "Birthday portraits",
      "Milestone celebrations",
      "Cake cutting & details",
      "Family & friend moments",
      "Studio birthday shoots",
    ],
    image: "/portfolio/birthdays/birthday-01.webp",
    imageAlt: "Birthday Photography by Beki Pictures",
    isPlaceholder: false,
    aspectRatio: "portrait",
  },
  {
    id: "graduation-photography",
    number: "02",
    slug: "graduation-photography",
    title: "Graduation Photography",
    shortTitle: "Graduation Photography",
    description:
      "Celebrate your academic achievements with photographs that preserve one of life's proudest milestones.",
    longDescription:
      "Graduation marks years of dedication and growth. We photograph individual portraits, family celebrations, and group moments so this milestone is preserved with dignity and warmth.",
    examples: [
      "Individual graduation portraits",
      "Graduation group photography",
      "Graduation celebrations",
      "Creative graduation sessions",
    ],
    image: "/portfolio/graduations/graduation-01.webp",
    imageAlt: "Graduation Photography by Beki Pictures",
    isPlaceholder: false,
    aspectRatio: "portrait",
  },
  {
    id: "wedding-engagement",
    number: "03",
    slug: "wedding-engagement",
    title: "Wedding & Engagement",
    shortTitle: "Wedding & Engagement",
    description:
      "Preserving the emotions, details, and unforgettable moments of your special day.",
    longDescription:
      "From quiet pre-ceremony anticipation to the energy of the celebration, we document weddings and engagements with an editorial sensibility that honors every detail and emotion.",
    examples: [
      "Wedding photography",
      "Engagement photoshoots",
      "Couple photography",
      "Wedding event coverage",
    ],
    image: "/portfolio/weddings/wedding-01.webp",
    imageAlt: "Wedding & Engagement photography by Beki Pictures",
    isPlaceholder: false,
    aspectRatio: "portrait",
  },
  {
    id: "events-celebrations",
    number: "04",
    slug: "events-celebrations",
    title: "Events & Celebrations",
    shortTitle: "Events & Celebrations",
    description:
      "Capturing the energy, people, details, and emotions behind life's special celebrations.",
    longDescription:
      "Life's gatherings bring loved ones together. We cover baby showers, birthdays, anniversaries, and cultural celebrations across Adama and beyond with an attentive, unobtrusive presence.",
    examples: [
      "Baby showers",
      "Birthdays",
      "Anniversaries",
      "Cultural celebrations",
      "Family events",
      "Other special occasions",
    ],
    image: "/portfolio/events/event-01.webp",
    imageAlt: "Events & Celebrations photography by Beki Pictures",
    isPlaceholder: false,
    aspectRatio: "landscape",
  },
  {
    id: "cultural-photography",
    number: "05",
    slug: "cultural-photography",
    title: "Cultural Photography",
    shortTitle: "Cultural Photography",
    description:
      "Rich traditions, attire, ceremonies, and heritage moments documented with respect and warmth.",
    longDescription:
      "Cultural celebrations carry deep meaning across generations. We approach traditional ceremonies and heritage gatherings with care for color, texture, and storytelling.",
    examples: [
      "Traditional attire",
      "Cultural ceremonies",
      "Heritage portraits",
      "Family traditions",
      "Festival coverage",
    ],
    image: "/portfolio/cultural/cultural-01.webp",
    imageAlt: "Cultural Photography by Beki Pictures",
    isPlaceholder: false,
    aspectRatio: "portrait",
  },
  {
    id: "photo-editing-printing",
    number: "06",
    slug: "photo-editing-printing",
    title: "Photo Editing & Printing",
    shortTitle: "Photo Editing & Printing",
    description:
      "Giving photographs a polished finish and transforming digital memories into physical keepsakes.",
    longDescription:
      "A photograph is complete when it can be held, framed, and revisited. Our studio provides careful retouching, balanced color grading, and professional photo printing.",
    examples: [
      "Photo retouching",
      "Color correction",
      "Photo editing",
      "Professional photo printing",
    ],
    image: "/placeholders/service-print.jpg",
    imageAlt:
      "Editorial layout placeholder — archival fine-art prints on warm linen",
    isPlaceholder: true,
    aspectRatio: "portrait",
  },
];
