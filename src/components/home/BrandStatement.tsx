"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";

export function BrandStatement() {
  const { brandStatement } = SITE_CONFIG;

  return (
    <section className="relative min-h-[60vh] sm:min-h-[70vh] flex items-center justify-center overflow-hidden bg-[#211C19] py-24">
      <Image
        src={brandStatement.image}
        alt={brandStatement.imageAlt}
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-[#211C19]/55" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.blockquote
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif font-light text-4xl sm:text-5xl lg:text-6xl text-[#F7F4EF] leading-[1.12]"
        >
          {brandStatement.line1}
          <br />
          <span className="italic text-[#E8DFD3]">{brandStatement.line2}</span>
        </motion.blockquote>
        <p className="mt-6 font-sans text-[11px] uppercase tracking-[0.26em] text-[#A47C55]">
          {SITE_CONFIG.wordmark} · {SITE_CONFIG.tagline}
        </p>
      </div>
    </section>
  );
}
