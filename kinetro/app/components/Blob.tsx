"use client";

import { motion } from "motion/react";

const PATHS: Record<string, string> = {
  a: "M44.8,-58.3C57.3,-49.2,66.2,-34.8,69.8,-19.2C73.4,-3.6,71.7,13.2,64.3,26.8C56.9,40.4,43.8,50.8,29.4,57.9C15,65,-0.8,68.8,-16.9,66.1C-33,63.4,-49.4,54.2,-59.4,40.5C-69.4,26.8,-73,8.6,-69.7,-7.6C-66.4,-23.8,-56.2,-38,-43.5,-47.3C-30.8,-56.6,-15.4,-61,0.9,-62.2C17.2,-63.4,34.4,-61.4,44.8,-58.3Z",
  b: "M39.5,-51.6C52.6,-43.1,65.5,-32.2,69.8,-18.5C74.1,-4.8,69.8,11.7,62,25.9C54.2,40.1,42.9,52,29.3,58.9C15.7,65.8,-0.2,67.7,-15.8,64.2C-31.4,60.7,-46.7,51.8,-56.9,38.7C-67.1,25.6,-72.2,8.3,-69.7,-7.6C-67.2,-23.5,-57.1,-38,-44.2,-46.6C-31.3,-55.2,-15.6,-57.9,-0.4,-57.4C14.9,-56.9,29.7,-53.2,39.5,-51.6Z",
  c: "M47.7,-61.1C61.2,-52.3,71.2,-37.3,74.4,-21.2C77.6,-5.1,74,12.1,66.1,26.7C58.2,41.3,46,53.3,31.6,60.6C17.2,67.9,0.6,70.5,-15.9,67.8C-32.4,65.1,-48.8,57.1,-59.6,44C-70.4,30.9,-75.6,12.7,-73.5,-4.4C-71.4,-21.5,-62,-37.5,-49,-46.8C-36,-56.1,-19.4,-58.7,-1.3,-57C16.8,-55.3,33.6,-49.3,47.7,-61.1Z",
};

type BlobProps = {
  variant?: keyof typeof PATHS;
  color?: string;
  className?: string;
  /** seconds for one idle float cycle */
  duration?: number;
};

/**
 * Soft organic background shape with a gentle idle drift. Decorative only.
 */
export default function Blob({
  variant = "a",
  color = "var(--color-sage-100)",
  className = "",
  duration = 14,
}: BlobProps) {
  return (
    <motion.svg
      viewBox="-80 -80 160 160"
      className={`pointer-events-none absolute -z-10 ${className}`}
      aria-hidden="true"
      animate={{
        y: [0, -14, 0],
        rotate: [0, 6, 0],
        scale: [1, 1.04, 1],
      }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    >
      <path d={PATHS[variant]} fill={color} />
    </motion.svg>
  );
}
