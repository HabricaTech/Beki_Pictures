"use client";

import { PORTFOLIO_COLLECTIONS } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";
import { CategoryGrid } from "@/components/portfolio/CategoryGrid";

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
            description="Explore our photography and film collections. Select a category below to view the full gallery."
          />
          <div className="shrink-0">
            <Button href="/portfolio" variant="dark" showArrow>
              VIEW ALL COLLECTIONS
            </Button>
          </div>
        </div>

        <CategoryGrid collections={PORTFOLIO_COLLECTIONS} />
      </div>
    </section>
  );
}
