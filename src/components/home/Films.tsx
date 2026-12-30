"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { FILM_ITEMS } from "@/data/films";
import { VideoModal } from "@/components/portfolio/VideoModal";
import { cn } from "@/lib/utils";
import type { FilmItem } from "@/types";

export function Films() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedFilm, setSelectedFilm] = useState<FilmItem | null>(null);

  const activeFilm = FILM_ITEMS[activeIndex] ?? FILM_ITEMS[0];

  return (
    <section className="bg-[#F7F4EF] py-20 sm:py-24 border-b border-[#292929]/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side — Minimal Heading & Interactive Film List */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55]">
                FILMS &amp; VIDEO
              </p>
              <h2 className="font-serif font-light text-4xl sm:text-5xl text-[#211C19] leading-[1.08]">
                Stories in <span className="italic text-[#A47C55]">motion.</span>
              </h2>
              <p className="font-sans text-sm text-[#77716B] leading-relaxed">
                Short cinematic highlights from weddings, graduations, and
                celebrations.
              </p>
            </div>

            <div className="divide-y divide-[#292929]/12 border-t border-b border-[#292929]/12">
              {FILM_ITEMS.map((film, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={film.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group w-full py-4 flex items-center justify-between gap-4 text-left transition-colors"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={cn(
                          "font-sans text-[11px] tracking-[0.18em] shrink-0 transition-colors",
                          isActive
                            ? "text-[#A47C55] font-medium"
                            : "text-[#77716B]"
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={cn(
                            "font-serif text-xl truncate transition-colors",
                            isActive
                              ? "text-[#211C19] italic"
                              : "text-[#211C19]/75 group-hover:text-[#A47C55]"
                          )}
                        >
                          {film.title}
                        </p>
                        <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#77716B]">
                          {film.category}
                        </p>
                      </div>
                    </div>
                    <span className="font-sans text-[11px] text-[#77716B] shrink-0">
                      {film.duration}
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/films"
              className="group inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#211C19] border-b border-[#211C19]/40 pb-1 hover:text-[#A47C55] hover:border-[#A47C55] transition-colors"
            >
              <span>View All Films</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Right Side — Active Film Preview */}
          {activeFilm && (
            <motion.div
              key={activeFilm.id}
              initial={{ opacity: 0.6, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <button
                type="button"
                onClick={() => setSelectedFilm(activeFilm)}
                aria-label={`Play ${activeFilm.title}`}
                className="group relative block w-full aspect-[16/10] overflow-hidden bg-[#E8DFD3] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A47C55]"
              >
                <Image
                  src={activeFilm.thumbnail}
                  alt={activeFilm.thumbnailAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-[#211C19]/15 group-hover:bg-[#211C19]/25 transition-colors duration-500" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#F7F4EF]/92 text-[#211C19] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#A47C55] group-hover:text-white">
                    <Play className="w-6 h-6 ml-0.5 fill-current" />
                  </span>
                </div>

                <span className="absolute bottom-4 right-4 bg-[#F7F4EF]/90 px-3 py-1 font-sans text-[11px] tracking-[0.16em] text-[#211C19]">
                  {activeFilm.duration}
                </span>
              </button>
            </motion.div>
          )}
        </div>
      </div>

      <VideoModal film={selectedFilm} onClose={() => setSelectedFilm(null)} />
    </section>
  );
}
