import type { Metadata } from "next";
import { SITE_CONFIG, APPROACH_PRINCIPLES } from "@/data/site";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Button } from "@/components/shared/Button";
import { BookingCTA } from "@/components/home/BookingCTA";
import { formatPhoneHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Beki Pictures, a photography and videography studio located at German City Mall in Adama, Ethiopia.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      {/* Editorial Hero */}
      <section className="bg-[#F7F4EF] pt-36 pb-20 sm:pt-44 sm:pb-28 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-4xl">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55] mb-5">
              ABOUT {SITE_CONFIG.wordmark}
            </p>
            <h1 className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] text-[#211C19]">
              Behind every photograph
              <br />
              <span className="italic text-[#A47C55]">
                is a story worth telling.
              </span>
            </h1>
            <p className="font-serif italic text-2xl text-[#77716B] mt-6">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <ImageReveal
                src="/placeholders/intro-studio.jpg"
                alt="Editorial layout placeholder — studio camera and lens preparation"
                isPlaceholder
                containerClassName="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
              />
            </div>
            <div className="lg:col-span-5 space-y-5 font-sans text-base text-[#292929]/85 leading-relaxed">
              <p>
                Beki Pictures is a professional photography and videography
                studio based in Adama, Ethiopia. We work with individuals,
                graduates, couples, and families to document life&apos;s most
                meaningful occasions with warmth, clarity, and artistic care.
              </p>
              <p>
                Whether inside our studio at German City Mall or on location at
                a celebration, our focus remains constant: to create timeless
                photographs and films that let you revisit not just how a
                moment looked, but how it felt.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Philosophy & Creative Approach */}
      <section className="bg-[#E8DFD3]/40 py-24 sm:py-32 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                label="BRAND PHILOSOPHY"
                title={
                  <>
                    Quietly observant.
                    <br />
                    <span className="italic text-[#A47C55]">
                      Intentionally composed.
                    </span>
                  </>
                }
              />
              <p className="font-sans text-sm text-[#77716B] leading-relaxed">
                Great photography balances technical precision with human
                connection. We guide our clients comfortably through every
                session while staying attentive to candid, unscripted moments.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-10">
              {APPROACH_PRINCIPLES.map((item) => (
                <div
                  key={item.number}
                  className="border-t border-[#292929]/15 pt-5"
                >
                  <span className="font-sans text-[11px] tracking-[0.2em] text-[#A47C55]">
                    {item.number}
                  </span>
                  <h2 className="font-serif text-2xl text-[#211C19] mt-2">
                    {item.title}
                  </h2>
                  <p className="font-sans text-sm text-[#77716B] mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Studio Details */}
      <section className="bg-[#F7F4EF] py-24 sm:py-32 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-8">
              <SectionHeading
                label="STUDIO CAPABILITIES"
                title={
                  <>
                    Photography, film,
                    <br />
                    <span className="italic text-[#A47C55]">
                      and archival craft.
                    </span>
                  </>
                }
              />

              <div className="space-y-4 font-sans text-sm sm:text-base text-[#292929]/85 leading-relaxed">
                <p>
                  Our studio brings together still photography, cinematic video
                  production, careful post-production color work, and
                  professional photo printing under one roof in Adama.
                </p>
                <div className="p-5 bg-[#E8DFD3]/50 border-l-2 border-[#A47C55] text-sm text-[#77716B]">
                  <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#211C19] mb-1.5">
                    Studio Story Placeholder
                  </p>
                  <p>
                    [Editable studio note: Add verified founder biography,
                    studio founding story, and team introduction here when ready
                    for publication.]
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#292929]/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#A47C55] mb-2">
                    Visit the Studio
                  </p>
                  <p className="font-sans text-sm text-[#292929] leading-relaxed">
                    {SITE_CONFIG.locationFull}
                  </p>
                </div>
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#A47C55] mb-2">
                    Direct Contact
                  </p>
                  <a
                    href={formatPhoneHref(SITE_CONFIG.phone)}
                    className="font-sans text-sm text-[#292929] hover:text-[#A47C55] transition-colors block"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                  <a
                    href={SITE_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs text-[#77716B] hover:text-[#A47C55] transition-colors mt-1 inline-block"
                  >
                    Instagram: {SITE_CONFIG.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <Button href="/contact" variant="dark" showArrow>
                  BOOK A STUDIO CONSULTATION
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal
                src="/placeholders/service-portrait.jpg"
                alt="Editorial layout placeholder — portrait lighting at Beki Pictures"
                isPlaceholder
                containerClassName="aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
