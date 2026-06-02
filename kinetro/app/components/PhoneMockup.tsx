type Screen = "home" | "results";

/**
 * Lightweight CSS phone mockup of the Kinetro patient app, restyled in the
 * Warm Sage palette. Placeholder for real screenshots once available.
 */
export default function PhoneMockup({
  screen = "home",
  className = "",
}: {
  screen?: Screen;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[9/19] w-[260px] rounded-[2.5rem] border-[10px] border-ink bg-cream shadow-soft ${className}`}
    >
      {/* notch */}
      <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
      <div className="flex h-full flex-col overflow-hidden rounded-[1.7rem] p-4 pt-7">
        {screen === "home" ? <HomeScreen /> : <ResultsScreen />}
      </div>
    </div>
  );
}

function HomeScreen() {
  return (
    <>
      <div className="text-lg font-bold text-ink">Kinetro</div>
      <div className="text-[0.7rem] text-ink-soft">Assessment, simplified</div>

      <div className="mt-4 text-[0.72rem] font-semibold text-ink">
        Before you start
      </div>
      <div className="mt-2 space-y-2">
        {[
          ["☀️", "Good lighting", "Face a window"],
          ["📱", "Position device", "Eye level, ~2 ft away"],
          ["⏱️", "Set aside time", "About 5 minutes"],
        ].map(([icon, t, s]) => (
          <div
            key={t}
            className="flex items-center gap-2.5 rounded-2xl bg-sage-50 px-3 py-2"
          >
            <span className="text-sm">{icon}</span>
            <div className="leading-tight">
              <div className="text-[0.7rem] font-semibold text-ink">{t}</div>
              <div className="text-[0.6rem] text-ink-soft">{s}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto rounded-2xl bg-sage-100 p-3">
        <div className="text-[0.62rem] font-semibold text-sage-deep">
          ✓ Ready
        </div>
        <div className="mt-0.5 text-[0.7rem] font-bold text-ink">
          Start assessment
        </div>
        <div className="mt-2 rounded-full bg-sage py-2 text-center text-[0.68rem] font-semibold text-cream">
          Begin
        </div>
      </div>
    </>
  );
}

function ResultsScreen() {
  return (
    <>
      <div className="text-lg font-bold text-ink">Your results</div>
      <div className="text-[0.7rem] text-ink-soft">Updated today</div>

      <div className="mt-4 rounded-2xl bg-sage-50 p-4 text-center">
        <div className="text-[0.62rem] font-semibold text-ink-soft">
          Severity Index
        </div>
        <div className="mt-1 text-3xl font-bold text-sage-deep">28</div>
        <div className="text-[0.6rem] text-ink-soft">▼ 6 since last check</div>
      </div>

      <div className="mt-3 space-y-2">
        {[
          ["Posture", "78%"],
          ["Range of motion", "64%"],
          ["Tremor", "Low"],
        ].map(([t, v]) => (
          <div
            key={t}
            className="flex items-center justify-between rounded-2xl bg-bone px-3 py-2"
          >
            <span className="text-[0.7rem] text-ink-soft">{t}</span>
            <span className="text-[0.7rem] font-semibold text-ink">{v}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto flex h-12 items-end gap-1.5 px-1">
        {[40, 55, 48, 62, 70, 58, 75].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t bg-sand"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </>
  );
}
