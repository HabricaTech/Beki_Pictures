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
    <section className="bg-[#F7F4EF] py-24 sm:py-32 border-t border-[#292929]/10">
      <div className="mx-auto max-w-4xl px-6 lg:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55]">
            RESERVE YOUR DATE
          </p>
          <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-6xl text-[#211C19] leading-[1.08]">
            {heading ?? bookingCta.heading}
          </h2>
          <p className="font-sans text-base text-[#77716B] max-w-xl mx-auto leading-relaxed">
            {description ?? bookingCta.description}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href={contactHref} variant="dark" size="lg">
              {bookingCta.primaryLabel}
            </Button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#A47C55] text-white font-sans text-xs font-medium uppercase tracking-[0.18em] hover:bg-[#8C6743] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-xs text-[#77716B] font-sans">
            <a
              href={formatPhoneHref(SITE_CONFIG.phone)}
              className="inline-flex items-center gap-2 hover:text-[#211C19] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#A47C55]" />
              <span>{SITE_CONFIG.phone}</span>
            </a>
            <span className="hidden sm:inline text-[#292929]/20">|</span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#A47C55]" />
              <span>German City Mall, 3rd Floor, Office 348, Adama</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
