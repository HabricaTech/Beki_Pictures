"use client";

import { PORTFOLIO_ITEMS } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";
import { Gallery } from "@/components/portfolio/Gallery";

export function FeaturedPortfolio() {
  return (
    <section className="bg-[#F7F4EF] py-24 sm:py-32 border-b border-[#292929]/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <SectionHeading
            label="SELECTED STORIES"
            title={
              <>
                Moments captured.
                <br />
                <span className="italic text-[#A47C55]">Memories preserved.</span>
              </>
            }
            description="A collection of moments, people, celebrations, and stories captured through our lens."
          />
          <div className="shrink-0">
            <Button href="/portfolio" variant="dark" showArrow>
              VIEW ALL PHOTOGRAPHY
            </Button>
          </div>
        </div>

        <Gallery items={PORTFOLIO_ITEMS} showFilters featuredOnly />
      </div>
    </section>
  );
}
