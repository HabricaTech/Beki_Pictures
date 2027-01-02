"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full h-[65svh] min-h-[400px] sm:h-[80svh] lg:h-[100svh] overflow-hidden bg-[#211C19]">
      {/* Full-bleed Responsive Homepage Hero Video */}
      <motion.div
        initial={{ scale: 1.03, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <video
          src="/videos/beki-hero.mp4"
          poster="/hero/home-hero.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211C19]/30 via-transparent to-[#211C19]/20" />
      </motion.div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#services"
        aria-label="Scroll to services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="hidden sm:flex absolute bottom-6 right-6 lg:bottom-8 lg:right-10 z-10 flex-col items-center gap-2 text-[#E8DFD3]/80 hover:text-[#A47C55] transition-colors"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.24em] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <ArrowDown className="w-3.5 h-3.5" />
      </motion.a>
    </section>
  );
}
