"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageReveal } from "@/components/shared/ImageReveal";

export function Introduction() {
  const { introduction } = SITE_CONFIG;

  return (
    <section
      id="introduction"
      className="bg-[#F7F4EF] py-24 sm:py-32 border-b border-[#292929]/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column — Editorial Copy + Secondary Photograph */}
          <div className="lg:col-span-5 space-y-10">
            <SectionHeading
              label={introduction.label}
              title={
                <>
                  {introduction.headingLine1}
                  <br />
                  <span className="italic text-[#A47C55]">
                    {introduction.headingLine2}
                  </span>
                </>
              }
            />

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-4 font-sans text-base text-[#292929]/85 leading-relaxed"
            >
              {introduction.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </motion.div>

            <div className="pt-2 border-t border-[#292929]/12 space-y-6">
              <p className="font-serif italic text-xl text-[#77716B] leading-relaxed">
                &ldquo;{introduction.statement}&rdquo;
              </p>
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#211C19] hover:text-[#A47C55] transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="hidden lg:block pt-4 w-3/4">
              <ImageReveal
                src={introduction.secondaryImage}
                alt={introduction.secondaryImageAlt}
                isPlaceholder={introduction.isPlaceholder}
                containerClassName="aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 30vw"
              />
            </div>
          </div>

          {/* Right Column — Large Editorial Photograph */}
          <div className="lg:col-span-7 lg:pt-8">
            <ImageReveal
              src={introduction.primaryImage}
              alt={introduction.primaryImageAlt}
              isPlaceholder={introduction.isPlaceholder}
              containerClassName="aspect-[4/5] sm:aspect-[5/6]"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
