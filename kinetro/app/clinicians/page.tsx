import type { Metadata } from "next";
import Section from "../components/Section";
import Button from "../components/Button";
import Reveal from "../components/Reveal";
import FeatureCard from "../components/FeatureCard";
import PhoneMockup from "../components/PhoneMockup";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "For Clinicians — Kinetro",
  description:
    "Objective, longitudinal cervical dystonia data from patient-recorded video. Track change over time, flag meaningful shifts, and export for charting or research.",
};

export default function CliniciansPage() {
  return (
    <>
      <PageHero
        eyebrow="For Clinicians & Researchers"
        title="Objective signal, between visits"
        intro="Kinetro converts patient-recorded video into standardized metrics aligned with clinical scoring — so you can see change clearly, not subjectively."
      >
        <Button href="/about#demo" size="lg">
          Request a demo
        </Button>
      </PageHero>

      {/* Value props */}
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          <FeatureCard icon="📐" title="Clinically aligned" color="sage" delay={0}>
            Metrics map to established frameworks like TWSTRS, capturing head
            posture, range of motion, and tremor.
          </FeatureCard>
          <FeatureCard icon="🔔" title="Change flagging" color="butter" delay={0.07}>
            Surface meaningful shifts between sessions so you can spot response —
            or regression — earlier.
          </FeatureCard>
          <FeatureCard icon="📤" title="Export ready" color="clay" delay={0.14}>
            Pull longitudinal data out for charting, reporting, or research
            cohorts.
          </FeatureCard>
        </div>
      </Section>

      {/* Portal preview */}
      <Section className="bg-sage-50">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                One timeline per patient
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                Each at-home session adds a consistent data point. The portal
                aggregates them into a trend you can read at a glance, with a
                composite Severity Index plus component metrics.
              </p>
            </Reveal>
            <ul className="mt-6 space-y-3">
              {[
                "Composite Severity Index with posture, ROM, and tremor breakdown",
                "Patient-reported symptom and pain scales alongside the numbers",
                "Scheduling and reminders to keep assessments consistent",
              ].map((t, i) => (
                <Reveal as="li" key={t} delay={i * 0.06} className="flex gap-3">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage text-cream">
                    <svg viewBox="0 0 24 24" className="h-3 w-3" aria-hidden="true">
                      <path
                        d="M5 12l5 5L20 6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-ink-soft">{t}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal className="flex justify-center">
            <PhoneMockup screen="results" />
          </Reveal>
        </div>
      </Section>

      {/* Why it matters */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Less reliance on subjective scoring
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              Observational scales depend on who&apos;s rating and when. By
              standardizing capture and measurement, Kinetro reduces inter-rater
              variability and gives you repeatable data to guide treatment
              decisions.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-ink text-bone" contained>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Bring objective tracking to your clinic
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-4 text-lg text-bone/70">
              We&apos;d love to show you the portal and discuss research
              collaborations.
            </p>
          </Reveal>
          <Reveal delay={0.14} className="mt-8 flex justify-center">
            <Button href="/about#demo" size="lg">
              Request a demo
            </Button>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
