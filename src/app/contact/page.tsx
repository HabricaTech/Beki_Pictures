import type { Metadata } from "next";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { formatPhoneHref, getWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description:
    "Book a photography or videography session with Beki Pictures at German City Mall, 3rd Floor, Office No. 348, Adama, Ethiopia. Call +251 989 698 502 or message on WhatsApp.",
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
    initialService
      ? `Hello Beki Pictures, I would like to inquire about ${initialService}.`
      : SITE_CONFIG.defaultWhatsAppMessage
  );

  return (
    <>
      {/* Editorial Header */}
      <section className="bg-[#F7F4EF] pt-36 pb-16 sm:pt-44 sm:pb-20 border-b border-[#292929]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55] mb-5">
                CONTACT &amp; BOOKING
              </p>
              <h1 className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.05] text-[#211C19]">
                Let&apos;s capture your
                <br />
                <span className="italic text-[#A47C55]">next story.</span>
              </h1>
              <p className="font-sans text-base text-[#77716B] max-w-xl mt-6 leading-relaxed">
                Whether you are planning a studio portrait, graduation
                milestone, wedding celebration, or film project in Adama,
                getting in touch takes less than a minute.
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-[#292929]/12 lg:pl-8 space-y-3">
              <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A47C55]">
                FASTEST RESPONSE
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between bg-[#211C19] text-[#F7F4EF] px-5 py-4 hover:bg-[#A47C55] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 font-sans text-xs uppercase tracking-[0.18em]">
                  <MessageCircle className="w-4 h-4 text-[#A47C55] group-hover:text-white transition-colors" />
                  <span>Chat on WhatsApp</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <p className="font-sans text-xs text-[#77716B]">
                Or call directly:{" "}
                <a
                  href={formatPhoneHref(SITE_CONFIG.phone)}
                  className="text-[#211C19] hover:text-[#A47C55] transition-colors font-medium"
                >
                  {SITE_CONFIG.phone}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Booking & Studio Details Grid */}
      <section className="bg-[#F7F4EF] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column — Inquiry Form */}
            <div className="lg:col-span-7 bg-[#E8DFD3]/45 p-7 sm:p-12 border border-[#292929]/12">
              <div className="pb-6 mb-8 border-b border-[#292929]/10">
                <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A47C55] mb-2">
                  SESSION INQUIRY
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#211C19] font-light">
                  Tell us about your occasion
                </h2>
                <p className="font-sans text-sm text-[#77716B] mt-2">
                  Select your service, share your preferred date, and send
                  directly or continue on WhatsApp with your details prefilled.
                </p>
              </div>
              <ContactForm initialService={initialService} />
            </div>

            {/* Right Column — Studio Card & Direct Channels */}
            <aside className="lg:col-span-5 space-y-8">
              {/* Espresso Studio Card */}
              <div className="bg-[#211C19] text-[#F7F4EF] p-8 sm:p-10 space-y-7">
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A47C55] mb-2">
                    THE STUDIO
                  </p>
                  <h2 className="font-serif text-3xl font-light text-white">
                    {SITE_CONFIG.name}
                  </h2>
                  <p className="font-serif italic text-lg text-[#E8DFD3]/80 mt-1">
                    {SITE_CONFIG.tagline}
                  </p>
                </div>

                <div className="space-y-5 pt-4 border-t border-white/10">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-[#A47C55] mt-1 shrink-0" />
                    <div className="font-sans text-sm text-[#E8DFD3]/90 leading-relaxed">
                      {SITE_CONFIG.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <Phone className="w-4 h-4 text-[#A47C55] shrink-0" />
                    <a
                      href={formatPhoneHref(SITE_CONFIG.phone)}
                      className="font-sans text-sm text-white hover:text-[#A47C55] transition-colors"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#A47C55] text-white font-sans text-xs font-medium uppercase tracking-[0.18em] px-6 py-3.5 hover:bg-[#8C6743] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Studio</span>
                  </a>
                  <a
                    href={formatPhoneHref(SITE_CONFIG.phone)}
                    className="inline-flex items-center justify-center gap-2.5 border border-white/25 text-[#F7F4EF] font-sans text-xs font-medium uppercase tracking-[0.18em] px-6 py-3.5 hover:border-[#A47C55] hover:text-[#A47C55] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call {SITE_CONFIG.phone}</span>
                  </a>
                </div>
              </div>

              {/* Social Links Card */}
              <div className="border border-[#292929]/12 bg-white/50 p-7 space-y-4">
                <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A47C55]">
                  FOLLOW &amp; MESSAGE
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <a
                    href={SITE_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[#292929]/15 px-3.5 py-3 font-sans text-xs uppercase tracking-[0.14em] text-[#292929] hover:border-[#A47C55] hover:text-[#A47C55] transition-colors"
                  >
                    <span>IG</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={SITE_CONFIG.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[#292929]/15 px-3.5 py-3 font-sans text-xs uppercase tracking-[0.14em] text-[#292929] hover:border-[#A47C55] hover:text-[#A47C55] transition-colors"
                  >
                    <span>FB</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={SITE_CONFIG.socials.threads}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[#292929]/15 px-3.5 py-3 font-sans text-xs uppercase tracking-[0.14em] text-[#292929] hover:border-[#A47C55] hover:text-[#A47C55] transition-colors"
                  >
                    <span>TH</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="font-sans text-xs text-[#77716B]">
                  Instagram contact:{" "}
                  <span className="text-[#211C19] font-medium">
                    {SITE_CONFIG.instagramHandle}
                  </span>
                </p>
              </div>
            </aside>
          </div>

          {/* Google Maps Embed — German City Mall, Adama, Ethiopia */}
          <div className="mt-20 pt-16 border-t border-[#292929]/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#A47C55]">
                  FIND US IN ADAMA
                </p>
                <h2 className="font-serif text-3xl text-[#211C19] font-light mt-1">
                  German City Mall, 3rd Floor, Office No. 348
                </h2>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=German+City+Mall+Adama+Ethiopia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-[0.18em] text-[#211C19] border-b border-[#211C19]/40 pb-1 hover:text-[#A47C55] hover:border-[#A47C55] transition-colors self-start"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="relative w-full h-[380px] bg-[#E8DFD3] border border-[#292929]/12 overflow-hidden">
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
