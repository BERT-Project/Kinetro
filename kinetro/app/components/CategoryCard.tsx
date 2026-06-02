import Link from "next/link";
import { CARD, type CardColor } from "./palette";

/**
 * Simple category tile: soft color block, emoji medallion, bold label, arrow.
 * One smooth hover (gentle lift + shadow) — no competing animations.
 */
export default function CategoryCard({
  icon,
  label,
  href,
  color = "sage",
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
  color?: CardColor;
}) {
  const c = CARD[color];
  return (
    <Link
      href={href}
      style={{ backgroundColor: c.soft }}
      className="group flex h-full flex-col items-center gap-4 rounded-3xl px-5 py-7 text-center transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-soft"
    >
      <span
        style={{ backgroundColor: c.vivid }}
        className="grid h-16 w-16 place-items-center rounded-2xl text-3xl shadow-sm"
      >
        {icon}
      </span>
      <span className="text-base font-bold leading-snug text-ink">{label}</span>
      <span
        aria-hidden="true"
        className="mt-auto grid h-8 w-8 place-items-center rounded-full bg-white/70 text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4">
          <path
            d="M5 12h14M13 6l6 6-6 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}
