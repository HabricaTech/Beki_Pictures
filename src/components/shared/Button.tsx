import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "dark" | "outline" | "outline-light" | "ghost";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  showArrow?: boolean;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[#A47C55] text-white border border-[#A47C55] hover:bg-[#8C6743] hover:border-[#8C6743]",
  dark:
    "bg-[#211C19] text-[#F7F4EF] border border-[#211C19] hover:bg-[#A47C55] hover:border-[#A47C55]",
  outline:
    "bg-transparent text-[#292929] border border-[#292929]/30 hover:border-[#A47C55] hover:text-[#A47C55]",
  "outline-light":
    "bg-transparent text-white border border-white/40 hover:border-[#A47C55] hover:bg-[#A47C55]/15",
  ghost:
    "bg-transparent text-[#292929] border border-transparent hover:text-[#A47C55] px-0",
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-5 py-2.5 text-[11px]",
  md: "px-7 py-3.5 text-xs",
  lg: "px-8 py-4 text-xs",
};

export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  external = false,
  showArrow = false,
  disabled = false,
  className,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2.5 font-sans font-medium uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A47C55] disabled:opacity-50 disabled:cursor-not-allowed",
    VARIANT_CLASSES[variant],
    variant !== "ghost" && SIZE_CLASSES[size],
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={cn("group", classes)}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} aria-label={ariaLabel} className={cn("group", classes)}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn("group", classes)}
    >
      {content}
    </button>
  );
}
