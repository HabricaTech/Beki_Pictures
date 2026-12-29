import type { Metadata } from "next";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Button } from "@/components/shared/Button";
import { BookingCTA } from "@/components/home/BookingCTA";
import { getWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore photography and videography services at Beki Pictures in Adama, Ethiopia: portraits, graduations, weddings, events, video production, and photo printing.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#F7F4EF] pt-36 pb-16 sm:pt-44 sm:pb-24 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55] mb-5">
            OUR SERVICES
          </p>
          <h1 className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] text-[#211C19] max-w-3xl">
            Every occasion.
            <br />
            <span className="italic text-[#A47C55]">
              Crafted with care.
            </span>
          </h1>
          <p className="font-sans text-base text-[#77716B] max-w-2xl mt-6 leading-relaxed">
            From intimate studio portraits to full-day wedding and event
            coverage, every session is tailored to the people and story in
            front of our lens. Contact us for custom availability and session
            planning.
          </p>
        </div>
      </section>

      {/* Six Service Categories */}
      <section className="bg-[#F7F4EF] divide-y divide-[#292929]/10">
        {SERVICES.map((service, index) => {
          const isReversed = index % 2 === 1;
          const whatsappHref = getWhatsAppUrl(
            SITE_CONFIG.phone,
            `Hello Beki Pictures, I would like to inquire about ${service.title}.`
          );

          return (
            <article
              key={service.id}
              id={service.slug}
              className="py-20 sm:py-28 scroll-mt-24"
            >
              <div className="mx-auto max-w-7xl px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  <div
                    className={
                      isReversed
                        ? "lg:col-span-6 lg:order-2"
                        : "lg:col-span-6"
                    }
                  >
                    <ImageReveal
                      src={service.image}
                      alt={service.imageAlt}
                      isPlaceholder={service.isPlaceholder}
                      containerClassName={
                        service.aspectRatio === "wide" ||
                        service.aspectRatio === "landscape"
                          ? "aspect-[16/11]"
                          : "aspect-[4/5]"
                      }
                      sizes="(max-width: 1024px) 100vw, 48vw"
                    />
                  </div>

                  <div
                    className={
                      isReversed
                        ? "lg:col-span-6 lg:order-1 space-y-6"
                        : "lg:col-span-6 space-y-6"
                    }
                  >
                    <span className="font-sans text-xs tracking-[0.22em] text-[#A47C55]">
                      {service.number}
                    </span>
                    <h2 className="font-serif font-light text-3xl sm:text-5xl text-[#211C19] leading-[1.1]">
                      {service.title}
                    </h2>
                    <p className="font-sans text-base text-[#292929]/85 leading-relaxed">
                      {service.longDescription}
                    </p>

                    <div className="pt-2">
                      <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#77716B] mb-3">
                        What We Offer
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-6 border-t border-[#292929]/12 pt-4">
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

                    <div className="pt-4 flex flex-wrap items-center gap-4">
                      <Button
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        variant="dark"
                        showArrow
                      >
                        Inquire &amp; Book
                      </Button>
                      <Button
                        href={whatsappHref}
                        external
                        variant="outline"
                      >
                        Ask via WhatsApp
                      </Button>
                      <Button href="/portfolio" variant="ghost" showArrow>
                        View Portfolio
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
