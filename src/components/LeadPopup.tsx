"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { stampLeadSource } from "@/lib/leadSource";

const PHONE = "(305) 741-2218";
const PHONE_HREF = "tel:+13057412218";
const insurers = ["Cigna", "Aetna", "Florida Blue", "United Healthcare", "Humana", "AvMed", "Oscar Health", "Anthem BCBS"];

// Pages where a pop-up would get in the way: job seekers, existing clients paying a bill,
// the privacy page, and the contact pages (which are already a form).
const REMIND_AFTER_MS = 2 * 60 * 1000;
const QUIET_PATHS = ["/careers", "/es/carreras", "/contact", "/es/contacto", "/pay-invoice", "/privacy"];

const text = {
  en: {
    title: "Find Out What Your Insurance Covers",
    subOpen: "Free benefits check. We call you when it works for you.",
    subClosed: "Free benefits check. We\u2019re closed now, so we\u2019ll call you next business day.",
    rated: "Rated 5.0 on Google",
    name: "Your name",
    phone: "Phone number",
    insQuestion: "Select your insurance",
    timeLabel: "Best time to call",
    asapOpen: "As soon as possible (within minutes)",
    asapClosed: "As soon as you open",
    times: ["Morning (9 AM to 12 PM)", "Lunchtime (12 to 2 PM)", "Afternoon (2 to 5 PM)", "Late afternoon (5 to 6:30 PM)"],
    other: "Other / not sure",
    submit: "Call Me",
    call: "Or call us at",
    privacy: "No obligation.",
    privacyLink: "Privacy Policy",
    thankYou: "Thank you!",
    thanksOpen: "We’ll call you within minutes. If you’d rather not wait, call us at",
    thanksClosed: "We’ll call you first thing next business day. You can also reach us at",
    close: "Close",
    tab: "Free benefits check",
    error: "Something went wrong and your request wasn’t sent. Please try again or call us at",
  },
  es: {
    title: "Averigüe Qué Cubre Su Seguro",
    subOpen: "Verificaci\u00f3n de beneficios gratis. Le llamamos cuando le convenga.",
    subClosed: "Verificaci\u00f3n de beneficios gratis. Estamos cerrados, le llamamos el siguiente d\u00eda h\u00e1bil.",
    rated: "5.0 en Google",
    name: "Su nombre",
    phone: "Teléfono",
    insQuestion: "Seleccione su seguro",
    timeLabel: "Mejor hora para llamarle",
    asapOpen: "Lo antes posible (en minutos)",
    asapClosed: "En cuanto abran",
    times: ["Ma\u00f1ana (9 AM a 12 PM)", "Mediod\u00eda (12 a 2 PM)", "Tarde (2 a 5 PM)", "Final de la tarde (5 a 6:30 PM)"],
    other: "Otro / no estoy seguro",
    submit: "Llámenme",
    call: "O ll\u00e1menos al",
    privacy: "Sin compromiso.",
    privacyLink: "Política de Privacidad",
    thankYou: "¡Gracias!",
    thanksOpen: "Le llamaremos en minutos. Si prefiere no esperar, llámenos al",
    thanksClosed: "Le llamaremos a primera hora del siguiente día hábil. También puede llamarnos al",
    close: "Cerrar",
    tab: "Verifique su seguro gratis",
    error: "Algo salió mal y su solicitud no se envió. Inténtelo de nuevo o llámenos al",
  },
};

/** Mon to Fri, 9:00 AM to 6:30 PM, Miami time. */
function officeIsOpen() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const minutes = (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10);
  return !["Sat", "Sun"].includes(get("weekday")) && minutes >= 9 * 60 && minutes < 18 * 60 + 30;
}

/** Anonymous counts only: shown, closed, reopened. Never any form contents. */
function track(name: string, label: string) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, { event_category: "popup", event_label: label });
  }
}

