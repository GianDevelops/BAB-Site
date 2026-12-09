"use client";

import { useState, FormEvent } from "react";
import { stampLeadSource } from "@/lib/leadSource";

const PHONE_HREF = "tel:+13057412218";
const PHONE = "(305) 741-2218";

const insChoices = [
  "Cigna", "Aetna", "Florida Blue", "Anthem BCBS", "AvMed",
  "Oscar Health", "Humana", "United Healthcare", "Florida VPK", "Step Up for Students",
  "Other private plan", "Self-pay / no insurance", "Not sure",
];

const inputClass =
  "w-full px-4 py-3.5 rounded-xl border border-blue-light/40 bg-warm-white text-dark placeholder:text-gray/50 text-sm";

/** The same two-step, insurance-first form the ad landing pages use, for the service pages. */
export default function ServiceLeadForm({
  pageKey,
  formId = "consultation",
  title = "Get Your Free Consultation",
  defaultTour = false,
  submitLabel = "Get My Free Consultation",
}: {
  pageKey: string;
  formId?: string;
  title?: string;
  defaultTour?: boolean;
  submitLabel?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [pickedIns, setPickedIns] = useState<string | null>(null);
  const [wantsTour, setWantsTour] = useState(defaultTour);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const formData = new FormData(form);
    stampLeadSource(formData);
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) {
        setStatus("error");
        return;
      }
    } catch {
      setStatus("error");
      return;
    }
    // Only count a conversion once Netlify has actually received the lead.
    setStatus("success");
    form.reset();
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "conversion", { send_to: "AW-18074058844/TEv8CMe_spscENyAsapD", event_category: "lead", event_label: pageKey });
      window.gtag("event", "generate_lead", { event_category: "form", event_label: pageKey });
    }
  };

  return (
    <div id={formId} className="scroll-mt-24" data-track-section="Lead form">
      <div className="bg-white rounded-3xl shadow-xl border border-blue-light/20 overflow-hidden">
        <div className="bg-gradient-to-r from-blue to-blue-dark p-6 text-center">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <p className="text-white/90 text-sm mt-1 font-semibold text-balance">During office hours we call you back within minutes.</p>
          <p className="text-white/60 text-xs mt-1">After hours? We call you the next business day.</p>
        </div>

        <div className="p-6">
          {status === "success" ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-dark mb-2">Thank You!</h3>
              <p className="text-gray text-sm mb-4">We&apos;ll call you by the next business day to talk about your child&apos;s needs.</p>
              <a href={PHONE_HREF} className="btn-primary justify-center w-full">
                Call Now: {PHONE}
              </a>
            </div>
          ) : pickedIns === null ? (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-orange mb-2">Step 1 of 2</p>
              <p className="font-bold text-dark mb-4">What insurance does your child have?</p>
              <div className="flex flex-wrap gap-2">
                {insChoices.map((ins) => (
                  <button
                    key={ins}
                    type="button"
                    onClick={() => setPickedIns(ins)}
                    className="rounded-full border border-blue-light/60 bg-warm-white px-4 py-2.5 text-sm font-semibold text-dark hover:border-blue hover:bg-blue-lightest"
                  >
                    {ins}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray mt-4">One tap, then your name and phone. We verify your benefits for free.</p>
            </div>
          ) : (
            <form name="lp-lead" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" name="form-name" value="lp-lead" />
              <input type="hidden" name="page" value={pageKey} />
              <p className="hidden"><label>Don&apos;t fill this out: <input name="bot-field" /></label></p>

              <p className="text-sm text-gray">
                <span className="text-xs font-bold uppercase tracking-wider text-orange block mb-1">Step 2 of 2</span>
                Insurance: <span className="font-semibold text-dark">{pickedIns}</span>{" "}
                <button type="button" onClick={() => setPickedIns(null)} className="text-blue underline">Change</button>
                <input type="hidden" name="insurance" value={pickedIns} />
              </p>

              <input name="parentName" type="text" required placeholder="Your Name *" aria-label="Your Name" className={inputClass} />
              <input name="phone" type="tel" required placeholder="Phone *" aria-label="Phone" className={inputClass} />
              <input name="childAge" type="text" placeholder="Child's Age (optional)" aria-label="Child's Age" className={inputClass} />

              <label className="flex items-center gap-3 text-sm text-dark font-medium cursor-pointer">
                <input name="tour" type="checkbox" value="Yes" checked={wantsTour} onChange={(e) => setWantsTour(e.target.checked)} className="w-5 h-5 rounded border-blue-light accent-[#F16624]" />
                I&apos;d like to tour the clinic
              </label>

              <details className="group">
                <summary className="cursor-pointer list-none text-sm font-semibold text-blue flex items-center gap-2">
                  <span className="text-lg leading-none group-open:rotate-45 transition-transform">+</span>
                  Add an email or a note (optional)
                </summary>
                <div className="space-y-4 mt-4">
                  <input name="email" type="email" placeholder="Email (optional)" aria-label="Email" className={inputClass} />
                  <textarea name="message" rows={2} placeholder="Anything you'd like us to know? (optional)" aria-label="Message" className={inputClass + " resize-none"} />
                </div>
              </details>

              <button type="submit" disabled={status === "sending"} className="btn-primary w-full justify-center text-lg !py-4 disabled:opacity-60">
                {status === "sending" ? "Sending..." : submitLabel}
              </button>

              {status === "error" && (
                <p className="text-red-600 text-sm text-center">
                  Something went wrong and your request wasn&apos;t sent. Please try again or call us at{" "}
                  <a href={PHONE_HREF} className="font-bold underline">{PHONE}</a>.
                </p>
              )}

              <p className="text-center text-xs text-gray">
                No obligation. Your information stays private and is only used to contact you.{" "}
                <a href="/privacy/" className="underline">Privacy Policy</a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
