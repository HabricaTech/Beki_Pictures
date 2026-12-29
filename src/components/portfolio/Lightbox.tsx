"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PortfolioItem } from "@/types";

interface LightboxProps {
  items: PortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const activeItem =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-[#211C19]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-[#F7F4EF]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="font-sans text-xs uppercase tracking-[0.2em] text-[#E8DFD3]/75">
              <span>{activeItem.category}</span>
              <span className="mx-2 text-[#A47C55]">·</span>
              <span>
                {activeIndex + 1} / {items.length}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="p-2 text-[#F7F4EF]/80 hover:text-[#A47C55] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="relative flex-1 my-4 flex items-center justify-center max-w-5xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-[65vh] sm:h-[74vh]"
            >
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </motion.div>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous photograph"
                  className="absolute left-0 sm:-left-12 top-1/2 -translate-y-1/2 p-3 text-[#F7F4EF]/80 hover:text-[#A47C55] bg-[#211C19]/60 sm:bg-transparent transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next photograph"
                  className="absolute right-0 sm:-right-12 top-1/2 -translate-y-1/2 p-3 text-[#F7F4EF]/80 hover:text-[#A47C55] bg-[#211C19]/60 sm:bg-transparent transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Caption Bar */}
          <div
            className="text-center max-w-2xl mx-auto text-[#F7F4EF] space-y-1"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-2xl font-light">{activeItem.title}</h3>
            <p className="font-sans text-xs text-[#E8DFD3]/75">
              {activeItem.caption} · {activeItem.location}
            </p>
            {activeItem.isPlaceholder && (
              <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#A47C55] pt-1">
                Temporary Layout Placeholder — Not a Completed Client Project
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
