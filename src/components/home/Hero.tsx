"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Button } from "@/components/shared/Button";

export function Hero() {
  const { hero } = SITE_CONFIG;

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-end pb-16 sm:pb-24 pt-32 overflow-hidden bg-[#211C19]">
      {/* Full-bleed Hero Photography */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211C19]/90 via-[#211C19]/45 to-[#211C19]/35" />
      </motion.div>

      {hero.isPlaceholder && (
        <span className="pointer-events-none absolute top-24 right-6 lg:right-10 z-20 bg-[#211C19]/75 px-3 py-1 text-[10px] font-sans uppercase tracking-[0.18em] text-[#E8DFD3]/85">
          Layout Placeholder Asset
        </span>
      )}

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 lg:px-10">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#E8DFD3]/90 mb-5"
          >
            {hero.label}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.75rem] leading-[1.03] text-white tracking-[-0.01em]"
          >
            {hero.headingLine1}
            <br />
            <span className="italic text-[#E8DFD3]">{hero.headingLine2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif italic text-xl sm:text-2xl text-[#A47C55] mt-5"
          >
            {hero.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-sans text-sm sm:text-base text-[#E8DFD3]/85 max-w-xl mt-4 leading-relaxed"
          >
            {hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button href={hero.primaryCta.href} variant="primary" size="lg">
              {hero.primaryCta.label}
            </Button>
            <Button
              href={hero.secondaryCta.href}
              variant="outline-light"
              size="lg"
            >
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#introduction"
        aria-label="Scroll to brand introduction"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="hidden sm:flex absolute bottom-8 right-10 z-10 flex-col items-center gap-2 text-[#E8DFD3]/70 hover:text-[#A47C55] transition-colors"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.24em] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <ArrowDown className="w-3.5 h-3.5" />
      </motion.a>
    </section>
  );
}
