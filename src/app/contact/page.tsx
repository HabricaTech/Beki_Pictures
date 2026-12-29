import type { Metadata } from "next";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { formatPhoneHref, getWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Beki Pictures at German City Mall, 3rd Floor, Office No. 348, Adama, Ethiopia. Call +251 989 698 502 or book via WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const initialService = params?.service ?? "";

  const whatsappUrl = getWhatsAppUrl(
    SITE_CONFIG.phone,
    SITE_CONFIG.defaultWhatsAppMessage
  );

  return (
    <>
      <section className="bg-[#F7F4EF] pt-36 pb-16 sm:pt-44 sm:pb-24 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55] mb-5">
            CONTACT &amp; BOOKING
          </p>
          <h1 className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] text-[#211C19] max-w-3xl">
            Let&apos;s capture your
            <br />
            <span className="italic text-[#A47C55]">next story.</span>
          </h1>
          <p className="font-sans text-base text-[#77716B] max-w-2xl mt-6 leading-relaxed">
            Reach out to reserve a portrait session, graduation shoot, wedding
            coverage, or video production in Adama, Ethiopia.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F4EF] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            {/* Left Column — Studio Details & Quick Actions */}
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-6">
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#A47C55] mb-2">
                    Studio Location
                  </p>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#A47C55] mt-1 shrink-0" />
                    <div className="font-sans text-sm text-[#292929] leading-relaxed">
                      <p className="font-medium">{SITE_CONFIG.name}</p>
                      {SITE_CONFIG.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#A47C55] mb-2">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={formatPhoneHref(SITE_CONFIG.phone)}
                    className="inline-flex items-center gap-3 font-sans text-base text-[#211C19] hover:text-[#A47C55] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#A47C55]" />
                    <span>{SITE_CONFIG.phone}</span>
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#A47C55] text-white font-sans text-xs font-medium uppercase tracking-[0.18em] px-6 py-4 hover:bg-[#8C6743] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Book on WhatsApp</span>
                  </a>
                  <a
                    href={formatPhoneHref(SITE_CONFIG.phone)}
                    className="inline-flex items-center justify-center gap-2.5 border border-[#292929]/25 text-[#211C19] font-sans text-xs font-medium uppercase tracking-[0.18em] px-6 py-4 hover:border-[#A47C55] hover:text-[#A47C55] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Studio Directly</span>
                  </a>
                </div>
              </div>

              <div className="pt-8 border-t border-[#292929]/12 space-y-3">
                <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#A47C55]">
                  Social Channels
                </p>
                <div className="flex flex-wrap gap-6">
                  <a
                    href={SITE_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs uppercase tracking-[0.16em] text-[#292929] hover:text-[#A47C55] transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href={SITE_CONFIG.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs uppercase tracking-[0.16em] text-[#292929] hover:text-[#A47C55] transition-colors"
                  >
                    Facebook
                  </a>
                  <a
                    href={SITE_CONFIG.socials.threads}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs uppercase tracking-[0.16em] text-[#292929] hover:text-[#A47C55] transition-colors"
                  >
                    Threads
                  </a>
                </div>
                <p className="font-sans text-xs text-[#77716B] pt-1">
                  Instagram contact: {SITE_CONFIG.instagramHandle}
                </p>
              </div>
            </div>

            {/* Right Column — Inquiry Form */}
            <div className="lg:col-span-7 bg-[#E8DFD3]/45 p-8 sm:p-12 border border-[#292929]/10">
              <h2 className="font-serif text-3xl text-[#211C19] font-light mb-2">
                Send a Session Inquiry
              </h2>
              <p className="font-sans text-sm text-[#77716B] mb-8">
                Share the details of your upcoming session or event and we will
                get back to you.
              </p>
              <ContactForm initialService={initialService} />
            </div>
          </div>

          {/* Google Maps Embed — German City Mall, Adama, Ethiopia */}
          <div className="mt-20 pt-16 border-t border-[#292929]/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#A47C55]">
                  STUDIO MAP
                </p>
                <h2 className="font-serif text-3xl text-[#211C19] font-light mt-1">
                  German City Mall, Adama
                </h2>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=German+City+Mall+Adama+Ethiopia"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs uppercase tracking-[0.18em] text-[#211C19] border-b border-[#211C19]/40 pb-1 hover:text-[#A47C55] hover:border-[#A47C55] transition-colors self-start"
              >
                Open in Google Maps
              </a>
            </div>
            <div className="relative w-full h-[380px] bg-[#E8DFD3] border border-[#292929]/10 overflow-hidden">
              <iframe
                title="Beki Pictures Studio — German City Mall, Adama, Ethiopia"
                src="https://maps.google.com/maps?q=German%20City%20Mall%20Adama%20Ethiopia&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
