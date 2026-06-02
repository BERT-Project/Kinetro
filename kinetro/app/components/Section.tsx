type SectionProps = {
  children: React.ReactNode;
  className?: string;
  /** inner max-width container; set false to go full-bleed */
  contained?: boolean;
  id?: string;
};

/**
 * Consistent vertical rhythm + centered max-width container.
 */
export default function Section({
  children,
  className = "",
  contained = true,
  id,
}: SectionProps) {
  return (
    <section id={id} className={`px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
      {contained ? (
        <div className="mx-auto w-full max-w-6xl">{children}</div>
      ) : (
        children
      )}
    </section>
  );
}
