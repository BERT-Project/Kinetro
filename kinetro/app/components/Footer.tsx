import Link from "next/link";
import Button from "./Button";

export default function Footer() {
  return (
    <footer className="mt-auto bg-ink text-bone">
      {/* CTA band */}
      <div className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            See cervical dystonia, measured clearly.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-bone/70">
            Book a walkthrough of the patient app and clinician portal — and see
            what objective, at-home tracking looks like.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/about#demo" size="lg">
              Request a demo
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-bone/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-sage text-cream">
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M5 12c3-5 11-5 14 0M5 12c3 5 11 5 14 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="12" cy="12" r="2.2" fill="currentColor" />
                </svg>
              </span>
              <span className="text-lg font-bold">Kinetro</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-bone/60">
              Objective, at-home measurement of cervical dystonia severity from a
              short phone video.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm sm:grid-cols-3">
            <Link className="text-bone/70 hover:text-bone" href="/patients">
              For Patients
            </Link>
            <Link className="text-bone/70 hover:text-bone" href="/clinicians">
              For Clinicians
            </Link>
            <Link className="text-bone/70 hover:text-bone" href="/about">
              About
            </Link>
            <Link className="text-bone/70 hover:text-bone" href="/about#demo">
              Request a demo
            </Link>
          </nav>
        </div>

        <div className="mx-auto w-full max-w-6xl px-5 pb-10 sm:px-8">
          <p className="text-xs leading-relaxed text-bone/45">
            Kinetro is a research prototype developed at UC San Diego (Jacobs
            School of Engineering). It is a measurement and monitoring tool — not
            a diagnostic device, and not a substitute for professional medical
            judgment.
          </p>
          <p className="mt-3 text-xs text-bone/45">
            © {new Date().getFullYear()} Kinetro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
