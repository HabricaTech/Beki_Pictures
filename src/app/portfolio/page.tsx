import type { Metadata } from "next";
import {
  PORTFOLIO_COLLECTIONS,
} from "@/data/portfolio";
import { CategoryGrid } from "@/components/portfolio/CategoryGrid";
import { BookingCTA } from "@/components/home/BookingCTA";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore Beki Pictures photography and videography collections in Adama, Ethiopia: Weddings, Graduations, Events, Portraits, Cultural Photography, and Films.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  const hasAnyPreviewCovers = PORTFOLIO_COLLECTIONS.some(
    (c) => c.isPlaceholder
  );

  return (
    <>
      <section className="bg-[#F7F4EF] pt-36 pb-16 sm:pt-44 sm:pb-24 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55] mb-5">
            PORTFOLIO COLLECTIONS
          </p>
          <h1 className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] text-[#211C19] max-w-3xl">
            Moments captured.
            <br />
            <span className="italic text-[#A47C55]">Memories preserved.</span>
          </h1>
          <p className="font-sans text-base text-[#77716B] max-w-2xl mt-6 leading-relaxed">
            Select a collection below to explore our photography and film work
            across weddings, graduations, celebrations, portraits, and
            cultural gatherings in Adama, Ethiopia.
          </p>

          {hasAnyPreviewCovers && (
            <div className="mt-8 inline-block border-l-2 border-[#A47C55] bg-[#E8DFD3]/50 px-5 py-3 font-sans text-xs text-[#292929]/85">
              Collections marked &ldquo;Preview Cover&rdquo; are temporary
              layout placeholders until official Beki Pictures photographs for
              those categories are added.
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#F7F4EF] py-20 sm:py-28 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <CategoryGrid collections={PORTFOLIO_COLLECTIONS} />
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
