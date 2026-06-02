import Link from "next/link";
import Section from "./components/Section";
import Button from "./components/Button";
import Reveal from "./components/Reveal";
import Blob from "./components/Blob";
import PretextHeadline from "./components/PretextHeadline";
import PhoneMockup from "./components/PhoneMockup";
import FeatureCard from "./components/FeatureCard";
import StepCard from "./components/StepCard";
import CategoryCard from "./components/CategoryCard";
import Stat from "./components/Stat";
import FAQ from "./components/FAQ";
import Carousel from "./components/Carousel";

export default function Home() {
  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden px-5 pt-12 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
        <Blob variant="a" color="var(--color-sage-100)" className="left-[-12%] top-[-6%] h-[520px] w-[520px]" />
        <Blob variant="b" color="var(--color-sand-soft)" className="right-[-10%] top-[20%] h-[460px] w-[460px]" duration={18} />

        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-sage-100 px-4 py-1.5 text-sm font-semibold text-sage-deep">
              For people living with cervical dystonia
            </span>

            <PretextHeadline
              text="Movement, measured with care."
              className="mt-6 text-balance text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl"
            />

            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
              Kinetro turns a short, guided phone video into an objective measure
              of your symptoms — a gentle ~5-minute check you can do from home,
              and share with your care team.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/about#demo" size="lg">
                Request a demo
              </Button>
              <Button href="/patients" size="lg" variant="secondary">
                How it works
              </Button>
            </div>

            <p className="mt-5 text-sm text-ink-soft">
              No clinic visit · Private &amp; secure · Works on the phone you own
            </p>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <Reveal y={32} className="relative">
              <PhoneMockup screen="home" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- Trust strip */}
      <section className="border-y border-ink/5 bg-cream px-5 py-10 sm:px-8">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-6 text-center sm:grid-cols-4">
          {[
            ["Objective", "Consistent, repeatable numbers"],
            ["~5 minutes", "A short guided check"],
            ["At home", "No clinic visit needed"],
            ["Private", "Encrypted & secure"],
          ].map(([t, s], i) => (
            <Reveal key={t} delay={i * 0.06}>
              <div className="text-lg font-bold text-ink">{t}</div>
              <div className="mt-1 text-sm text-ink-soft">{s}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------ Category cards */}
      <Section>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            What would you like to do?
          </h2>
          <p className="mt-3 text-ink-soft">
            Kinetro fits into the rhythm of living with cervical dystonia.
          </p>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          <CategoryCard icon="📹" label="Track my symptoms" href="/patients" color="sage" />
          <CategoryCard icon="📈" label="See my progress" href="/patients" color="butter" />
          <CategoryCard icon="🤝" label="Share with my clinician" href="/clinicians" color="sky" />
          <CategoryCard icon="🗓️" label="Stay consistent" href="/patients" color="clay" />
        </div>
      </Section>

      {/* ------------------------------------------------------------- The why */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Severity shouldn&apos;t depend on who&apos;s in the room.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              Cervical dystonia is usually scored by eye, which can vary between
              clinicians and between visits. Kinetro measures head posture, range
              of motion, and tremor the same way every time — so progress is
              easier to see and trust.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* -------------------------------------------------------- How it works */}
      <Section className="bg-sage-50">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Four calm steps, from your couch
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StepCard step={1} title="Quick setup check" color="sage" delay={0}>
            The app confirms your lighting and that your face is clearly visible
            before anything records.
          </StepCard>
          <StepCard step={2} title="Guided recording" color="butter" delay={0.07}>
            On-screen prompts and a gentle countdown walk you through a few simple
            head movements.
          </StepCard>
          <StepCard step={3} title="Secure analysis" color="sky" delay={0.14}>
            Your video is processed in the cloud to estimate head pose and tremor —
            no manual scoring.
          </StepCard>
          <StepCard step={4} title="Clear results" color="clay" delay={0.21}>
            See a plain-language Severity Index and trends over time, ready to
            share with your clinician.
          </StepCard>
        </div>
      </Section>

      {/* ------------------------------------------------------------ Features */}
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          <FeatureCard icon="🎯" title="Objective by design" color="sage" delay={0}>
            Metrics map to established clinical frameworks like TWSTRS, so numbers
            mean something to your care team.
          </FeatureCard>
          <FeatureCard icon="📈" title="See the trend" color="butter" delay={0.07}>
            Track posture, range of motion, and tremor across weeks and months to
            understand how treatment is working.
          </FeatureCard>
          <FeatureCard icon="🔒" title="Yours, kept private" color="sky" delay={0.14}>
            Recordings are encrypted, with configurable retention. You choose what
            to share and when.
          </FeatureCard>
        </div>
      </Section>

      {/* --------------------------------------------------------------- Stats */}
      <Section className="bg-ink text-bone" contained={false}>
        <div className="mx-auto w-full max-w-5xl px-1">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Built for a real, underserved need
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3">
            <Stat value={60000} suffix="+" label="People with cervical dystonia in the U.S." />
            <Stat value={5} suffix=" min" label="To complete a guided assessment" />
            <Stat value={3} label="Symptom dimensions measured" />
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------------- Testimonials */}
      <Section className="bg-sage-50">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Designed with patients and clinicians
          </h2>
        </Reveal>
        <div className="mt-12">
          <Carousel
            items={[
              {
                quote:
                  "Having a number I can watch between appointments takes some of the guesswork out of my treatment.",
                name: "Patient perspective",
                role: "Living with cervical dystonia",
              },
              {
                quote:
                  "Consistent, repeatable measurements would make it far easier to tell whether an adjustment actually helped.",
                name: "Movement disorder specialist",
                role: "Clinical advisor",
              },
              {
                quote:
                  "Standardized data across visits and patients is exactly what longitudinal research has been missing.",
                name: "Researcher",
                role: "Movement disorders",
              },
            ]}
          />
        </div>
      </Section>

      {/* -------------------------------------------------- Clinician teaser */}
      <Section>
        <Reveal className="overflow-hidden rounded-4xl bg-sand-soft px-7 py-12 sm:px-12">
          <div className="grid items-center gap-8 md:grid-cols-[1.3fr_0.7fr]">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-sage-deep">
                For clinicians &amp; researchers
              </span>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Longitudinal data, without the manual scoring
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/70">
                Aggregate sessions over time, flag meaningful change, and export
                for charting or research — all from videos patients capture at
                home.
              </p>
              <div className="mt-7">
                <Button href="/clinicians" size="lg">
                  Explore the clinician portal
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <PhoneMockup screen="results" />
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ----------------------------------------------------------------- FAQ */}
      <Section className="bg-sage-50">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Questions, answered
          </h2>
        </Reveal>
        <div className="mt-12">
          <FAQ
            items={[
              {
                q: "Do I need any special equipment?",
                a: "No. Kinetro works with the front camera on a standard smartphone. The app checks your lighting and positioning before recording.",
              },
              {
                q: "Is Kinetro a diagnosis?",
                a: "No. Kinetro is a measurement and monitoring tool that supports your care team — it does not diagnose and is not a substitute for professional medical judgment.",
              },
              {
                q: "How long does an assessment take?",
                a: "About five minutes, including the short setup checks and a few guided head movements.",
              },
              {
                q: "Where do my videos go?",
                a: "Recordings are securely uploaded for analysis, encrypted in transit and at rest, with configurable retention. You control what is shared with your clinician.",
              },
              {
                q: "Can I use Kinetro today?",
                a: "Kinetro is currently a research prototype. Request a demo and we'll show you the patient app and clinician portal.",
              },
            ]}
          />
        </div>
        <div className="mt-12 text-center">
          <p className="text-ink-soft">Still curious?</p>
          <Link
            href="/about#demo"
            className="mt-1 inline-block text-lg font-semibold text-sage-deep underline-offset-4 hover:underline"
          >
            Talk to the Kinetro team →
          </Link>
        </div>
      </Section>
    </>
  );
}