export default function LeadPopup() {
  const pathname = usePathname();
  const pathRef = useRef(pathname);
  useEffect(() => {
    pathRef.current = pathname;
  }, [pathname]);

  const isSpanish = pathname.startsWith("/es");
  const t = isSpanish ? text.es : text.en;
  const quiet = QUIET_PATHS.some((p) => pathname.startsWith(p));

  // "waiting" until a trigger fires, "open" while showing, "tab" after it is closed, "done" after a lead is sent.
  const [state, setState] = useState<"waiting" | "open" | "tab" | "done">("waiting");
  const [open, setOpen] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem("bab-popup-dismissed");
    if (saved) {
      // Already answered or closed earlier in this visit: nothing, or just the small tab.
      const id = setTimeout(() => setState(saved === "sent" ? "done" : "tab"), 0);
      return () => clearTimeout(id);
    }

    let fired = false;
    const show = (trigger: string) => {
      if (fired) return;
      if (QUIET_PATHS.some((p) => pathRef.current.startsWith(p))) return;
      // Never interrupt someone who is typing in a form.
      const el = document.activeElement;
      if (el && ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return;
      fired = true;
      setOpen(officeIsOpen());
      setState("open");
      track("popup_shown", trigger);
    };

    const timer = setInterval(() => show("time"), 25000);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 600 && window.scrollY / max >= 0.5) show("scroll");
    };
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) show("exit");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
    };
  }, []);

  const dismiss = () => {
    setState(submitted ? "done" : "tab");
    sessionStorage.setItem("bab-popup-dismissed", submitted ? "sent" : "true");
    if (!submitted && !sessionStorage.getItem("bab-popup-closed-at")) {
      sessionStorage.setItem("bab-popup-closed-at", String(Date.now()));
    }
    if (!submitted) track("popup_closed", pathname);
  };

  // One reminder: if they are still browsing two minutes after closing it, show it once more. Never a third time.
  useEffect(() => {
    if (state !== "tab") return;
    const closedAt = Number(sessionStorage.getItem("bab-popup-closed-at"));
    if (!closedAt || sessionStorage.getItem("bab-popup-reminded")) return;
    const tryShow = () => {
      if (sessionStorage.getItem("bab-popup-reminded")) return;
      if (QUIET_PATHS.some((p) => pathRef.current.startsWith(p))) return;
      const el = document.activeElement;
      if (el && ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return;
      sessionStorage.setItem("bab-popup-reminded", "true");
      setOpen(officeIsOpen());
      setState("open");
      track("popup_shown", "reminder");
    };
    let retry: ReturnType<typeof setInterval> | undefined;
    const first = setTimeout(() => {
      tryShow();
      // If they were typing or on a quiet page at the two-minute mark, check again every 15 seconds.
      retry = setInterval(tryShow, 15000);
    }, Math.max(0, REMIND_AFTER_MS - (Date.now() - closedAt)));
    return () => {
      clearTimeout(first);
      if (retry) clearInterval(retry);
    };
  }, [state]);

  const reopen = () => {
    setOpen(officeIsOpen());
    setState("open");
    track("popup_reopened", pathname);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    stampLeadSource(formData);
    setError(false);
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) {
        setError(true);
        return;
      }
    } catch {
      setError(true);
      return;
    }
    // Only show "Thank you" and count a conversion once Netlify has actually received the lead.
    setSubmitted(true);
    sessionStorage.setItem("bab-popup-dismissed", "sent");
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "conversion", { send_to: "AW-18074058844/TEv8CMe_spscENyAsapD", event_category: "lead", event_label: "popup_form" });
      window.gtag("event", "generate_lead", { event_category: "form", event_label: "popup_form" });
    }
  };

  if (quiet || state === "waiting" || state === "done") return null;

  if (state === "tab") {
    return (
      <button
        type="button"
        onClick={reopen}
        className="fixed z-[55] bottom-4 right-4 bg-orange text-white text-sm font-bold rounded-full shadow-lg px-4 py-3 hover:brightness-110 transition"
      >
        {t.tab}
      </button>
    );
  }

  const inputClass = "w-full px-4 py-3 rounded-xl border border-blue-light/40 bg-warm-white text-dark placeholder:text-gray/60 text-base";

  return (
    <>
      <div className="fixed inset-0 bg-dark/40 backdrop-blur-sm z-[60]" onClick={dismiss} />

      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
        <div role="dialog" aria-modal="true" aria-label={t.title} className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[94vh] overflow-y-auto pointer-events-auto animate-scale-in">
          <div className="bg-gradient-to-r from-blue to-blue-dark p-6 relative rounded-t-3xl">
            <button
              onClick={dismiss}
              className="absolute top-4 right-4 w-9 h-9 bg-white/15 rounded-full flex items-center justify-center text-white hover:bg-white/25 transition-colors"
              aria-label={t.close}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h3 className="text-2xl font-bold text-white pr-10">{t.title}</h3>
            <p className="text-white/90 text-sm mt-2 text-balance">{open ? t.subOpen : t.subClosed}</p>
          </div>

          <div className="p-6">
            {submitted ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-dark mb-2">{t.thankYou}</h4>
                <p className="text-gray text-sm">
                  {open ? t.thanksOpen : t.thanksClosed}{" "}
                  <a href={PHONE_HREF} className="text-blue font-bold">{PHONE}</a>.
                </p>
                <button onClick={dismiss} className="mt-4 text-sm text-gray hover:text-dark transition-colors">{t.close}</button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="flex" aria-hidden="true">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-yellow" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm text-gray font-semibold">{t.rated}</span>
                </div>

                <form name="popup-lead" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit} className="space-y-3">
                  <input type="hidden" name="form-name" value="popup-lead" />
                  <p className="hidden"><label><input name="bot-field" /></label></p>

                  <input name="parentName" type="text" required autoComplete="name" placeholder={t.name + " *"} aria-label={t.name} className={inputClass} />
                  <input name="phone" type="tel" required autoComplete="tel" placeholder={t.phone + " *"} aria-label={t.phone} className={inputClass} />

                  <select name="insurance" required aria-label={t.insQuestion} defaultValue="" className={inputClass}>
                    <option value="" disabled>{t.insQuestion} *</option>
                    {insurers.map((ins) => (
                      <option key={ins} value={ins}>{ins}</option>
                    ))}
                    <option value="Other / not sure">{t.other}</option>
                  </select>

                  <label className="block">
                    <span className="block text-xs font-semibold text-gray mb-1.5">{t.timeLabel}</span>
                    <select name="bestTime" defaultValue="As soon as possible" className={inputClass}>
                      <option value="As soon as possible">{open ? t.asapOpen : t.asapClosed}</option>
                      {t.times.map((label, i) => (
                        <option key={label} value={text.en.times[i]}>{label}</option>
                      ))}
                    </select>
                  </label>

                  <button type="submit" className="btn-primary w-full justify-center">{t.submit}</button>

                  {error && (
                    <p className="text-red-600 text-sm text-center">
                      {t.error} <a href={PHONE_HREF} className="font-bold underline">{PHONE}</a>.
                    </p>
                  )}

                  <p className="text-center text-sm text-gray">
                    {t.call} <a href={PHONE_HREF} className="text-blue font-bold">{PHONE}</a>
                  </p>
                  <p className="text-center text-[11px] text-gray">
                    {t.privacy} <a href="/privacy/" className="underline">{t.privacyLink}</a>
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
