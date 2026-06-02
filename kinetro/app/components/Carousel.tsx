"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

type Testimonial = { quote: string; name: string; role: string };

export default function Carousel({ items }: { items: Testimonial[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
  });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    // setSelected is driven only by Embla's events (an external system),
    // never synchronously in the effect body.
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {items.map((t, i) => (
            <div
              key={i}
              className="min-w-0 flex-[0_0_88%] px-3 sm:flex-[0_0_60%] lg:flex-[0_0_46%]"
            >
              <figure className="flex h-full flex-col rounded-3xl bg-cream p-8 shadow-card ring-1 ring-ink/5">
                <div className="text-3xl text-sand" aria-hidden="true">
                  &ldquo;
                </div>
                <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-ink">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6">
                  <div className="font-semibold text-ink">{t.name}</div>
                  <div className="text-sm text-ink-soft">{t.role}</div>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-2.5">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi?.scrollTo(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              selected === i ? "w-7 bg-sage" : "w-2.5 bg-ink/15 hover:bg-ink/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
