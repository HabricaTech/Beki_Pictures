import type { ApproachPrinciple } from "@/types";

export const SITE_CONFIG = {
  name: "Beki Pictures",
  wordmark: "BEKI PICTURES",
  tagline: "See. Admire. Remember.",
  locationShort: "Adama, Ethiopia",
  locationFull: "German City Mall, 3rd Floor, Office No. 348, Adama, Ethiopia",
  addressLines: [
    "German City Mall",
    "3rd Floor, Office No. 348",
    "Adama, Ethiopia",
  ],
  phone: "+251 989 698 502",
  instagramHandle: "@bekitesfayee",
  socials: {
    instagram: "https://www.instagram.com/beki_pictures.ad/",
    facebook: "https://www.facebook.com/BekiPictures.et/",
    threads: "https://www.threads.com/@beki_pictures.ad",
  },
  defaultWhatsAppMessage:
    "Hello Beki Pictures, I would like to inquire about booking a photography or videography session.",
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Films", href: "/films" },
    { label: "Contact", href: "/contact" },
  ],
  hero: {
    label: "ADAMA, ETHIOPIA · PHOTOGRAPHY & FILMS",
    headingLine1: "Every moment deserves",
    headingLine2: "to be remembered.",
    tagline: "See. Admire. Remember.",
    description:
      "We capture life's beautiful moments through photography and cinematic storytelling, turning meaningful occasions into memories that last.",
    primaryCta: { label: "EXPLORE OUR WORK", href: "/portfolio" },
    secondaryCta: { label: "BOOK A SESSION", href: "/contact" },
    image: "/placeholders/hero-home-v3.jpg",
    imageAlt:
      "Beki Pictures hero preview — warm golden light through sheer ivory linen curtains with dried botanicals",
    isPlaceholder: true,
  },
  introduction: {
    label: "THE ART OF PRESERVING MOMENTS",
    headingLine1: "More than photographs.",
    headingLine2: "Stories that last.",
    paragraphs: [
      "Every smile, celebration, achievement, and unforgettable moment has a story worth preserving.",
      "At Beki Pictures, we believe photography is more than capturing an image. It is about preserving emotions, celebrating milestones, and creating memories people can revisit for years.",
    ],
    statement:
      "Based at German City Mall in Adama, Ethiopia, our studio approaches every session with patience, warmth, and an editorial eye.",
    primaryImage: "/placeholders/intro-studio.jpg",
    primaryImageAlt:
      "Editorial layout placeholder — medium-format camera preparation in warm studio light",
    secondaryImage: "/placeholders/service-portrait.jpg",
    secondaryImageAlt:
      "Editorial layout placeholder — classic studio portrait in warm natural tones",
    isPlaceholder: true,
  },
  brandStatement: {
    line1: "Your moments are temporary.",
    line2: "Your memories don't have to be.",
    image: "/placeholders/service-wedding.jpg",
    imageAlt:
      "Editorial layout placeholder — intimate golden hour wedding detail",
    isPlaceholder: true,
  },
  bookingCta: {
    heading: "Let's make your moments unforgettable.",
    description:
      "Have a special occasion coming up? Let's talk about capturing it beautifully.",
    primaryLabel: "BOOK YOUR PHOTOSHOOT",
  },
} as const;

export const APPROACH_PRINCIPLES: ApproachPrinciple[] = [
  {
    number: "01",
    title: "Creativity",
    description:
      "Every photograph is an opportunity to tell a meaningful story.",
  },
  {
    number: "02",
    title: "Attention to Detail",
    description:
      "We value the small details that make every moment unique.",
  },
  {
    number: "03",
    title: "Personal Experience",
    description:
      "Every occasion deserves an approach that reflects the people and the story.",
  },
  {
    number: "04",
    title: "Lasting Memories",
    description:
      "Our aim is to create photographs worth revisiting.",
  },
];
