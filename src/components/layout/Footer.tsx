"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { formatPhoneHref } from "@/lib/utils";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#211C19] text-[#F7F4EF] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-12">
        {/* Top editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block font-serif text-2xl sm:text-3xl tracking-[0.22em] text-white"
            >
              {SITE_CONFIG.wordmark}
            </Link>
            <p className="font-serif italic text-xl text-[#A47C55]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="font-sans text-sm text-[#E8DFD3]/70 max-w-xs leading-relaxed pt-2">
              Photography and cinematic videography studio based in Adama,
              Ethiopia.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#A47C55]">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-sans text-sm text-[#E8DFD3]/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#A47C55]">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="font-sans text-sm text-[#E8DFD3]/80 hover:text-white transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#A47C55]">
              Studio &amp; Contact
            </h3>
            <div className="font-sans text-sm text-[#E8DFD3]/80 space-y-1 leading-relaxed">
              {SITE_CONFIG.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div>
              <a
                href={formatPhoneHref(SITE_CONFIG.phone)}
                className="font-sans text-sm text-white hover:text-[#A47C55] transition-colors"
              >
                {SITE_CONFIG.phone}
              </a>
            </div>
            <div className="flex flex-wrap gap-5 pt-1">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs uppercase tracking-[0.16em] text-[#E8DFD3]/80 hover:text-[#A47C55] transition-colors"
              >
                Instagram
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs uppercase tracking-[0.16em] text-[#E8DFD3]/80 hover:text-[#A47C55] transition-colors"
              >
                Facebook
              </a>
              <a
                href={SITE_CONFIG.socials.threads}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs uppercase tracking-[0.16em] text-[#E8DFD3]/80 hover:text-[#A47C55] transition-colors"
              >
                Threads
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DFD3]/60 font-sans">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 uppercase tracking-[0.18em] text-[11px] text-[#E8DFD3]/80 hover:text-[#A47C55] transition-colors"
          >
            <span>Return to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
