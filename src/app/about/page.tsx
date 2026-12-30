import type { Metadata } from "next";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, APPROACH_PRINCIPLES } from "@/data/site";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Button } from "@/components/shared/Button";
import { BookingCTA } from "@/components/home/BookingCTA";
import { formatPhoneHref, getWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Beki Pictures, a photography and videography studio located at German City Mall in Adama, Ethiopia.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const whatsappUrl = getWhatsAppUrl(
    SITE_CONFIG.phone,
    SITE_CONFIG.defaultWhatsAppMessage
  );

  return (
    <>
      {/* Clean Side-by-Side About Hero */}
      <section className="bg-[#F7F4EF] pt-32 pb-16 sm:pt-36 sm:pb-24 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Owner Portrait */}
            <div className="lg:col-span-5">
              <ImageReveal
                src="/about/owner.jpg"
                alt="Beki Pictures studio owner"
                isPlaceholder={false}
                containerClassName="aspect-square max-w-md mx-auto lg:max-w-none"
                sizes="(max-width: 1024px) 100vw, 42vw"
                priority
              />
            </div>

            {/* Simple, Clear Story */}
            <div className="lg:col-span-7 space-y-6">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55]">
                ABOUT {SITE_CONFIG.wordmark}
              </p>
              <h1 className="font-serif font-light text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.08] text-[#211C19]">
                Behind every photograph{" "}
                <span className="italic text-[#A47C55]">
                  is a story worth telling.
                </span>
              </h1>
              <p className="font-serif italic text-xl text-[#77716B]">
                {SITE_CONFIG.tagline}
              </p>

              <div className="space-y-4 font-sans text-base text-[#292929]/85 leading-relaxed max-w-xl">
                <p>
                  Beki Pictures is a photography and videography studio based in
                  Adama, Ethiopia. We capture weddings, graduations, birthdays,
                  cultural events, and portraits with warmth and care.
                </p>
                <p>
                  Whether in our studio at German City Mall or on location, our
                  goal is simple: to create natural, timeless memories you will
                  love revisiting for years.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button href="/portfolio" variant="dark" showArrow>
                  EXPLORE OUR WORK
                </Button>
                <Button href="/contact" variant="outline">
                  BOOK A SESSION
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach — Clean 4-Column Row */}
      <section className="bg-[#E8DFD3]/40 py-20 sm:py-24 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-xl mb-12">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55] mb-3">
              OUR APPROACH
            </p>
            <h2 className="font-serif font-light text-3xl sm:text-4xl text-[#211C19] leading-[1.12]">
              Simple, thoughtful,{" "}
              <span className="italic text-[#A47C55]">and personal.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {APPROACH_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="border-t border-[#292929]/15 pt-5 space-y-2"
              >
                <span className="font-sans text-[11px] tracking-[0.2em] text-[#A47C55]">
                  {item.number}
                </span>
                <h3 className="font-serif text-2xl text-[#211C19] font-normal">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-[#77716B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit the Studio — Compact Espresso Card */}
      <section className="bg-[#F7F4EF] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="bg-[#211C19] text-[#F7F4EF] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#A47C55]">
                VISIT THE STUDIO
              </p>
              <h2 className="font-serif font-light text-3xl sm:text-4xl text-white">
                Located in the heart of Adama
              </h2>
              <div className="pt-2 space-y-3 font-sans text-sm text-[#E8DFD3]/85">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#A47C55] mt-0.5 shrink-0" />
                  <span>{SITE_CONFIG.locationFull}</span>
                </p>
                <a
                  href={formatPhoneHref(SITE_CONFIG.phone)}
                  className="inline-flex items-center gap-3 hover:text-[#A47C55] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#A47C55] shrink-0" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
                <p className="text-xs text-[#E8DFD3]/65 pt-1">
                  Instagram: {SITE_CONFIG.instagramHandle}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#A47C55] text-white font-sans text-xs font-medium uppercase tracking-[0.18em] px-6 py-4 hover:bg-[#8C6743] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <Button href="/contact" variant="outline-light" size="lg">
                Send an Inquiry
              </Button>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
