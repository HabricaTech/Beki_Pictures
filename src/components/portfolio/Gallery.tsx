"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { PORTFOLIO_CATEGORIES } from "@/data/portfolio";
import { GalleryFilter } from "@/components/portfolio/GalleryFilter";
import { Lightbox } from "@/components/portfolio/Lightbox";
import { cn } from "@/lib/utils";
import type { PortfolioCategory, PortfolioItem } from "@/types";

interface GalleryProps {
  items: PortfolioItem[];
  showFilters?: boolean;
  featuredOnly?: boolean;
  /** When true, renders images at their natural aspect ratio without cropping */
  preserveAspect?: boolean;
}

const ASPECT_CLASSES: Record<PortfolioItem["aspect"], string> = {
  tall: "aspect-[3/4] md:row-span-2",
  portrait: "aspect-[4/5]",
  landscape: "aspect-[16/10] md:col-span-2",
  square: "aspect-square",
};

export function Gallery({
  items,
  showFilters = true,
  featuredOnly = false,
  preserveAspect = false,
}: GalleryProps) {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    const base = featuredOnly ? items.filter((item) => item.featured) : items;
    if (activeCategory === "All") return base;
    return base.filter((item) => item.category === activeCategory);
  }, [items, activeCategory, featuredOnly]);

  const hasPlaceholders = filteredItems.some((item) => item.isPlaceholder);

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  };

  return (
    <div className="space-y-10">
      {showFilters && (
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <GalleryFilter
            categories={PORTFOLIO_CATEGORIES}
            activeCategory={activeCategory}
            onSelect={(cat) => {
              setActiveCategory(cat);
              setLightboxIndex(null);
            }}
          />
          {hasPlaceholders && (
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#77716B]">
              Layout Preview Mode — Temporary Placeholder Assets
            </p>
          )}
        </div>
      )}

      {filteredItems.length === 0 ? (
        <div className="py-20 text-center border border-[#292929]/10 bg-[#E8DFD3]/30">
          <p className="font-serif text-2xl text-[#211C19]">
            No photographs in this category yet.
          </p>
          <p className="font-sans text-sm text-[#77716B] mt-2">
            Select another category to explore more stories.
          </p>
        </div>
      ) : preserveAspect ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 lg:gap-8 space-y-6 lg:space-y-8">
          {filteredItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${item.title} in full screen`}
                className="relative w-full overflow-hidden bg-[#E8DFD3] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A47C55]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={item.width ?? 1080}
                  height={item.height ?? 1350}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full h-auto block"
                />
                <div className="absolute inset-0 bg-[#211C19]/0 group-hover:bg-[#211C19]/20 transition-colors duration-500" />
                <div className="absolute top-4 right-4 w-9 h-9 bg-[#F7F4EF]/90 text-[#211C19] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-4 h-4" />
                </div>
                {item.isPlaceholder && (
                  <span className="pointer-events-none absolute bottom-3 left-3 bg-[#211C19]/80 px-2.5 py-1 text-[10px] font-sans uppercase tracking-[0.16em] text-[#F7F4EF]">
                    Layout Placeholder
                  </span>
                )}
              </button>

              <div className="pt-3 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl text-[#211C19] font-normal">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-[#77716B] mt-0.5">
                    {item.caption}
                  </p>
                </div>
                <span className="shrink-0 font-sans text-[10px] uppercase tracking-[0.2em] text-[#A47C55]">
                  {item.category}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredItems.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "group relative flex flex-col",
                item.aspect === "landscape" ? "md:col-span-2" : ""
              )}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${item.title} in full screen`}
                className={cn(
                  "relative w-full overflow-hidden bg-[#E8DFD3] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A47C55]",
                  ASPECT_CLASSES[item.aspect] === "aspect-[16/10] md:col-span-2"
                    ? "aspect-[16/10]"
                    : item.aspect === "tall"
                      ? "aspect-[3/4]"
                      : item.aspect === "square"
                        ? "aspect-square"
                        : "aspect-[4/5]"
                )}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes={
                    item.aspect === "landscape"
                      ? "(max-width: 768px) 100vw, 66vw"
                      : "(max-width: 768px) 100vw, 33vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-[#211C19]/0 group-hover:bg-[#211C19]/25 transition-colors duration-500" />
                <div className="absolute top-4 right-4 w-9 h-9 bg-[#F7F4EF]/90 text-[#211C19] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-4 h-4" />
                </div>
                {item.isPlaceholder && (
                  <span className="pointer-events-none absolute bottom-3 left-3 bg-[#211C19]/80 px-2.5 py-1 text-[10px] font-sans uppercase tracking-[0.16em] text-[#F7F4EF]">
                    Layout Placeholder
                  </span>
                )}
              </button>

              <div className="pt-4 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#211C19] font-normal">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-[#77716B] mt-1">
                    {item.caption}
                  </p>
                </div>
                <span className="shrink-0 font-sans text-[10px] uppercase tracking-[0.2em] text-[#A47C55]">
                  {item.category}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      <Lightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
