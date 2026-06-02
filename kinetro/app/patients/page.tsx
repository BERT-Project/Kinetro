import type { Metadata } from "next";
import Section from "../components/Section";
import Button from "../components/Button";
import Reveal from "../components/Reveal";
import StepCard from "../components/StepCard";
import FeatureCard from "../components/FeatureCard";
import PhoneMockup from "../components/PhoneMockup";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "For Patients — Kinetro",
  description:
    "A gentle, ~5-minute at-home check for cervical dystonia. Kinetro guides you through recording and turns it into clear, shareable results.",
};

export default function PatientsPage() {
  return (
    <>
      <PageHero
        eyebrow="For Patients"
        title="A calmer way to keep track"
        intro="No clinic trip, no complicated setup. Kinetro guides you through a short recording and shows you what's changing over time — in plain language."
      >
        <Button href="/about#demo" size="lg">
          Request a demo
        </Button>
      </PageHero>

      {/* Recording experience */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="flex justify-center">
            <PhoneMockup screen="home" />
          </Reveal>
          <div>
            <Reveal>
              <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Made to feel easy on a hard day
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                Large text, clear buttons, and one step at a time. The app checks
                your lighting and positioning before recording, so you don&apos;t
                have to worry about getting it &ldquo;right.&rdquo;
              </p>
            </Reveal>
            <ul className="mt-6 space-y-3">
              {[
                "Setup checks confirm lighting and that your face is visible",
                "A gentle countdown gives you time to get comfortable",
                "Simple, guided head movements — about five minutes total",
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
        </div>
      </Section>

      {/* Steps */}
      <Section className="bg-sage-50">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            What a check looks like
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StepCard step={1} title="Open the app" color="sage" delay={0}>
            Review three quick reminders for good lighting, position, and time.
          </StepCard>
          <StepCard step={2} title="Share how you feel" color="butter" delay={0.07}>
            Rate your symptoms and pain — these travel alongside the objective
            measurements.
          </StepCard>
          <StepCard step={3} title="Record the movements" color="sky" delay={0.14}>
            Follow the on-screen guide through a few short, simple head motions.
          </StepCard>
          <StepCard step={4} title="See your results" color="clay" delay={0.21}>
            Get a clear Severity Index and trends you can bring to your next visit.
          </StepCard>
        </div>
      </Section>

      {/* Reassurance */}
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          <FeatureCard icon="🧘" title="Low pressure" color="clay" delay={0}>
            You can pause or stop anytime. There&apos;s no &ldquo;failing&rdquo; a
            check — it&apos;s just information for you and your team.
          </FeatureCard>
          <FeatureCard icon="📊" title="Progress you can see" color="butter" delay={0.07}>
            Watch how posture, range of motion, and tremor shift between
            treatments, all in one place.
          </FeatureCard>
          <FeatureCard icon="🔒" title="In your control" color="sky" delay={0.14}>
            Encrypted storage and configurable retention. You decide what to share
            with your clinician.
          </FeatureCard>
        </div>
      </Section>

      <Section className="bg-sand-soft" contained>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Want to try it with your care team?
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-4 text-lg text-ink/70">
              Kinetro is a research prototype today. Request a demo and we&apos;ll
              walk you through it.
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
