"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Button from "./Button";

/**
 * Static demo-request form. No backend yet — submitting shows a confirmation
 * and prepares a mailto fallback. TODO: wire to a real endpoint / CRM.
 */
export default function DemoForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "", message: "" });

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    const subject = encodeURIComponent("Kinetro demo request");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nRole: ${form.role}\n\n${form.message}`,
    );
    // Fallback so the message isn't lost while there's no backend.
    window.location.href = `mailto:hello@kinetro.app?subject=${subject}&body=${body}`;
  };

  const field =
    "w-full rounded-2xl border border-ink/10 bg-cream px-4 py-3 text-ink outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/30";

  return (
    <div className="rounded-4xl bg-cream p-6 shadow-card ring-1 ring-ink/5 sm:p-8">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-10 text-center"
          >
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sage text-cream">
              <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
                <path
                  d="M5 12l5 5L20 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="mt-5 text-2xl font-bold text-ink">Thanks — we&apos;re on it</h3>
            <p className="mt-2 text-ink-soft">
              Your email app should open to finish sending. We&apos;ll be in touch
              shortly.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-ink">
                  Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={update("name")}
                  className={field}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-ink">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  className={field}
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">
                I am a…
              </label>
              <select value={form.role} onChange={update("role")} className={field}>
                <option value="">Select one</option>
                <option>Patient or caregiver</option>
                <option>Clinician</option>
                <option>Researcher</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">
                Anything you&apos;d like us to know?
              </label>
              <textarea
                value={form.message}
                onChange={update("message")}
                rows={4}
                className={field}
                placeholder="Optional"
              />
            </div>
            <Button size="lg" className="w-full">
              Request a demo
            </Button>
            <p className="text-center text-xs text-ink-soft">
              We&apos;ll only use your details to follow up about Kinetro.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
