"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Button } from "@/components/shared/Button";
import { formatPhoneHref, getWhatsAppUrl } from "@/lib/utils";

export function BookingCTA() {
  const { bookingCta } = SITE_CONFIG;
  const whatsappUrl = getWhatsAppUrl(
    SITE_CONFIG.phone,
    SITE_CONFIG.defaultWhatsAppMessage
  );

  return (
    <section className="bg-[#F7F4EF] py-24 sm:py-32">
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
            {bookingCta.heading}
          </h2>
          <p className="font-sans text-base text-[#77716B] max-w-xl mx-auto leading-relaxed">
            {bookingCta.description}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contact" variant="primary" size="lg">
              {bookingCta.primaryLabel}
            </Button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 border border-[#292929]/25 font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#211C19] hover:border-[#A47C55] hover:text-[#A47C55] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>
          </div>

          <div className="pt-4">
            <a
              href={formatPhoneHref(SITE_CONFIG.phone)}
              className="inline-flex items-center gap-2 font-sans text-sm text-[#77716B] hover:text-[#211C19] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#A47C55]" />
              <span>{SITE_CONFIG.phone}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
