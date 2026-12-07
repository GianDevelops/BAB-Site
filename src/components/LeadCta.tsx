"use client";

import { useEffect, useState } from "react";

const PHONE_HREF = "tel:+13057412218";
const PHONE = "(305) 741-2218";

const text = {
  en: {
    call: "Call",
    callBack: "Request a Call Back",
    hours: "Mon–Fri 9AM–6:30PM. A real person answers.",
    barCall: "Call Now",
    barForm: "Request a Call",
  },
  es: {
    call: "Llame al",
    callBack: "Solicite una Llamada",
    hours: "Lun–Vie 9AM–6:30PM. Le atiende una persona.",
    barCall: "Llamar",
    barForm: "Que me Llamen",
  },
};

type Lang = "en" | "es";

/** Anonymous page event: which button or step, and which page. Never any form contents. */
function track(name: string, pageKey: string, label?: string) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, { event_category: "landing", event_label: label ?? pageKey, page_key: pageKey });
  }
}

/** The two main buttons under the headline: call, or jump to the form. */
export function HeroCta({ lang = "en", pageKey }: { lang?: Lang; pageKey: string }) {
  const t = text[lang];
  return (
    <div className="mb-6">
      <div className="flex flex-col sm:flex-row gap-3">
        <a href={PHONE_HREF} onClick={() => track("lp_cta_click", pageKey, "hero_call")} className="btn-primary justify-center text-lg !py-4">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M2 3.5A1.5 1.5 0 013.5 2h1.6a1.5 1.5 0 011.46 1.18l.6 2.7a1.5 1.5 0 01-.75 1.63l-1.1.6a11 11 0 005.58 5.58l.6-1.1a1.5 1.5 0 011.63-.75l2.7.6A1.5 1.5 0 0118 14.9v1.6a1.5 1.5 0 01-1.5 1.5H15C7.82 18 2 12.18 2 5V3.5z" />
          </svg>
          {t.call} {PHONE}
        </a>
        <a href="#consultation" onClick={() => track("lp_cta_click", pageKey, "hero_callback")} className="btn-outline justify-center text-lg !py-[14px]">
          {t.callBack}
        </a>
      </div>
      <p className="text-gray text-sm mt-3">{t.hours}</p>
    </div>
  );
}

/**
 * Phone-only bar pinned to the bottom of the screen: Call / Request a call.
 * Hides itself while the form is on screen so it never covers the form.
 * Also reports two anonymous steps: the form came into view, and someone started typing in it.
 */
export function MobileCtaBar({ lang = "en", pageKey, formId = "consultation" }: { lang?: Lang; pageKey: string; formId?: string }) {
  const t = text[lang];
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const form = document.getElementById(formId);
    if (!form) return;
    let viewed = false;
    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        setFormVisible(entry.isIntersecting);
        if (entry.isIntersecting && !viewed) {
          viewed = true;
          track("lp_form_view", pageKey);
        }
      },
      { threshold: 0.25 }
    );
    io.observe(form);
    const onFocus = () => {
      if (!started) {
        started = true;
        track("lp_form_start", pageKey);
      }
    };
    form.addEventListener("focusin", onFocus);
    return () => {
      io.disconnect();
      form.removeEventListener("focusin", onFocus);
    };
  }, [pageKey, formId]);

  return (
    <div
      className={
        "md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-blue-light/30 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] px-3 py-2.5 grid grid-cols-2 gap-2 transition-transform duration-200 " +
        (formVisible ? "translate-y-full" : "translate-y-0")
      }
    >
      <a href={PHONE_HREF} onClick={() => track("lp_cta_click", pageKey, "bar_call")} className="btn-primary justify-center !px-3 !py-3 text-base">
        {t.barCall}
      </a>
      <a href={`#${formId}`} onClick={() => track("lp_cta_click", pageKey, "bar_callback")} className="btn-secondary justify-center !px-3 !py-3 text-base">
        {t.barForm}
      </a>
    </div>
  );
}
