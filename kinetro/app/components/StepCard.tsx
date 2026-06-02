import Reveal from "./Reveal";
import { Sparkle } from "./Accents";
import { CARD, type CardColor } from "./palette";

export default function StepCard({
  step,
  title,
  children,
  color = "sage",
  delay = 0,
}: {
  step: number;
  title: string;
  children: React.ReactNode;
  color?: CardColor;
  delay?: number;
}) {
  const c = CARD[color];
  return (
    <Reveal delay={delay} className="h-full">
      <div className="group relative h-full overflow-hidden rounded-[1.75rem] bg-cream p-7 shadow-card ring-1 ring-ink/5 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-soft">
        <Sparkle className="right-5 top-5 h-5 w-5" color={c.vivid} />
        <span
          style={{ backgroundColor: c.vivid, color: c.onVivid }}
          className="flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-bold"
        >
          {step}
        </span>
        <h3 className="mt-5 text-lg font-bold tracking-tight text-ink">{title}</h3>
        <p className="mt-2 text-[0.97rem] leading-relaxed text-ink-soft">
          {children}
        </p>
      </div>
    </Reveal>
  );
}
