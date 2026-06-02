import Reveal from "./Reveal";
import { CornerBubbles, Sparkle } from "./Accents";
import { CARD, type CardColor } from "./palette";

export default function FeatureCard({
  icon,
  title,
  children,
  color = "sage",
  delay = 0,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  color?: CardColor;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <div
        style={{ backgroundColor: CARD[color].vivid }}
        className="group relative h-full overflow-hidden rounded-[2rem] p-8 shadow-soft transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5"
      >
        <CornerBubbles />
        <Sparkle className="right-6 top-6 h-6 w-6 text-white/70" />

        <div className="relative">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/75 text-2xl shadow-sm">
            {icon}
          </div>
          <h3 className="mt-6 text-xl font-bold tracking-tight text-ink">
            {title}
          </h3>
          <p className="mt-2 leading-relaxed text-ink/75">{children}</p>
        </div>
      </div>
    </Reveal>
  );
}
