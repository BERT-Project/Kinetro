"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { motion } from "motion/react";
import {
  prepareWithSegments,
  layoutWithLines,
  measureLineStats,
  type PreparedTextWithSegments,
} from "@chenglou/pretext";

/**
 * Showpiece hero headline powered by @chenglou/pretext.
 *
 * Pretext measures the text against the SAME font the browser will render
 * (read live from getComputedStyle, so it always stays in sync with the CSS),
 * computes balanced line breaks without ever touching the DOM / triggering
 * reflow, and we reveal those exact lines one-by-one.
 *
 * Graceful degradation: on the server, with reduced motion, or on runtimes
 * lacking Intl.Segmenter / Canvas 2D, it renders as a plain heading with the
 * full text — always correct and accessible.
 */
export default function PretextHeadline({
  text,
  className = "",
  style,
}: {
  text: string;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const preparedRef = useRef<{
    prepared: PreparedTextWithSegments;
    font: string;
  } | null>(null);

  const [lines, setLines] = useState<string[] | null>(null);
  const [animating, setAnimating] = useState(false);

  // Decide synchronously (before paint) whether we'll animate, so we can hide
  // the plain text and avoid a flash before the measured lines appear.
  useLayoutEffect(() => {
    const supported =
      typeof window !== "undefined" &&
      typeof Intl !== "undefined" &&
      typeof Intl.Segmenter === "function" &&
      !!document.createElement("canvas").getContext;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // Intentional pre-paint setState: deciding to animate before the browser
    // paints lets us hide the plain text and avoid a flash before the measured
    // lines appear. This runs once and cannot cascade.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (supported && !reduced) setAnimating(true);
  }, []);

  useEffect(() => {
    if (!animating) return;
    const el = ref.current;
    if (!el) return;

    let cancelled = false;
    // Failsafe: if measurement stalls, reveal the plain heading anyway.
    const failsafe = window.setTimeout(() => {
      if (!cancelled) setAnimating(false);
    }, 1500);

    const measure = () => {
      if (!el || cancelled) return;
      const cs = getComputedStyle(el);
      // Canvas-style font shorthand. Must match the rendered CSS exactly.
      const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const letterSpacing =
        cs.letterSpacing && cs.letterSpacing !== "normal"
          ? parseFloat(cs.letterSpacing) || 0
          : 0;
      const fontSize = parseFloat(cs.fontSize) || 48;
      const lineHeight =
        cs.lineHeight && cs.lineHeight !== "normal"
          ? parseFloat(cs.lineHeight) || fontSize * 1.1
          : fontSize * 1.1;
      const fullWidth = el.clientWidth;
      if (!fullWidth) return;

      // Re-run the expensive prepare() pass only when the text/font changes.
      if (!preparedRef.current || preparedRef.current.font !== font) {
        preparedRef.current = {
          prepared: prepareWithSegments(text, font, { letterSpacing }),
          font,
        };
      }
      const prepared = preparedRef.current.prepared;

      // Balance: shrink the width to the smallest value that keeps the same
      // number of lines, so wrapping looks even instead of ragged.
      const target = measureLineStats(prepared, fullWidth).lineCount;
      let width = fullWidth;
      if (target >= 2) {
        let lo = fullWidth * 0.55;
        let hi = fullWidth;
        for (let i = 0; i < 14; i++) {
          const mid = (lo + hi) / 2;
          if (measureLineStats(prepared, mid).lineCount <= target) hi = mid;
          else lo = mid;
        }
        width = hi;
      }

      const result = layoutWithLines(prepared, width, lineHeight);
      const next = result.lines.map((l) => l.text);
      if (!cancelled && next.length) setLines(next);
    };

    // Wait for the webfont so canvas measures the right glyph metrics.
    const fontsReady = (document as Document & { fonts?: FontFaceSet }).fonts
      ?.ready;
    if (fontsReady) fontsReady.then(measure);
    else measure();

    const ro = new ResizeObserver(() => measure());
    ro.observe(el);

    return () => {
      cancelled = true;
      window.clearTimeout(failsafe);
      ro.disconnect();
    };
  }, [animating, text]);

  // Plain heading: SSR, reduced motion, unsupported, or pre-measurement.
  if (!animating || lines === null) {
    return (
      <h1
        ref={ref}
        className={className}
        style={{ ...style, opacity: animating ? 0 : undefined }}
      >
        {text}
      </h1>
    );
  }

  // Animated heading: reveal each measured line with a rising mask.
  return (
    <h1 ref={ref} className={className} style={style} aria-label={text}>
      {lines.map((line, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
        >
          <motion.span
            className="block"
            initial={{ y: "115%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.7,
              delay: 0.05 + i * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
