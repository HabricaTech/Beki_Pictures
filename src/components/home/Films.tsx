"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { FILM_ITEMS } from "@/data/films";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";
import { VideoModal } from "@/components/portfolio/VideoModal";
import type { FilmItem } from "@/types";

export function Films() {
  const [selectedFilm, setSelectedFilm] = useState<FilmItem | null>(null);
  const featuredFilm =
    FILM_ITEMS.find((f) => f.featured) ?? FILM_ITEMS[0];
  const secondaryFilms = FILM_ITEMS.filter(
    (f) => f.id !== featuredFilm?.id
  ).slice(0, 3);

  return (
    <section className="bg-[#211C19] text-[#F7F4EF] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <SectionHeading
            theme="dark"
            label="BEYOND THE FRAME"
            title={
              <>
                Some moments are
                <br />
                <span className="italic text-[#A47C55]">meant to move.</span>
              </>
            }
            description="Through cinematic storytelling, we bring special moments back to life."
          />
          <Button href="/films" variant="outline-light" showArrow>
            Explore Films
          </Button>
        </div>

        {/* Featured Cinematic Video Preview */}
        {featuredFilm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="group relative"
          >
            <button
              type="button"
              onClick={() => setSelectedFilm(featuredFilm)}
              aria-label={`Play ${featuredFilm.title}`}
              className="relative block w-full aspect-[16/9] lg:aspect-[21/9] overflow-hidden bg-[#161210] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A47C55]"
            >
              <Image
                src={featuredFilm.thumbnail}
                alt={featuredFilm.thumbnailAlt}
                fill
                sizes="100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211C19]/85 via-[#211C19]/25 to-transparent" />

              {/* Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-white/50 bg-[#211C19]/60 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:border-[#A47C55] group-hover:bg-[#A47C55]">
                  <Play className="w-6 h-6 ml-0.5 fill-current" />
                </span>
              </div>

              {featuredFilm.isPlaceholder && (
                <span className="pointer-events-none absolute top-4 left-4 bg-[#211C19]/80 px-2.5 py-1 text-[10px] font-sans uppercase tracking-[0.16em] text-[#E8DFD3]">
                  Layout Preview
                </span>
              )}

              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#A47C55] mb-1.5">
                    {featuredFilm.category} · {featuredFilm.duration}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-4xl text-white font-light">
                    {featuredFilm.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#E8DFD3]/80 max-w-xl mt-2">
                    {featuredFilm.description}
                  </p>
                </div>
              </div>
            </button>
          </motion.div>
        )}

        {/* Secondary Video Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 pt-10 border-t border-white/10">
          {secondaryFilms.map((film) => (
            <button
              key={film.id}
              type="button"
              onClick={() => setSelectedFilm(film)}
              className="group text-left flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A47C55]"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#161210]">
                <Image
                  src={film.thumbnail}
                  alt={film.thumbnailAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04] opacity-85"
                />
                <div className="absolute inset-0 bg-[#211C19]/25 group-hover:bg-[#211C19]/40 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-11 h-11 rounded-full border border-white/50 bg-[#211C19]/60 flex items-center justify-center text-white group-hover:bg-[#A47C55] group-hover:border-[#A47C55] transition-colors">
                    <Play className="w-4 h-4 ml-0.5 fill-current" />
                  </span>
                </div>
                <span className="absolute bottom-2.5 right-3 font-sans text-[10px] tracking-[0.16em] text-white/90 bg-[#211C19]/75 px-2 py-0.5">
                  {film.duration}
                </span>
              </div>
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#A47C55] mt-4">
                {film.category}
              </p>
              <h4 className="font-serif text-xl text-[#F7F4EF] mt-1 group-hover:text-[#A47C55] transition-colors">
                {film.title}
              </h4>
              <p className="font-sans text-xs text-[#E8DFD3]/70 mt-1.5 leading-relaxed">
                {film.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      <VideoModal film={selectedFilm} onClose={() => setSelectedFilm(null)} />
    </section>
  );
}
