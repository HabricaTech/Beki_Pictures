import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    id: "portrait-photography",
    number: "01",
    slug: "portrait-personal-photography",
    title: "Portrait & Personal Photography",
    shortTitle: "Portrait Photography",
    description:
      "Beautifully composed portraits that express personality, confidence, and individuality.",
    longDescription:
      "Whether in our Adama studio at German City Mall or on location, our portrait sessions are designed to feel natural and unhurried—capturing genuine expression, poise, and character.",
    examples: [
      "Individual portraits",
      "Family portraits",
      "Couple photography",
      "Studio photoshoots",
      "Creative portraits",
    ],
    image: "/placeholders/service-portrait.jpg",
    imageAlt:
      "Editorial layout placeholder — studio portrait in warm natural tones",
    isPlaceholder: true,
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
    image: "/placeholders/service-graduation.jpg",
    imageAlt:
      "Editorial layout placeholder — dignified graduation portrait in golden light",
    isPlaceholder: true,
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
    image: "/placeholders/service-wedding.jpg",
    imageAlt:
      "Editorial layout placeholder — intimate golden hour wedding portrait",
    isPlaceholder: true,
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
    image: "/placeholders/service-events.jpg",
    imageAlt:
      "Editorial layout placeholder — warm candlelit celebration gathering",
    isPlaceholder: true,
    aspectRatio: "landscape",
  },
  {
    id: "video-production",
    number: "05",
    slug: "video-production",
    title: "Video Production",
    shortTitle: "Video Production",
    description:
      "Bringing meaningful moments to life through creative filming and professional editing.",
    longDescription:
      "Motion, sound, and pacing allow you to step back into a moment as it unfolded. We produce event films, highlight reels, and promotional videos crafted with cinematic care.",
    examples: [
      "Video shooting",
      "Event videography",
      "Cinematic films",
      "Video editing",
      "Promotional video production",
    ],
    image: "/placeholders/service-film.jpg",
    imageAlt:
      "Editorial layout placeholder — cinema camera filming an outdoor celebration at dusk",
    isPlaceholder: true,
    aspectRatio: "wide",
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
