# Kinetro — App Brief (for AI agents building the marketing site)

> This is a self-contained summary of the Kinetro app, distilled from the team's
> 44-page senior-design report. It exists so another AI agent can build/extend the
> Kinetro marketing website **without reading the full PDF**. It is product/marketing
> context — not engineering spec for the app itself.

## What Kinetro is

Kinetro is a **smartphone app that measures the severity of cervical dystonia from a
short video of the patient's face/head.** A patient records a guided ~5-minute
assessment on their phone; computer vision (MediaPipe) estimates head pose (pitch /
yaw / roll) and tremor, and converts that into an **objective Severity Index** plus
component metrics. Results are returned in plain language and can be shared with the
patient's clinician.

> Note: the app is sometimes labeled "Kinesis" in old PDF mockups. The product name is
> **Kinetro** — use Kinetro everywhere.

## The problem it solves

Cervical dystonia is a neurological movement disorder causing involuntary neck-muscle
contractions, abnormal head posture, tremor, and pain. Severity is traditionally scored
by a clinician using the **TWSTRS** scale (Toronto Western Spasmodic Torticollis Rating
Scale) — a **subjective** visual assessment that varies between doctors and between
visits. There is no standardized, objective, at-home way to measure severity or track it
over time. Kinetro provides exactly that: **objective, repeatable, longitudinal**
measurement from a device patients already own.

## Who it's for

- **Patients** with cervical dystonia (~60,000 in the U.S.) — record assessments at home,
  track their progress, share with their care team. Skews **older**, so the experience
  must be calm, simple, and accessible.
- **Movement-disorder specialists / clinicians** (~660 in the U.S.) — administer treatment
  (e.g. botulinum toxin injections) and need consistent severity data over time.
- **Researchers** studying movement disorders — need standardized quantitative data across
  subjects and time points.

## How it works (patient flow)

1. **Pre-flight quality checks** — the app verifies good lighting and a clearly visible
   face before recording, so results are reliable.
2. **Patient-Reported Outcomes (PROs)** — quick self-rated symptom severity (PGIS) and
   pain (VAS) scales to track subjective experience alongside the objective metrics.
3. **Guided recording** — on-screen instructions + a short demo show the head movements
   (e.g. slowly move chin down then up, side profile). A haptic 3-2-1 countdown gives the
   patient time to get set up.
4. **Upload & processing** — the video is uploaded to a cloud backend (AWS S3 + a server
   running the MediaPipe CV model) and processed asynchronously.
5. **Results** — a composite **Severity Index** plus component metrics for **posture,
   range of motion (ROM), and tremor**, shown with plain-language interpretation, trend
   views over time, and the ability to share with a clinician.

## Clinician web portal

Aggregates patients' longitudinal data, **flags meaningful change** between sessions,
supports scheduling/reminders, and enables **export** for charting or research.

## What the marketing site should convey (key values)

- **Objective** — replaces subjective scoring with consistent, repeatable numbers.
- **Easy** — a guided ~5-minute check anyone can do.
- **At-home** — no clinic visit required; monitor between appointments.
- **Private & secure** — encrypted storage, configurable video retention.
- **Clinically aligned** — metrics map to established scoring frameworks (TWSTRS).

## Brand & tone

- **Name:** Kinetro.
- **Inspiration:** headspace.com — soft, rounded, warm, calm, lots of whitespace,
  friendly illustrations, plain reassuring language.
- **Palette ("Warm Sage"):** sage `#7C9A7E`, sand `#E8C39E`, bone `#F7F4EE`,
  ink `#2E3A30`.
- **Typeface:** DM Sans.
- **Audience-first:** homepage leads with the **patient** experience; clinician content
  is secondary (linked section/page).
- **Accessibility matters** (older demographic): large readable type, high contrast,
  respect `prefers-reduced-motion`.

## Status & non-goals (important for honest copy)

- Kinetro is a **research prototype / senior-design project (UC San Diego, Jacobs School
  of Engineering, Team 12)** — **not yet on app stores.** The site's primary CTA is
  **"Request a demo"**, not "Download."
- It is a **measurement / monitoring** tool — **not a diagnostic device** and not a
  replacement for medical judgment. Include a light disclaimer in the footer.

## Tech context for the site (not the app)

- Site is built in the existing **Next.js 16 + React 19 + Tailwind v4 + TypeScript**
  project at `kinetro/`.
- Animation/interaction stack: Lenis (smooth scroll), GSAP + ScrollTrigger/SplitText,
  Motion (Framer Motion), Embla (carousel), react-countup, optional Lottie blobs, and
  **`@chenglou/pretext`** powering one showpiece animated hero headline.
