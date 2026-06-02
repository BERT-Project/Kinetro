import type { Metadata } from "next";
import Section from "../components/Section";
import Reveal from "../components/Reveal";
import PageHero from "../components/PageHero";
import DemoForm from "../components/DemoForm";

export const metadata: Metadata = {
  title: "About & Contact — Kinetro",
  description:
    "Kinetro is a research prototype from UC San Diego making cervical dystonia severity objective and measurable at home. Request a demo.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Kinetro"
        title="Making the invisible measurable"
        intro="Kinetro began as a bioengineering senior design project at UC San Diego, built around one idea: severity assessment for cervical dystonia should be objective, repeatable, and possible from home."
      />

      {/* Mission */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <div className="grid gap-10 sm:grid-cols-2">
            <Reveal>
              <h2 className="text-2xl font-bold tracking-tight text-ink">
                Why we built it
              </h2>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Cervical dystonia severity is typically scored by clinician
                observation, which varies between doctors and visits. There was no
                standard, objective way to track it over time — especially outside
                the clinic. Kinetro uses computer vision to turn an ordinary phone
                video into consistent, comparable measurements.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="text-2xl font-bold tracking-tight text-ink">
                Where it comes from
              </h2>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Developed by a student team at the UC San Diego Jacobs School of
                Engineering, with guidance from clinical mentors. It pairs a
                patient-facing app with a clinician portal, processing recordings
                through a cloud pipeline to estimate head pose and tremor.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-12 rounded-3xl bg-sage-50 p-7">
            <p className="text-sm leading-relaxed text-ink-soft">
              <strong className="text-ink">A note on scope:</strong> Kinetro is a
              research prototype. It is a measurement and monitoring tool intended
              to support clinical decision-making — it is not a diagnostic device
              and does not replace professional medical judgment.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Contact / demo */}
      <Section id="demo" className="scroll-mt-24 bg-sage-50">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Request a demo
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                Patient, clinician, or researcher — we&apos;d love to show you how
                Kinetro works and hear what you need. Tell us a little about
                yourself and we&apos;ll follow up.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <ul className="mt-6 space-y-2 text-ink-soft">
                <li>· See the guided patient assessment flow</li>
                <li>· Walk through the clinician portal &amp; trends</li>
                <li>· Discuss research collaborations</li>
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <DemoForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
