import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getCollectionBySlug,
  getCollectionItems,
  getOtherCollections,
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

  const otherCollections = getOtherCollections(collection.slug);

  return (
    <>
      {/* Editorial Category Header */}
      <section
        className={
          isFilms
            ? "bg-[#211C19] text-[#F7F4EF] pt-36 pb-16 sm:pt-44 sm:pb-20 border-b border-white/10"
            : "bg-[#F7F4EF] text-[#211C19] pt-36 pb-16 sm:pt-44 sm:pb-20 border-b border-[#292929]/10"
        }
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/portfolio"
            className={
              isFilms
                ? "inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#E8DFD3]/75 hover:text-[#A47C55] transition-colors mb-8"
                : "inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B] hover:text-[#A47C55] transition-colors mb-8"
            }
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Portfolio Collections</span>
          </Link>

          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55] mb-4">
            COLLECTION {collection.number}
          </p>
          <h1
            className={
              isFilms
                ? "font-serif font-light text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] text-white max-w-3xl"
                : "font-serif font-light text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] text-[#211C19] max-w-3xl"
            }
          >
            {collection.title}
          </h1>
          <p
            className={
              isFilms
                ? "font-sans text-base text-[#E8DFD3]/80 max-w-2xl mt-6 leading-relaxed"
                : "font-sans text-base text-[#77716B] max-w-2xl mt-6 leading-relaxed"
            }
          >
            {collection.introDescription}
          </p>

          {!hasOfficialAssets && (
            <div
              className={
                isFilms
                  ? "mt-8 border-l-2 border-[#A47C55] bg-white/5 px-5 py-3.5 font-sans text-xs text-[#E8DFD3]/85 max-w-2xl"
                  : "mt-8 border-l-2 border-[#A47C55] bg-[#E8DFD3]/55 px-5 py-3.5 font-sans text-xs text-[#292929]/85 max-w-2xl"
              }
            >
              <strong className="font-medium uppercase tracking-[0.14em] text-[#A47C55] block mb-1">
                Collection Preview State
              </strong>
              Official {collection.title.toLowerCase()} assets from Beki
              Pictures are being prepared for this gallery. The frames below are
              clearly labeled layout previews demonstrating the editorial
              presentation.
            </div>
          )}
        </div>
      </section>

      {/* Gallery or Film Showcase */}
      <section
        className={
          isFilms
            ? "bg-[#211C19] text-[#F7F4EF] py-16 sm:py-24 border-b border-white/10"
            : "bg-[#F7F4EF] py-16 sm:py-24 border-b border-[#292929]/10"
        }
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {isFilms ? (
            <FilmCollectionView films={FILM_ITEMS} />
          ) : (
            <Gallery items={photoData.items} showFilters={false} />
          )}
        </div>
      </section>

      {/* Category-Specific Booking CTA */}
      <BookingCTA
        heading={`Inquire about ${collection.title}.`}
        description={`Planning a session or celebration in Adama? Reach out directly on WhatsApp or via our booking form with ${collection.bookingService} preselected.`}
        serviceName={collection.bookingService}
        whatsappMessage={collection.whatsappMessage}
      />

      {/* Other Collections Strip */}
      <section className="bg-[#E8DFD3]/40 py-16 sm:py-20 border-t border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#A47C55] mb-6">
            EXPLORE OTHER COLLECTIONS
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherCollections.map((other) => (
              <Link
                key={other.slug}
                href={`/portfolio/${other.slug}`}
                className="group flex items-center justify-between border border-[#292929]/15 bg-[#F7F4EF]/80 px-4 py-4 hover:border-[#A47C55] transition-colors"
              >
                <div>
                  <span className="font-sans text-[10px] tracking-[0.18em] text-[#A47C55] block">
                    {other.number}
                  </span>
                  <span className="font-serif text-lg text-[#211C19] group-hover:text-[#A47C55] transition-colors">
                    {other.title}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#77716B] group-hover:text-[#A47C55] transition-colors shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
