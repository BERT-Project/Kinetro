import Reveal from "./Reveal";
import Blob from "./Blob";

export default function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden px-5 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-16">
      <Blob
        variant="c"
        color="var(--color-sage-100)"
        className="right-[-14%] top-[-10%] h-[460px] w-[460px]"
      />
      <div className="mx-auto w-full max-w-3xl text-center">
        <Reveal>
          <span className="inline-flex items-center rounded-full bg-sage-100 px-4 py-1.5 text-sm font-semibold text-sage-deep">
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            {intro}
          </p>
        </Reveal>
        {children && <div className="mt-8 flex justify-center">{children}</div>}
      </div>
    </section>
  );
}
