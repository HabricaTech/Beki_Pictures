"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { VideoModal } from "@/components/portfolio/VideoModal";
import type { FilmItem } from "@/types";

interface FilmCollectionViewProps {
  films: FilmItem[];
}

export function FilmCollectionView({ films }: FilmCollectionViewProps) {
  const [selectedFilm, setSelectedFilm] = useState<FilmItem | null>(null);
  const featured = films.find((f) => f.featured) ?? films[0];
  const others = films.filter((f) => f.id !== featured?.id);

  return (
    <>
      {featured && (
        <div>
          <button
            type="button"
            onClick={() => setSelectedFilm(featured)}
            aria-label={`Play featured film ${featured.title}`}
            className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#15110F] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A47C55]"
          >
            <Image
              src={featured.thumbnail}
              alt={featured.thumbnailAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-85 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#211C19]/90 via-[#211C19]/30 to-transparent" />

            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-20 h-20 rounded-full border border-white/50 bg-[#211C19]/60 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-[#A47C55] group-hover:border-[#A47C55]">
                <Play className="w-7 h-7 ml-0.5 fill-current" />
              </span>
            </div>

            {featured.isPlaceholder && (
              <span className="pointer-events-none absolute top-4 left-4 bg-[#211C19]/80 px-2.5 py-1 text-[10px] font-sans uppercase tracking-[0.16em] text-[#E8DFD3]">
                Preview Slot
              </span>
            )}

            <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10">
              <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#A47C55]">
                Featured · {featured.category} · {featured.duration}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-light mt-1">
                {featured.title}
              </h2>
              <p className="font-sans text-sm text-[#E8DFD3]/80 max-w-xl mt-2">
                {featured.description}
              </p>
            </div>
          </button>
        </div>
      )}

      {others.length > 0 && (
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {others.map((film) => (
            <button
              key={film.id}
              type="button"
              onClick={() => setSelectedFilm(film)}
              className="group text-left flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A47C55]"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#15110F]">
                <Image
                  src={film.thumbnail}
                  alt={film.thumbnailAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover opacity-85 transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-[#211C19]/25 group-hover:bg-[#211C19]/40 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full border border-white/50 bg-[#211C19]/60 flex items-center justify-center text-white group-hover:bg-[#A47C55] group-hover:border-[#A47C55] transition-colors">
                    <Play className="w-4 h-4 ml-0.5 fill-current" />
                  </span>
                </div>
                <span className="absolute bottom-3 right-3 bg-[#211C19]/80 px-2 py-0.5 font-sans text-[10px] tracking-[0.16em] text-white">
                  {film.duration}
                </span>
              </div>
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#A47C55] mt-4">
                {film.category}
              </p>
              <h3 className="font-serif text-2xl text-[#F7F4EF] mt-1 group-hover:text-[#A47C55] transition-colors">
                {film.title}
              </h3>
              <p className="font-sans text-xs text-[#E8DFD3]/75 mt-1.5 leading-relaxed">
                {film.description}
              </p>
            </button>
          ))}
        </div>
      )}

      <VideoModal film={selectedFilm} onClose={() => setSelectedFilm(null)} />
    </>
  );
}
