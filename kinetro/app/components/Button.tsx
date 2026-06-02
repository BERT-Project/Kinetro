"use client";

import Link from "next/link";
import { motion } from "motion/react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-deep focus-visible:ring-offset-2 focus-visible:ring-offset-bone disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-sage text-cream shadow-soft hover:bg-sage-deep",
  secondary:
    "bg-cream text-ink ring-1 ring-ink/10 hover:ring-ink/20 hover:bg-white",
  ghost: "text-ink hover:text-sage-deep",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-[0.95rem]",
  lg: "px-7 py-3.5 text-base",
};

type ButtonProps = {
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  type,
  onClick,
  disabled,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <motion.span
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex"
      >
        <Link href={href} className={classes} aria-label={ariaLabel}>
          {children}
        </Link>
      </motion.span>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={classes}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
