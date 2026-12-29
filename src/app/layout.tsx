import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/shared/MotionProvider";
import { SITE_CONFIG } from "@/data/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bekipictures.com"),
  title: {
    default: "Beki Pictures | Photography & Videography in Adama, Ethiopia",
    template: "%s | Beki Pictures",
  },
  description:
    "Discover Beki Pictures in Adama, Ethiopia. Professional photography, graduation sessions, wedding photography, event coverage, videography, photo editing and printing.",
  keywords: [
    "Photography studio in Adama",
    "Graduation photographer in Adama",
    "Wedding photography in Adama",
    "Event photographer in Adama",
    "Portrait photography in Adama",
    "Beki Pictures",
    "Adama Ethiopia photography",
    "Videography Adama",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bekipictures.com",
    siteName: "Beki Pictures",
    title: "Beki Pictures | Photography & Videography in Adama, Ethiopia",
    description:
      "See. Admire. Remember. Professional photography and cinematic videography studio at German City Mall, Adama, Ethiopia.",
    images: [
      {
        url: "/placeholders/hero-editorial.jpg",
        width: 1200,
        height: 675,
        alt: "Beki Pictures — Photography & Videography in Adama, Ethiopia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beki Pictures | Photography & Videography in Adama, Ethiopia",
    description:
      "See. Admire. Remember. Professional photography and cinematic videography in Adama, Ethiopia.",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_CONFIG.name,
  description:
    "Professional photography and videography studio in Adama, Ethiopia offering portrait, graduation, wedding, event coverage, video production, and photo printing.",
  slogan: SITE_CONFIG.tagline,
  telephone: SITE_CONFIG.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "German City Mall, 3rd Floor, Office No. 348",
    addressLocality: "Adama",
    addressCountry: "ET",
  },
  sameAs: [
    SITE_CONFIG.socials.instagram,
    SITE_CONFIG.socials.facebook,
    SITE_CONFIG.socials.threads,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#F7F4EF] text-[#292929]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
