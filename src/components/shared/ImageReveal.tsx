"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  isPlaceholder?: boolean;
  placeholderLabel?: string;
  className?: string;
  containerClassName?: string;
}

export function ImageReveal({
  src,
  alt,
  fill = true,
  width,
  height,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  isPlaceholder = false,
  placeholderLabel = "Layout Preview",
  className,
  containerClassName,
}: ImageRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative overflow-hidden bg-[#E8DFD3]",
        containerClassName
      )}
    >
      {fill ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", className)}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width ?? 1200}
          height={height ?? 900}
          sizes={sizes}
          priority={priority}
          className={cn("w-full h-auto object-cover", className)}
        />
      )}
      {isPlaceholder && (
        <span className="pointer-events-none absolute bottom-3 left-3 z-10 bg-[#211C19]/75 px-2.5 py-1 text-[10px] font-sans uppercase tracking-[0.16em] text-[#F7F4EF]/85 backdrop-blur-[2px]">
          {placeholderLabel}
        </span>
      )}
    </motion.div>
  );
}
