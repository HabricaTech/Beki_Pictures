"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-end pb-16 sm:pb-24 pt-32 overflow-hidden bg-[#211C19]">
      {/* Full-bleed Homepage Hero Image */}
      <motion.div
        initial={{ scale: 1.04, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/hero/home-hero.jpg"
          alt="Beki Pictures — warm sunset, blossoms, and printed photographs"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211C19]/50 via-transparent to-transparent" />
      </motion.div>

      {/* Minimal Editorial Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 lg:px-10">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#E8DFD3]/90 mb-4"
          >
            BEKI PICTURES · ADAMA
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.75rem] leading-[1.03] text-white tracking-[-0.01em]"
          >
            Every moment.
            <br />
            <span className="italic text-[#E8DFD3]">
              Beautifully remembered.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="font-serif italic text-xl sm:text-2xl text-[#E8DFD3]/90 mt-4"
          >
            See. Admire. Remember.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44 }}
            className="mt-8"
          >
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-3 bg-[#A47C55] text-white px-8 py-4 font-sans text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#8C6743] transition-colors duration-300"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#services"
        aria-label="Scroll to services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="hidden sm:flex absolute bottom-8 right-10 z-10 flex-col items-center gap-2 text-[#E8DFD3]/75 hover:text-[#A47C55] transition-colors"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.24em] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <ArrowDown className="w-3.5 h-3.5" />
      </motion.a>
    </section>
  );
}
