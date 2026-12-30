import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getCollectionBySlug,
  getCollectionItems,
  PORTFOLIO_COLLECTIONS,
} from "@/data/portfolio";
import { FILM_ITEMS, OFFICIAL_FILMS } from "@/data/films";
import { Gallery } from "@/components/portfolio/Gallery";
import { FilmCollectionView } from "@/components/portfolio/FilmCollectionView";
import { BookingCTA } from "@/components/home/BookingCTA";

export function generateStaticParams() {
  return PORTFOLIO_COLLECTIONS.map((collection) => ({
    slug: collection.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return { title: "Collection Not Found" };
  }

  return {
    title: collection.seoTitle,
    description: collection.seoDescription,
    alternates: { canonical: `/portfolio/${collection.slug}` },
  };
}

export default async function PortfolioCollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const isFilms = Boolean(collection.isFilmCollection);
  const photoData = isFilms
    ? { items: [], hasOfficialAssets: OFFICIAL_FILMS.length > 0 }
    : getCollectionItems(collection);

  const hasOfficialAssets = isFilms
    ? OFFICIAL_FILMS.length > 0
    : photoData.hasOfficialAssets;

  return (
    <>
      {/* Full-Screen Category Hero with Text Overlay */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-end pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden bg-[#211C19]">
        <Image
          src={collection.heroImage ?? collection.coverImage}
          alt={collection.heroAlt ?? collection.coverAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#211C19]/88 via-[#211C19]/45 to-[#211C19]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211C19]/75 via-transparent to-[#211C19]/35" />

        {(collection.heroIsPlaceholder ?? collection.isPlaceholder) && (
          <span className="pointer-events-none absolute top-24 right-6 lg:right-10 z-10 bg-[#211C19]/75 px-3 py-1 text-[10px] font-sans uppercase tracking-[0.18em] text-[#E8DFD3]/90">
            Hero Preview
          </span>
        )}

        <div className="relative z-10 mx-auto max-w-7xl w-full px-6 lg:px-10">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#E8DFD3]/80 hover:text-[#A47C55] transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Collections</span>
          </Link>

          <h1 className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.75rem] leading-[1.04] text-white max-w-3xl">
            {collection.title}
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#E8DFD3]/85 max-w-lg mt-3 leading-relaxed">
            {collection.shortDescription}
          </p>
        </div>
      </section>

      {/* Gallery / Film Showcase with Side Category Switcher */}
      <section
        className={
          isFilms
            ? "bg-[#211C19] text-[#F7F4EF] py-16 sm:py-24 border-b border-white/10"
            : "bg-[#F7F4EF] py-16 sm:py-24 border-b border-[#292929]/10"
        }
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Side Category Navigation */}
            <aside className="lg:col-span-3 lg:sticky lg:top-28">
              <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#A47C55] mb-4">
                CATEGORIES
              </p>
              <nav
                aria-label="Portfolio Categories"
                className="flex flex-wrap lg:flex-col gap-2 lg:gap-1"
              >
                {PORTFOLIO_COLLECTIONS.map((item) => {
                  const isActive = item.slug === collection.slug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/portfolio/${item.slug}`}
                      aria-current={isActive ? "page" : undefined}
                      className={
                        isFilms
                          ? `group flex items-center justify-between px-3.5 py-2.5 border lg:border-0 lg:border-b lg:border-white/10 transition-colors ${
                              isActive
                                ? "border-[#A47C55] text-[#A47C55] bg-white/5 lg:bg-transparent"
                                : "border-white/15 text-[#E8DFD3]/80 hover:text-[#A47C55]"
                            }`
                          : `group flex items-center justify-between px-3.5 py-2.5 border lg:border-0 lg:border-b lg:border-[#292929]/10 transition-colors ${
                              isActive
                                ? "border-[#A47C55] text-[#A47C55] bg-[#E8DFD3]/50 lg:bg-transparent"
                                : "border-[#292929]/15 text-[#292929]/80 hover:text-[#A47C55]"
                            }`
                      }
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-sans text-[10px] tracking-[0.18em] text-[#A47C55]">
                          {item.number}
                        </span>
                        <span
                          className={`font-serif text-lg sm:text-xl ${
                            isActive ? "italic font-medium" : "font-normal"
                          }`}
                        >
                          {item.title}
                        </span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity hidden lg:block" />
                    </Link>
                  );
                })}
              </nav>
            </aside>

            {/* Main Category Collection */}
            <div className="lg:col-span-9 space-y-8">
              {!hasOfficialAssets && (
                <div
                  className={
                    isFilms
                      ? "border-l-2 border-[#A47C55] bg-white/5 px-5 py-3 font-sans text-xs text-[#E8DFD3]/85 max-w-2xl"
                      : "border-l-2 border-[#A47C55] bg-[#E8DFD3]/55 px-5 py-3 font-sans text-xs text-[#292929]/85 max-w-2xl"
                  }
                >
                  <strong className="font-medium uppercase tracking-[0.14em] text-[#A47C55] mr-2">
                    Preview State:
                  </strong>
                  Official {collection.title.toLowerCase()} assets from Beki
                  Pictures are being prepared. Frames below are labeled layout
                  previews.
                </div>
              )}

              {isFilms ? (
                <FilmCollectionView films={FILM_ITEMS} />
              ) : (
                <Gallery
                  items={photoData.items}
                  showFilters={false}
                  preserveAspect={
                    collection.slug === "graduations" ||
                    collection.slug === "weddings" ||
                    collection.slug === "cultural" ||
                    collection.slug === "birthdays" ||
                    collection.slug === "events"
                  }
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Category-Specific Booking CTA */}
      <BookingCTA
        heading={`Inquire about ${collection.title}.`}
        description={`Planning a session or celebration in Adama? Reach out directly on WhatsApp or via our booking form with ${collection.bookingService} preselected.`}
        serviceName={collection.bookingService}
        whatsappMessage={collection.whatsappMessage}
      />
    </>
  );
}
