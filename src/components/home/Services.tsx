"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section className="bg-[#E8DFD3]/45 py-24 sm:py-32 border-b border-[#292929]/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <SectionHeading
            label="WHAT WE DO"
            title={
              <>
                Every occasion.
                <br />
                Every emotion.
                <br />
                <span className="italic text-[#A47C55]">Every story.</span>
              </>
            }
          />
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#211C19] border-b border-[#211C19]/40 pb-1.5 hover:text-[#A47C55] hover:border-[#A47C55] transition-colors self-start md:self-end"
          >
            <span>Explore All Services</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Editorial Asymmetric Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14">
          {SERVICES.map((service, index) => {
            // Varied editorial column spans so the 6 services feel curated, not generic cards
            const spanClass =
              index === 0
                ? "md:col-span-7"
                : index === 1
                  ? "md:col-span-5 md:mt-12"
                  : index === 2
                    ? "md:col-span-5"
                    : index === 3
                      ? "md:col-span-7 md:mt-8"
                      : index === 4
                        ? "md:col-span-7"
                        : "md:col-span-5 md:mt-10";

            const aspectClass =
              index === 0 || index === 3 || index === 4
                ? "aspect-[16/10]"
                : "aspect-[4/5]";

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.65,
                  delay: (index % 2) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn("group flex flex-col", spanClass)}
              >
                <Link
                  href={`/services#${service.slug}`}
                  className={cn(
                    "relative block w-full overflow-hidden bg-[#E8DFD3]",
                    aspectClass
                  )}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-[#211C19]/0 group-hover:bg-[#211C19]/20 transition-colors duration-500" />
                  <span className="absolute top-4 left-4 bg-[#F7F4EF]/90 px-2.5 py-1 font-sans text-[11px] tracking-[0.2em] text-[#211C19]">
                    {service.number}
                  </span>
                  {service.isPlaceholder && (
                    <span className="pointer-events-none absolute bottom-3 left-3 bg-[#211C19]/75 px-2.5 py-1 text-[10px] font-sans uppercase tracking-[0.16em] text-[#F7F4EF]">
                      Layout Preview
                    </span>
                  )}
                </Link>

                <div className="pt-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#211C19] font-normal group-hover:text-[#A47C55] transition-colors">
                      <Link href={`/services#${service.slug}`}>
                        {service.title}
                      </Link>
                    </h3>
                    <p className="font-sans text-sm text-[#77716B] mt-2 leading-relaxed max-w-xl">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#292929]/10 flex items-center justify-between">
                    <span className="font-sans text-[11px] text-[#77716B]">
                      {service.examples.slice(0, 3).join(" · ")}
                    </span>
                    <Link
                      href={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#211C19] group-hover:text-[#A47C55] transition-colors shrink-0 ml-4"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
