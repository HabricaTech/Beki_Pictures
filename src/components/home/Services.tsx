"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/shared/SectionHeading";

const SERVICE_DETAIL_HREFS: Record<string, string> = {
  "birthday-photography": "/portfolio/birthdays",
  "graduation-photography": "/portfolio/graduations",
  "wedding-engagement": "/portfolio/weddings",
  "events-celebrations": "/portfolio/events",
  "cultural-photography": "/portfolio/cultural",
  "photo-editing-printing": "/services#photo-editing-printing",
};

export function Services() {
  return (
    <section
      id="services"
      className="bg-[#E8DFD3]/45 py-20 sm:py-28 border-b border-[#292929]/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <SectionHeading
            label="WHAT WE DO"
            title={
              <>
                Every occasion. Every emotion.{" "}
                <span className="italic text-[#A47C55]">Every story.</span>
              </>
            }
          />
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#211C19] border-b border-[#211C19]/40 pb-1.5 hover:text-[#A47C55] hover:border-[#A47C55] transition-colors self-start md:self-end shrink-0"
          >
            <span>Explore All Services</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Organized 3x2 Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {SERVICES.map((service, index) => {
            const detailHref =
              SERVICE_DETAIL_HREFS[service.id] ?? `/services#${service.slug}`;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col"
              >
                <Link
                  href={detailHref}
                  className="relative block w-full aspect-[4/5] overflow-hidden bg-[#E8DFD3]"
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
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

                <div className="pt-5 flex flex-col flex-1">
                  <h3 className="font-serif text-2xl text-[#211C19] font-normal group-hover:text-[#A47C55] transition-colors">
                    <Link href={detailHref}>
                      {service.title}
                    </Link>
                  </h3>
                  <p className="font-sans text-sm text-[#77716B] mt-2 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="pt-3 border-t border-[#292929]/10 flex items-center justify-between gap-3">
                      <span className="font-sans text-[11px] text-[#77716B] truncate">
                        {service.examples.slice(0, 2).join(" · ")}
                      </span>
                      <Link
                        href={detailHref}
                        className="inline-flex items-center gap-1 font-sans text-[11px] uppercase tracking-[0.18em] text-[#211C19] group-hover:text-[#A47C55] transition-colors shrink-0"
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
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
