"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PortfolioCollection } from "@/types";

interface CategoryGridProps {
  collections: PortfolioCollection[];
}

export function CategoryGrid({ collections }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14">
      {collections.map((collection, index) => {
        const isWide = index === 0 || index === 3 || index === 4;
        const spanClass =
          index === 0
            ? "md:col-span-7"
            : index === 1
              ? "md:col-span-5 md:mt-10"
              : index === 2
                ? "md:col-span-5"
                : index === 3
                  ? "md:col-span-7 md:mt-8"
                  : index === 4
                    ? "md:col-span-7"
                    : "md:col-span-5 md:mt-10";

        return (
          <motion.article
            key={collection.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.65,
              delay: (index % 2) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn("group flex flex-col", spanClass)}
          >
            <Link
              href={`/portfolio/${collection.slug}`}
              className={cn(
                "relative block w-full overflow-hidden bg-[#E8DFD3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A47C55]",
                isWide ? "aspect-[16/10]" : "aspect-[4/5]"
              )}
            >
              <Image
                src={collection.coverImage}
                alt={collection.coverAlt}
                fill
                sizes={
                  isWide
                    ? "(max-width: 768px) 100vw, 58vw"
                    : "(max-width: 768px) 100vw, 42vw"
                }
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-[#211C19]/0 group-hover:bg-[#211C19]/25 transition-colors duration-500" />

              <span className="absolute top-4 left-4 bg-[#F7F4EF]/90 px-2.5 py-1 font-sans text-[11px] tracking-[0.2em] text-[#211C19]">
                {collection.number}
              </span>

              {collection.isPlaceholder && (
                <span className="pointer-events-none absolute bottom-3 left-3 bg-[#211C19]/80 px-2.5 py-1 text-[10px] font-sans uppercase tracking-[0.16em] text-[#F7F4EF]">
                  Preview Cover
                </span>
              )}
            </Link>

            <div className="pt-5 flex flex-col flex-1 justify-between">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#211C19] font-normal group-hover:text-[#A47C55] transition-colors">
                  <Link href={`/portfolio/${collection.slug}`}>
                    {collection.title}
                  </Link>
                </h2>
                <p className="font-sans text-sm text-[#77716B] mt-2 leading-relaxed max-w-lg">
                  {collection.shortDescription}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#292929]/10">
                <Link
                  href={`/portfolio/${collection.slug}`}
                  className="inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#211C19] group-hover:text-[#A47C55] transition-colors"
                >
                  <span>Explore Collection</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
