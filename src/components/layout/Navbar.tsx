"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { cn, getWhatsAppUrl } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";
  const useLightText = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const whatsappHref = getWhatsAppUrl(
    SITE_CONFIG.phone,
    SITE_CONFIG.defaultWhatsAppMessage
  );

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled || !isHome
            ? "bg-[#F7F4EF]/95 backdrop-blur-md border-b border-[#292929]/10 py-4"
            : "bg-gradient-to-b from-[#211C19]/50 to-transparent py-6"
        )}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between">
          {/* Temporary Typographic Wordmark */}
          <Link
            href="/"
            className={cn(
              "font-serif text-xl sm:text-2xl tracking-[0.22em] font-normal transition-colors duration-300",
              useLightText ? "text-white" : "text-[#211C19]"
            )}
          >
            {SITE_CONFIG.wordmark}
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {SITE_CONFIG.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative font-sans text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 py-1",
                    useLightText
                      ? isActive
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                      : isActive
                        ? "text-[#A47C55]"
                        : "text-[#292929]/80 hover:text-[#A47C55]"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className={cn(
                        "absolute left-0 right-0 -bottom-0.5 h-px",
                        useLightText ? "bg-white" : "bg-[#A47C55]"
                      )}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary Action */}
          <div className="hidden lg:flex items-center gap-5">
            <Link
              href="/contact"
              className={cn(
                "font-sans text-[11px] font-medium uppercase tracking-[0.18em] px-5 py-2.5 border transition-colors duration-300",
                useLightText
                  ? "border-white/50 text-white hover:bg-[#A47C55] hover:border-[#A47C55]"
                  : "border-[#211C19] bg-[#211C19] text-[#F7F4EF] hover:bg-[#A47C55] hover:border-[#A47C55]"
              )}
            >
              BOOK A SESSION
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className={cn(
              "lg:hidden p-2 -mr-2 transition-colors",
              useLightText ? "text-white" : "text-[#211C19]"
            )}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#211C19] text-[#F7F4EF] flex flex-col justify-between px-6 pt-28 pb-10 lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {SITE_CONFIG.navigation.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block font-serif text-4xl tracking-wide transition-colors",
                        isActive ? "text-[#A47C55] italic" : "text-[#F7F4EF]"
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-10 pt-8 border-t border-white/15 space-y-5">
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center bg-[#A47C55] text-white font-sans text-xs uppercase tracking-[0.18em] px-6 py-3.5"
                >
                  BOOK A SESSION
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-white/30 text-[#F7F4EF] font-sans text-xs uppercase tracking-[0.18em] px-6 py-3.5"
                >
                  WHATSAPP STUDIO
                </a>
              </div>
              <div className="text-xs text-[#E8DFD3]/70 space-y-1 font-sans">
                <p>{SITE_CONFIG.locationFull}</p>
                <p>{SITE_CONFIG.phone}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
