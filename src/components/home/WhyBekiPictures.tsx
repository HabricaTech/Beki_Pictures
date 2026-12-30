"use client";

import { motion } from "framer-motion";
import { APPROACH_PRINCIPLES } from "@/data/site";

export function WhyBekiPictures() {
  return (
    <section className="bg-[#F7F4EF] py-20 sm:py-24 border-b border-[#292929]/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Single Top Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55] mb-3">
            OUR APPROACH
          </p>
          <h2 className="font-serif font-light text-3xl sm:text-4xl lg:text-5xl text-[#211C19] leading-[1.1]">
            We preserve how moments{" "}
            <span className="italic text-[#A47C55]">felt.</span>
          </h2>
        </motion.div>

        {/* Four Principles in One Unified Horizontal Box */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white/70 border border-[#292929]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#292929]/12"
        >
          {APPROACH_PRINCIPLES.map((principle) => (
            <div key={principle.number} className="p-7 sm:p-8 text-center">
              <span className="font-sans text-[11px] font-medium tracking-[0.22em] text-[#A47C55]">
                {principle.number}
              </span>
              <h3 className="font-serif text-2xl text-[#211C19] font-normal mt-2">
                {principle.title}
              </h3>
              <p className="font-sans text-sm text-[#77716B] mt-2 leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
