import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Button } from "@/components/shared/Button";
import { BookingCTA } from "@/components/home/BookingCTA";
import { getWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore photography and videography services at Beki Pictures in Adama, Ethiopia: birthdays, graduations, weddings, events, cultural photography, and photo printing.",
  alternates: { canonical: "/services" },
};

const SERVICE_GALLERY_HREFS: Record<string, string> = {
  "birthday-photography": "/portfolio/birthdays",
  "graduation-photography": "/portfolio/graduations",
  "wedding-engagement": "/portfolio/weddings",
  "events-celebrations": "/portfolio/events",
  "cultural-photography": "/portfolio/cultural",
  "photo-editing-printing": "/portfolio",
};

export default function ServicesPage() {
  return (
    <>
      {/* Clean, Compact Header */}
      <section className="bg-[#F7F4EF] pt-28 pb-10 sm:pt-32 sm:pb-12 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55] mb-3">
            OUR SERVICES
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-serif font-light text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] text-[#211C19]">
                What We <span className="italic text-[#A47C55]">Offer.</span>
              </h1>
              <p className="font-sans text-sm sm:text-base text-[#77716B] max-w-xl mt-3 leading-relaxed">
                Simple, thoughtful photography and editing tailored to your
                occasion in Adama, Ethiopia.
              </p>
            </div>

            {/* Quick Service Jump Links */}
            <nav
              aria-label="Jump to service"
              className="flex flex-wrap gap-2"
            >
              {SERVICES.map((service) => (
                <Link
                  key={service.id}
                  href={`#${service.slug}`}
                  className="px-3.5 py-2 border border-[#292929]/15 bg-white/70 font-sans text-[11px] uppercase tracking-[0.14em] text-[#292929] hover:border-[#A47C55] hover:text-[#A47C55] transition-colors"
                >
                  {service.shortTitle.replace(" Photography", "")}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* Organized Alternating Service List */}
      <section className="bg-[#F7F4EF] divide-y divide-[#292929]/10">
        {SERVICES.map((service, index) => {
          const isReversed = index % 2 === 1;
          const whatsappHref = getWhatsAppUrl(
            SITE_CONFIG.phone,
            `Hello Beki Pictures, I would like to inquire about ${service.title}.`
          );
          const galleryHref =
            SERVICE_GALLERY_HREFS[service.id] ?? "/portfolio";

          return (
            <article
              key={service.id}
              id={service.slug}
              className="py-16 sm:py-20 scroll-mt-24"
            >
              <div className="mx-auto max-w-7xl px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <div
                    className={
                      isReversed
                        ? "lg:col-span-5 lg:order-2"
                        : "lg:col-span-5"
                    }
                  >
                    <ImageReveal
                      src={service.image}
                      alt={service.imageAlt}
                      isPlaceholder={service.isPlaceholder}
                      containerClassName="aspect-[4/5] max-w-md mx-auto lg:max-w-none"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                  </div>

                  <div
                    className={
                      isReversed
                        ? "lg:col-span-7 lg:order-1 space-y-5"
                        : "lg:col-span-7 space-y-5"
                    }
                  >
                    <span className="font-sans text-xs tracking-[0.22em] text-[#A47C55]">
                      {service.number}
                    </span>
                    <h2 className="font-serif font-light text-3xl sm:text-4xl lg:text-5xl text-[#211C19] leading-[1.08]">
                      {service.title}
                    </h2>
                    <p className="font-sans text-base text-[#292929]/85 leading-relaxed max-w-xl">
                      {service.longDescription}
                    </p>

                    <div className="pt-2">
                      <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B] mb-3">
                        Included Options
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 border-t border-[#292929]/12 pt-4 max-w-xl">
                        {service.examples.map((example) => (
                          <li
                            key={example}
                            className="font-sans text-sm text-[#292929] flex items-center gap-2.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A47C55] shrink-0" />
                            <span>{example}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 flex flex-wrap items-center gap-3">
                      <Button
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        variant="dark"
                        showArrow
                      >
                        Book Now
                      </Button>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#292929]/25 font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#211C19] hover:border-[#A47C55] hover:text-[#A47C55] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                      <Button href={galleryHref} variant="ghost" showArrow>
                        See Gallery
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <BookingCTA />
    </>
  );
}
