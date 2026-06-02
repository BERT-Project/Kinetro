"use client";

import { useEffect, useRef } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import { MotionConfig, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Root wrapper providing:
 *  - Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
 *  - MotionConfig that honours the user's prefers-reduced-motion setting.
 *
 * When the user prefers reduced motion we skip Lenis entirely and fall back to
 * native scrolling — calmer and safer for the (older) target demographic.
 */
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<LenisRef>(null);
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);

    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const lenis = lenisRef.current?.lenis;
    lenis?.on("scroll", ScrollTrigger.update);

    return () => {
      gsap.ticker.remove(update);
      lenis?.off("scroll", ScrollTrigger.update);
    };
  }, [reduced]);

  return (
    <MotionConfig reducedMotion="user">
      {reduced ? (
        children
      ) : (
        <ReactLenis
          root
          ref={lenisRef}
          options={{ autoRaf: false, lerp: 0.1, smoothWheel: true }}
        >
          {children}
        </ReactLenis>
      )}
    </MotionConfig>
  );
}
