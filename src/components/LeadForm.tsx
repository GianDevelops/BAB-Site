"use client";

import { useState, FormEvent } from "react";
import { stampLeadSource } from "@/lib/leadSource";
import BestTimeSelect from "@/components/BestTimeSelect";

const insurers = [
  "Cigna", "Aetna", "Florida Blue", "Anthem BCBS", "AvMed",
  "Oscar Health", "Humana", "United Healthcare", "Florida VPK", "Step Up for Students",
];

const inputClass =
  "w-full px-4 py-3.5 rounded-xl border border-blue-light/40 bg-warm-white text-dark placeholder:text-gray/50 text-sm";

/**
 * Consultation form used on the area pages. Posts to the existing "lp-lead"
 * Netlify form; `pageKey` says which page the lead came from (no personal data).
 */
export default function LeadForm({ pageKey }: { pageKey: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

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
    <div id="consultation" className="bg-white rounded-3xl shadow-xl border border-blue-light/20 overflow-hidden text-left scroll-mt-28">
      <div className="bg-gradient-to-r from-blue to-blue-dark p-6 text-center">
        <h2 className="text-xl font-bold text-white">Have Questions? Let&apos;s Chat</h2>
        <p className="text-white/90 text-sm mt-1 font-semibold">A free, friendly call with our team.</p>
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
            <a href="tel:+13057412218" className="btn-primary justify-center w-full">Call Now: (305) 741-2218</a>
          </div>
        ) : (
          <form name="lp-lead" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit} className="space-y-4">
            <input type="hidden" name="form-name" value="lp-lead" />
            <input type="hidden" name="page" value={pageKey} />
            <p className="hidden"><label>Don&apos;t fill this out: <input name="bot-field" /></label></p>

            <input name="parentName" type="text" required placeholder="Your Name *" aria-label="Your Name" className={inputClass} />
            <input name="phone" type="tel" required placeholder="Phone *" aria-label="Phone" className={inputClass} />
            <input name="childAge" type="text" placeholder="Child's Age (optional)" aria-label="Child's Age (optional)" className={inputClass} />
            <BestTimeSelect className={inputClass} />
            <select name="insurance" aria-label="Insurance (optional)" className={inputClass} defaultValue="">
              <option value="">Insurance (optional)</option>
              {insurers.map((ins) => (
                <option key={ins} value={ins}>{ins}</option>
              ))}
              <option value="Other">Other</option>
              <option value="No Insurance / Self-Pay">No Insurance / Self-Pay</option>
              <option value="Not sure">Not sure</option>
            </select>

            <details className="group">
              <summary className="cursor-pointer list-none text-sm font-semibold text-blue flex items-center gap-2">
                <span className="text-lg leading-none group-open:rotate-45 transition-transform">+</span>
                Add an email or a note (optional)
              </summary>
              <div className="space-y-4 mt-4">
                <input name="email" type="email" placeholder="Email (optional)" aria-label="Email (optional)" className={inputClass} />
                <textarea name="message" rows={2} placeholder="Anything you'd like us to know? (optional)" aria-label="Anything you'd like us to know? (optional)" className={inputClass + " resize-none"} />
              </div>
            </details>

            <button type="submit" disabled={status === "sending"} className="btn-primary w-full justify-center text-lg !py-4 disabled:opacity-60">
              {status === "sending" ? "Sending..." : "Request My Free Call"}
            </button>

            {status === "error" && (
              <p className="text-red-600 text-sm text-center">
                Something went wrong and your request wasn&apos;t sent. Please try again or call us at{" "}
                <a href="tel:+13057412218" className="font-bold underline">(305) 741-2218</a>.
              </p>
            )}

            <p className="text-center text-xs text-gray">
              No obligation. We&apos;ll verify your insurance for free. Your information stays private and is only used to contact you.{" "}
              <a href="/privacy/" className="underline">Privacy Policy</a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
