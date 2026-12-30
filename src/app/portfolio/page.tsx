import type { Metadata } from "next";
import Link from "next/link";
import { PORTFOLIO_COLLECTIONS } from "@/data/portfolio";
import { CategoryGrid } from "@/components/portfolio/CategoryGrid";
import { BookingCTA } from "@/components/home/BookingCTA";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore Beki Pictures photography and videography collections in Adama, Ethiopia: Weddings, Graduations, Events, Portraits, Cultural Photography, Birthdays, and Films.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      {/* Clean, Compact Portfolio Header */}
      <section className="bg-[#F7F4EF] pt-28 pb-10 sm:pt-32 sm:pb-12 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55] mb-3">
            PORTFOLIO
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-serif font-light text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] text-[#211C19]">
                Our <span className="italic text-[#A47C55]">Collections.</span>
              </h1>
              <p className="font-sans text-sm sm:text-base text-[#77716B] max-w-xl mt-3 leading-relaxed">
                Choose a category below to explore our photography and film work
                from Adama, Ethiopia.
              </p>
            </div>

            {/* Quick Category Jump Links */}
            <nav
              aria-label="Quick Portfolio Navigation"
              className="flex flex-wrap gap-2"
            >
              {PORTFOLIO_COLLECTIONS.map((collection) => (
                <Link
                  key={collection.slug}
                  href={`/portfolio/${collection.slug}`}
                  className="px-3.5 py-2 border border-[#292929]/15 bg-white/70 font-sans text-[11px] uppercase tracking-[0.14em] text-[#292929] hover:border-[#A47C55] hover:text-[#A47C55] transition-colors"
                >
                  {collection.title.replace(" Photography", "")}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* Organized 3-Column Collections Grid */}
      <section className="bg-[#F7F4EF] py-14 sm:py-20 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <CategoryGrid collections={PORTFOLIO_COLLECTIONS} />
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
