import type { Metadata } from "next";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";
import { Gallery } from "@/components/portfolio/Gallery";
import { BookingCTA } from "@/components/home/BookingCTA";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse photography from Beki Pictures in Adama, Ethiopia across weddings, graduations, portraits, baby showers, celebrations, and cultural events.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-[#F7F4EF] pt-36 pb-16 sm:pt-44 sm:pb-24 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55] mb-5">
            PORTFOLIO
          </p>
          <h1 className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] text-[#211C19] max-w-3xl">
            Moments captured.
            <br />
            <span className="italic text-[#A47C55]">Memories preserved.</span>
          </h1>
          <p className="font-sans text-base text-[#77716B] max-w-2xl mt-6 leading-relaxed">
            Explore our photography across weddings, graduations, studio
            portraits, baby showers, celebrations, and cultural gatherings.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F4EF] py-16 sm:py-24 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Gallery items={PORTFOLIO_ITEMS} showFilters />
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
