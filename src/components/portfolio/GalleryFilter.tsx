"use client";

import { cn } from "@/lib/utils";
import type { PortfolioCategory } from "@/types";

interface GalleryFilterProps {
  categories: PortfolioCategory[];
  activeCategory: PortfolioCategory;
  onSelect: (category: PortfolioCategory) => void;
}

export function GalleryFilter({
  categories,
  activeCategory,
  onSelect,
}: GalleryFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter portfolio by category"
      className="flex flex-wrap gap-x-6 gap-y-3 border-b border-[#292929]/12 pb-4"
    >
      {categories.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            className={cn(
              "relative font-sans text-xs uppercase tracking-[0.18em] pb-2 transition-colors duration-300",
              isActive
                ? "text-[#211C19] font-medium"
                : "text-[#77716B] hover:text-[#A47C55]"
            )}
          >
            {category}
            {isActive && (
              <span className="absolute left-0 right-0 -bottom-[17px] h-[2px] bg-[#A47C55]" />
            )}
          </button>
        );
      })}
    </div>
  );
}
