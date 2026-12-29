"use client";

import { motion } from "framer-motion";
import { APPROACH_PRINCIPLES } from "@/data/site";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function WhyBekiPictures() {
  return (
    <section className="bg-[#F7F4EF] py-24 sm:py-32 border-b border-[#292929]/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              label="OUR APPROACH"
              title={
                <>
                  We don&apos;t just capture moments.
                  <br />
                  <span className="italic text-[#A47C55]">
                    We preserve how they felt.
                  </span>
                </>
              }
            />
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
            {APPROACH_PRINCIPLES.map((principle, idx) => (
              <motion.div
                key={principle.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border-t border-[#292929]/15 pt-6"
              >
                <span className="font-sans text-[11px] tracking-[0.22em] text-[#A47C55]">
                  {principle.number}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#211C19] font-normal mt-2">
                  {principle.title}
                </h3>
                <p className="font-sans text-sm text-[#77716B] mt-3 leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
