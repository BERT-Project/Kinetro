"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import CountUp from "react-countup";

export default function Stat({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  label,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl font-bold tracking-tight text-sage-deep sm:text-5xl">
        {inView ? (
          <CountUp
            end={value}
            duration={1.8}
            decimals={decimals}
            prefix={prefix}
            suffix={suffix}
          />
        ) : (
          <span>
            {prefix}0{suffix}
          </span>
        )}
      </div>
      <div className="mt-2 text-sm font-medium text-ink-soft">{label}</div>
    </div>
  );
}
