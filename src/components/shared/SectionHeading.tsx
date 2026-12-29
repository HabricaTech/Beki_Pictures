"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  label: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl",
        className
      )}
    >
      <p
        className={cn(
          "font-sans text-[11px] font-medium uppercase tracking-[0.24em] mb-4",
          isDark ? "text-[#A47C55]" : "text-[#A47C55]"
        )}
      >
        {label}
      </p>
      <h2
        className={cn(
          "font-serif font-light text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-[-0.01em]",
          isDark ? "text-[#F7F4EF]" : "text-[#211C19]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 font-sans text-base leading-relaxed",
            isDark ? "text-[#E8DFD3]/80" : "text-[#77716B]"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
