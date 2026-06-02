"use client";

import { motion } from "motion/react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** stagger delay in seconds */
  delay?: number;
  /** travel distance in px */
  y?: number;
  as?: "div" | "li" | "span";
};

/**
 * Generic scroll-into-view fade + rise. Honors reduced motion via MotionConfig
 * (set in SmoothScroll), which neutralizes the transform/opacity animation.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 24,
  as = "div",
}: RevealProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
