"use client";

import { motion } from "motion/react";

/**
 * Small decorative shapes echoing Headspace's playful card accents:
 * 4-point sparkles, soft diamonds, dots, and tonal corner bubbles.
 * All purely decorative (aria-hidden).
 */

export function Sparkle({
  className = "",
  color = "currentColor",
  spin = true,
}: {
  className?: string;
  color?: string;
  spin?: boolean;
}) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className={`pointer-events-none absolute ${className}`}
      aria-hidden="true"
      animate={spin ? { scale: [1, 1.18, 1], rotate: [0, 12, 0] } : undefined}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M12 0c.7 6.3 5 10.6 12 11.3C17 12 12.7 16.3 12 24c-.7-7.7-5-12-12-12.7C7 10.6 11.3 6.3 12 0Z"
        fill={color}
      />
    </motion.svg>
  );
}

export function Diamond({
  className = "",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`pointer-events-none absolute ${className}`}
      aria-hidden="true"
    >
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="3"
        transform="rotate(45 12 12)"
        fill={color}
      />
    </svg>
  );
}

export function Dot({
  className = "",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full ${className}`}
      style={{ backgroundColor: color }}
    />
  );
}

/**
 * Two tonal corner "bubbles" (same-hue circles) like the yellow Headspace card.
 * Uses white/black alpha so it adapts to any fill color.
 */
export function CornerBubbles() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-white/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 -left-8 h-28 w-28 rounded-full bg-black/[0.06]"
      />
    </>
  );
}
