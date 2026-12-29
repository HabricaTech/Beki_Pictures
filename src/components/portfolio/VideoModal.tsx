"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { FilmItem } from "@/types";

interface VideoModalProps {
  film: FilmItem | null;
  onClose: () => void;
}

export function VideoModal({ film, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!film) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [film, onClose]);

  return (
    <AnimatePresence>
      {film && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={film.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#211C19]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#181412] border border-white/10 overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A47C55]">
                  {film.category} · {film.duration}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl text-[#F7F4EF] mt-0.5">
                  {film.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="p-2 text-[#F7F4EF]/80 hover:text-[#A47C55] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video bg-black">
              {film.videoUrl ? (
                <video
                  src={film.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={film.thumbnail}
                    alt={film.thumbnailAlt}
                    fill
                    sizes="100vw"
                    className="object-cover opacity-40"
                  />
                  <div className="relative z-10 max-w-md text-center px-6 py-8 bg-[#211C19]/90 border border-white/15">
                    <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A47C55] mb-2">
                      Studio Film Preview
                    </p>
                    <p className="font-serif text-2xl text-[#F7F4EF] mb-3">
                      Video asset ready for Cloudinary integration
                    </p>
                    <p className="font-sans text-xs text-[#E8DFD3]/75 leading-relaxed mb-5">
                      This slot is configured for optimized Cloudinary or
                      hosted video playback. Contact Beki Pictures to view
                      full private client reels.
                    </p>
                    <Link
                      href="/contact"
                      onClick={onClose}
                      className="inline-block bg-[#A47C55] text-white font-sans text-[11px] uppercase tracking-[0.18em] px-5 py-2.5 hover:bg-[#8C6743] transition-colors"
                    >
                      Inquire About Video Production
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 text-xs text-[#E8DFD3]/75 font-sans">
              {film.description}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
