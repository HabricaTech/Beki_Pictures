"use client";

import { motion } from "framer-motion";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Button } from "@/components/shared/Button";
import { formatPhoneHref, getWhatsAppUrl } from "@/lib/utils";

interface BookingCTAProps {
  heading?: string;
  description?: string;
  serviceName?: string;
  whatsappMessage?: string;
}

export function BookingCTA({
  heading,
  description,
  serviceName,
  whatsappMessage,
}: BookingCTAProps) {
  const { bookingCta } = SITE_CONFIG;
  const whatsappUrl = getWhatsAppUrl(
    SITE_CONFIG.phone,
    whatsappMessage ?? SITE_CONFIG.defaultWhatsAppMessage
  );
  const contactHref = serviceName
    ? `/contact?service=${encodeURIComponent(serviceName)}`
    : "/contact";

  return (
    <section className="bg-[#F7F4EF] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#E8DFD3] text-[#211C19] border border-[#292929]/10 px-8 py-14 sm:px-14 sm:py-16 lg:px-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-4">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55]">
                RESERVE YOUR DATE
              </p>
              <h2 className="font-serif font-light text-3xl sm:text-4xl lg:text-5xl text-[#211C19] leading-[1.08]">
                {heading ?? bookingCta.heading}
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#77716B] max-w-lg leading-relaxed">
                {description ?? bookingCta.description}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#292929]/80 font-sans">
                <a
                  href={formatPhoneHref(SITE_CONFIG.phone)}
                  className="inline-flex items-center gap-2 hover:text-[#A47C55] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#A47C55]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#A47C55]" />
                  <span>German City Mall, Adama</span>
                </span>
              </div>
            </div>

            {/* Right Actions */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <Button
                href={contactHref}
                variant="primary"
                size="lg"
                className="w-full"
              >
                {bookingCta.primaryLabel}
              </Button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full px-7 py-4 bg-[#F7F4EF] border border-[#292929]/20 text-[#211C19] font-sans text-xs font-medium uppercase tracking-[0.18em] hover:border-[#A47C55] hover:text-[#A47C55] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#A47C55]" />
                <span>Book on WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
