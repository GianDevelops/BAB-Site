"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import BestTimeSelect from "@/components/BestTimeSelect";
import type { LandingContent, LandingBlock } from "./landingContent";
import { stampLeadSource } from "@/lib/leadSource";
import { googleReviews, reviewText, GOOGLE_LISTING_URL } from "@/lib/googleReviews";
import { HeroCta, MobileCtaBar } from "./LeadCta";
import GuidedHero from "./GuidedHero";

const PHONE_HREF = "tel:+13057412218";
const PHONE = "(305) 741-2218";
const ADDRESS = "7990 SW 117th Ave, Suite 134, Kendall, FL 33183";

const insuranceLogos = [
  { name: "Cigna", logo: "/images/insurance/cigna.png" },
  { name: "Aetna", logo: "/images/insurance/aetna.png" },
  { name: "Anthem BCBS", logo: "/images/insurance/anthem.png" },
  { name: "United Healthcare", logo: "/images/insurance/uhc.png" },
  { name: "Humana", logo: "/images/insurance/humana.png" },
  { name: "Oscar Health", logo: "/images/insurance/oscar.png" },
  { name: "AvMed", logo: "/images/insurance/avmed.png" },
  { name: "Florida Blue", logo: "/images/insurance/floridablue.png" },
];

const insurers = [
  "Cigna", "Aetna", "Florida Blue", "Anthem BCBS", "AvMed",
  "Oscar Health", "Humana", "United Healthcare", "Florida VPK", "Step Up for Students",
];

const ui = {
  en: {
    callBar: "Call Now, We're Happy to Talk:",
    badges: ["10+ Years Experience", "Board Certified (BCBA)", "Bilingual Team", "Most Insurance Accepted"],
    formTitle: "Have Questions? Let's Chat",
    formSub: "A free, friendly call with our team.",
    tour: "I'd like to tour the clinic",
    tourBtn: "Schedule a Clinic Tour",
    quoteBy: "Sylvie B., Google review",
    details: "Add an email or a note (optional)",
    privacy: "Your information stays private and is only used to contact you.",
    privacyLink: "Privacy Policy",
    step1: "Step 1 of 2",
    step2: "Step 2 of 2",
    insQuestion: "What insurance does your child have?",
    insHint: "One tap, then your name and phone. We verify your benefits for free.",
    insLabel: "Insurance:",
    change: "Change",
    insOther: "Other private plan",
    insSelfPay: "Self-pay / no insurance",
    insNotSure: "Not sure",
    playVideo: "Play video",
    videoCaption: "A social skills group in session",
    topLine: "We accept Cigna, Aetna, Florida Blue and most major insurance. We check your benefits for free.",
    pauseVideo: "Pause video",
    insuranceLine: "We accept Cigna, Aetna, Florida Blue, United Healthcare, Humana, AvMed, Oscar Health and Anthem BCBS, and we verify your benefits for free. We do not accept Medicaid.",
    ledBy: "Founded and led by Kristel Arauz, BCBA, and Ana Jacome",
    name: "Your Name *",
    phone: "Phone *",
    email: "Email (optional)",
    insurance: "Insurance (optional)",
    childAge: "Child's Age (optional)",
    message: "Anything you'd like us to know? (optional)",
    google: "Rated 5.0 on Google Reviews",
    other: "Other",
    noIns: "No Insurance / Self-Pay",
    submit: "Request My Free Call",
    sending: "Sending...",
    formNote: "No obligation. We'll verify your insurance for free.",
    error: "Something went wrong and your request wasn't sent. Please try again or call us at",
    thanks: "Thank You!",
    thanksMsg: "We'll call you by the next business day to talk about your child's needs.",
    callNow: "Call Now:",
    settingsTitle: "Therapy Where Your Child Learns Best",
    settings: [
      { title: "At Home", desc: "Sessions in your home, where daily routines happen. Your child builds skills in a familiar place and you see the strategies firsthand." },
      { title: "At School", desc: "We work alongside your child's teachers so progress carries into the classroom, from behavior plans to IEP support." },
      { title: "In Our Kendall Clinic", desc: "Bright, organized play areas designed for children, with our team on site. " + ADDRESS + "." },
    ],
    clinicTitle: "Visit Our Kendall Clinic",
    clinicDesc: "Our clinic was designed with your child in mind: bright colors, organized play areas and a welcoming atmosphere where children feel comfortable from the moment they walk in.",
    hours: "Mon–Fri 9AM–6:30PM",
    alt: ["Build-A-Block Therapy lobby in Kendall, FL", "Build-A-Block Therapy front desk in Kendall, FL", "Build-A-Block ABA therapy room in Kendall, FL"],
    insuranceTitle: "We Accept Your Insurance",
    insuranceSub: "We verify your benefits for free and explain your coverage before anything starts.",
    insuranceMore: "+ Florida VPK, Step Up for Students, and more",
    foundersTitle: "Meet Our Founders",
    founders: [
      { name: "Kristel Arauz, MS, BCBA", role: "Co-Founder, Board Certified Behavior Analyst", desc: "Over 10 years of experience with children with developmental disabilities. Master's in Applied Behavior Analysis. Bilingual." },
      { name: "Ana Jacome, BS", role: "Co-Founder", desc: "Over 10 years of hands-on experience with children and teens on the autism spectrum, across clinic, home, community and school settings." },
    ],
    faqTitle: "Questions Parents Ask Us",
    rights: "All rights reserved.",
    fullSite: "Visit our full website",
  },
  es: {
    callBar: "Llame Ahora, Con Gusto le Atendemos:",
    badges: ["Más de 10 Años de Experiencia", "Certificación BCBA", "Equipo Bilingüe", "Aceptamos la Mayoría de Seguros"],
    formTitle: "¿Tiene Preguntas? Conversemos",
    formSub: "Una llamada gratuita y amable con nuestro equipo.",
    tour: "Me gustaría visitar la clínica",
    tourBtn: "Programe una Visita a la Clínica",
    quoteBy: "Sylvie B., reseña de Google, traducida del inglés",
    details: "Agregar un correo o un mensaje (opcional)",
    privacy: "Su información es privada y solo se usa para contactarle.",
    privacyLink: "Política de Privacidad",
    step1: "Paso 1 de 2",
    step2: "Paso 2 de 2",
    insQuestion: "\u00bfQu\u00e9 seguro tiene su hijo?",
    insHint: "Un toque, luego su nombre y tel\u00e9fono. Verificamos sus beneficios gratis.",
    insLabel: "Seguro:",
    change: "Cambiar",
    insOther: "Otro plan privado",
    insSelfPay: "Pago privado / sin seguro",
    insNotSure: "No estoy seguro",
    playVideo: "Reproducir video",
    videoCaption: "Un grupo de habilidades sociales en sesi\u00f3n",
    topLine: "Aceptamos Cigna, Aetna, Florida Blue y la mayor\u00eda de los seguros principales. Verificamos sus beneficios sin costo.",
    pauseVideo: "Pausar video",
    insuranceLine: "Aceptamos Cigna, Aetna, Florida Blue, United Healthcare, Humana, AvMed, Oscar Health y Anthem BCBS, y verificamos sus beneficios gratis. No aceptamos Medicaid.",
    ledBy: "Fundada y dirigida por Kristel Arauz, BCBA, y Ana Jacome",
    name: "Su Nombre *",
    phone: "Teléfono *",
    email: "Correo (opcional)",
    insurance: "Seguro (opcional)",
    childAge: "Edad del Niño (opcional)",
    message: "¿Algo que quiera contarnos? (opcional)",
    google: "Calificación 5.0 en Google",
    other: "Otro",
    noIns: "Sin Seguro / Pago Privado",
    submit: "Solicitar Mi Llamada Gratuita",
    sending: "Enviando...",
    formNote: "Sin compromiso. Verificamos su seguro gratis.",
    error: "Algo salió mal y su solicitud no se envió. Inténtelo de nuevo o llámenos al",
    thanks: "¡Gracias!",
    thanksMsg: "Le llamaremos a más tardar el siguiente día hábil para hablar de las necesidades de su hijo.",
    callNow: "Llame Ahora:",
    settingsTitle: "Terapia Donde Su Hijo Aprende Mejor",
    settings: [
      { title: "En Casa", desc: "Sesiones en su hogar, donde ocurren las rutinas diarias. Su hijo aprende en un lugar conocido y usted ve las estrategias de cerca." },
      { title: "En la Escuela", desc: "Trabajamos junto a los maestros de su hijo para que el progreso llegue al salón de clases, con planes de conducta y apoyo en el IEP." },
      { title: "En Nuestra Clínica de Kendall", desc: "Áreas de juego alegres y organizadas, diseñadas para niños, con nuestro equipo presente. " + ADDRESS + "." },
    ],
    clinicTitle: "Visite Nuestra Clínica en Kendall",
    clinicDesc: "Nuestra clínica fue diseñada pensando en su hijo: colores alegres, áreas de juego organizadas y un ambiente acogedor donde los niños se sienten cómodos desde que entran.",
    hours: "Lun–Vie 9AM–6:30PM",
    alt: ["Vestíbulo de Build-A-Block Therapy en Kendall, FL", "Recepción de Build-A-Block Therapy en Kendall, FL", "Sala de terapia ABA de Build-A-Block en Kendall, FL"],
    insuranceTitle: "Aceptamos Su Seguro",
    insuranceSub: "Verificamos sus beneficios gratis y le explicamos su cobertura antes de comenzar.",
    insuranceMore: "+ Florida VPK, Step Up for Students y más",
    foundersTitle: "Conozca a Nuestras Fundadoras",
    founders: [
      { name: "Kristel Arauz, MS, BCBA", role: "Cofundadora, Analista de Conducta Certificada", desc: "Más de 10 años de experiencia con niños con discapacidades del desarrollo. Maestría en Análisis de Conducta Aplicado. Bilingüe." },
      { name: "Ana Jacome, BS", role: "Cofundadora", desc: "Más de 10 años de experiencia directa con niños y adolescentes en el espectro autista, en clínica, hogar, comunidad y escuela." },
    ],
    faqTitle: "Preguntas Frecuentes de los Padres",
    rights: "Todos los derechos reservados.",
    fullSite: "Visite nuestro sitio web completo",
  },
};

// One full sentence from Sylvie's Google review, word for word (Spanish is a translation).
const pullQuote = {
  en: "This is our fourth ABA provider, and the difference in care we\u2019ve received from Build-a-Block is next level as they truly care for the child as a whole and the family as well.",
  es: "Este es nuestro cuarto proveedor de ABA, y la diferencia en la atenci\u00f3n que hemos recibido de Build-a-Block es de otro nivel, porque de verdad se preocupan por el ni\u00f1o en su totalidad y tambi\u00e9n por la familia.",
};

const inputClass =
  "w-full px-4 py-3.5 rounded-xl border border-blue-light/40 bg-warm-white text-dark placeholder:text-gray/50 text-sm";

export default function LandingPage({
  content,
  formId = "consultation",
  embedded = false,
}: {
  content: LandingContent;
  /** Id of the form wrapper. City pages pass their own so it never clashes with the page's regular form. */
  formId?: string;
  /** True when rendered inside a city page for ad visitors: the headline is not the page's h1. */
  embedded?: boolean;
}) {
  const Heading = embedded ? "h2" : "h1";
  const base = ui[content.lang];
  // City ad pages other than Kendall say "our clinic" and show the Miami postal address.
  const address = content.clinicGeneric ? ADDRESS.replace("Kendall, FL", "Miami, FL") : ADDRESS;
  const t = content.clinicGeneric
    ? {
        ...base,
        clinicTitle: "Visit Our Clinic",
        settings: base.settings.map((s, i) => (i === 2 ? { title: "In Our Clinic", desc: s.desc.replace(ADDRESS, address) } : s)),
        alt: base.alt.map((x) => x.replace("in Kendall, FL", "in Miami, FL")),
      }
    : base;
  const homeHref = content.lang === "es" ? "/es/" : "/";
  // Test layout: the quiz-first top. English pages only for now.
  const guided = Boolean(content.guide && content.concerns && content.lang === "en");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoPaused, setVideoPaused] = useState(false);
  // Insurance-first form: null until the parent taps an insurance.
  const [pickedIns, setPickedIns] = useState<string | null>(null);
  // Set by the "Schedule a Clinic Tour" button so the tour box is already ticked when they reach the form.
  const [wantsTour, setWantsTour] = useState(false);
  const insChoices = [...insurers, t.insOther, t.insSelfPay, t.insNotSure];
  // Load and start the clip only when it is actually on screen (a city page keeps this layout hidden for non-ad visitors).
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !content.heroVideo || v.offsetParent === null) return;
    v.src = content.heroVideo.src;
    v.play().catch(() => {});
  }, [content.heroVideo]);
  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setVideoPaused(false);
    } else {
      v.pause();
      setVideoPaused(true);
    }
  };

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
    setWantsTour(false);
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "conversion", { send_to: "AW-18074058844/TEv8CMe_spscENyAsapD", event_category: "lead", event_label: content.pageKey });
      window.gtag("event", "generate_lead", { event_category: "form", event_label: content.pageKey });
    }
  };

  // The Google reviews sit on a bold blue band, the one strong break in the page.
  const band: string = "reviews";
  const bandBg = "bg-gradient-to-br from-blue to-blue-dark";

  const sections: Record<LandingBlock, React.ReactNode> = {
    reviews: (
      <section key="reviews" className={`py-14 ${band === "reviews" ? bandBg : "bg-warm-white"}`}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className={`text-2xl md:text-3xl font-bold text-center mb-10 ${band === "reviews" ? "text-white" : "text-dark"}`}>{reviewText[content.lang].title}</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {googleReviews.map((r) => (
              <div key={r.name} className="bg-white rounded-2xl p-6 shadow-sm border border-blue-light/20 flex flex-col">
                <div className="flex gap-0.5 mb-3" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray text-sm leading-relaxed flex-1">&ldquo;{r[content.lang]}&rdquo;</p>
                <p className="font-bold text-dark mt-4">{r.name}</p>
                <p className="text-xs text-blue">{reviewText[content.lang].label}</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-8">
            <a href={GOOGLE_LISTING_URL} target="_blank" rel="noopener noreferrer" className={`text-sm font-semibold underline ${band === "reviews" ? "text-white" : "text-blue"}`}>
              {reviewText[content.lang].all}
            </a>
          </p>
        </div>
      </section>
    ),
    concerns: guided ? null : content.concerns ? (
      <section key="concerns" className="py-14 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-dark text-center mb-3 text-balance">{content.concerns.title}</h2>
          <p className="text-gray text-center max-w-2xl mx-auto mb-10">{content.concerns.sub}</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {content.concerns.items.map((c) => (
              <div key={c.worry} className="bg-white rounded-2xl p-6 shadow-sm border border-blue-light/20">
                <h3 className="font-bold text-dark text-lg mb-2">{c.worry}</h3>
                <p className="text-gray text-sm leading-relaxed">{c.help}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a href={`#${formId}`} className="btn-primary justify-center">{t.formTitle}</a>
          </div>
        </div>
      </section>
    ) : null,
    settings: (
      <section key="settings" className={`py-14 ${band === "settings" ? bandBg : "bg-warm-white"}`}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className={`text-2xl md:text-3xl font-bold text-center mb-10 ${band === "settings" ? "text-white" : "text-dark"}`}>{t.settingsTitle}</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {t.settings.map((s) => (
              <div key={s.title} className="bg-white rounded-2xl p-6 shadow-sm border border-blue-light/20">
                <h3 className="font-bold text-dark text-lg mb-2">{s.title}</h3>
                <p className="text-gray text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    ),
    steps: (
      <section key="steps" className="py-14 bg-cream">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-dark text-center mb-10">{content.stepsTitle}</h2>
          <ol className="space-y-4">
            {content.steps.map((s, i) => (
              <li key={s.title} className="bg-white rounded-2xl p-5 shadow-sm border border-blue-light/20 flex gap-4 items-start">
                <span className="w-9 h-9 shrink-0 rounded-full bg-blue text-white font-bold flex items-center justify-center">{i + 1}</span>
                <div>
                  <h3 className="font-bold text-dark mb-1">{s.title}</h3>
                  <p className="text-gray text-sm leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          {content.stepsNote && <p className="text-center text-dark font-semibold mt-8">{content.stepsNote}</p>}
          <div className="text-center mt-6">
            <a href={PHONE_HREF} className="btn-primary justify-center">{t.callNow} {PHONE}</a>
          </div>
        </div>
      </section>
    ),
    clinic: (
      <section key="clinic" className="py-14 bg-warm-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-[2fr_3fr] gap-10 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">{t.clinicTitle}</h2>
              <p className="text-gray leading-relaxed mb-4">{t.clinicDesc}</p>
              <p className="text-dark text-sm font-semibold">{address}</p>
              <p className="text-gray text-sm">{t.hours}</p>
              <a href={`#${formId}`} onClick={() => setWantsTour(true)} className="btn-outline justify-center mt-5">
                {t.tourBtn}
              </a>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {["/images/bab-lobby-web.jpg", "/images/bab-front-desk-web.jpg", "/images/therapy-room-web.jpg"].map((src, i) => (
                <div key={src} className="aspect-square lg:aspect-[5/4] rounded-2xl overflow-hidden shadow-md ring-4 ring-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={t.alt[i]} className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    ),
    insurance: (
      <section key="insurance" className="py-14 bg-cream">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-dark mb-3">{t.insuranceTitle}</h2>
          <p className="text-gray mb-8">{t.insuranceSub}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {insuranceLogos.map((p) => (
              <div key={p.name} className="bg-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2 shadow-sm border border-blue-light/20 min-h-[80px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.logo} alt={p.name} className="h-7 w-auto object-contain max-w-[100px]" loading="lazy" />
                <span className="text-[10px] font-semibold text-gray">{p.name}</span>
              </div>
            ))}
          </div>
          <p className="text-gray text-sm">{t.insuranceMore}</p>
        </div>
      </section>
    ),
    founders: (
      <section key="founders" className="py-14 bg-warm-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-dark text-center mb-10">{t.foundersTitle}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {t.founders.map((f, i) => (
              <div key={f.name} className="bg-white rounded-2xl p-6 shadow-sm border border-blue-light/20 flex gap-4 items-start">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={i === 0 ? "/images/kristel-arauz.jpg" : "/images/ana-jacome.jpg"}
                  alt={f.name}
                  className="w-20 h-20 rounded-2xl object-cover shadow-sm shrink-0"
                  loading="lazy"
                />
                <div>
                  <h3 className="font-bold text-dark">{f.name}</h3>
                  <p className="text-blue text-xs font-semibold mb-2">{f.role}</p>
                  <p className="text-gray text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    ),
    faq: (
      <section key="faq" className="py-14 bg-cream">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-dark text-center mb-10">{t.faqTitle}</h2>
          <div className="space-y-3">
            {content.faqs.map((f) => (
              <details key={f.q} className="bg-white rounded-2xl shadow-sm border border-blue-light/20 group">
                <summary className="cursor-pointer list-none p-5 font-bold text-dark flex justify-between items-center gap-4">
                  {f.q}
                  <span className="text-blue text-xl leading-none group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="px-5 pb-5 text-gray text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    ),
  };

  const formCard = (
            <div id={formId} className="lg:sticky lg:top-20 scroll-mt-16">
              <div className="bg-white rounded-3xl shadow-xl border border-blue-light/20 overflow-hidden">
                <div className="bg-gradient-to-r from-blue to-blue-dark p-6 text-center">
                  <h2 className="text-xl font-bold text-white">{t.formTitle}</h2>
                  <p className="text-white/90 text-sm mt-1 font-semibold text-balance">{t.formSub}</p>
                </div>

                <div className="p-6">
                  {status === "success" ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-dark mb-2">{t.thanks}</h3>
                      <p className="text-gray text-sm mb-4">{t.thanksMsg}</p>
                      <a href={PHONE_HREF} className="btn-primary justify-center w-full">
                        {t.callNow} {PHONE}
                      </a>
                    </div>
                  ) : content.insuranceFirst && pickedIns === null ? (
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-orange mb-2">{t.step1}</p>
                      <p className="font-bold text-dark mb-4">{t.insQuestion}</p>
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
                      <p className="text-xs text-gray mt-4">{t.insHint}</p>
                    </div>
                  ) : (
                    <form
                      name="lp-lead"
                      method="POST"
                      data-netlify="true"
                      netlify-honeypot="bot-field"
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      <input type="hidden" name="form-name" value="lp-lead" />
                      <input type="hidden" name="page" value={content.pageKey} />
                      <p className="hidden"><label>Don&apos;t fill this out: <input name="bot-field" /></label></p>

                      {content.insuranceFirst && (
                        <p className="text-sm text-gray">
                          <span className="text-xs font-bold uppercase tracking-wider text-orange block mb-1">{t.step2}</span>
                          {t.insLabel} <span className="font-semibold text-dark">{pickedIns}</span>{" "}
                          <button type="button" onClick={() => setPickedIns(null)} className="text-blue underline">{t.change}</button>
                          <input type="hidden" name="insurance" value={pickedIns ?? ""} />
                        </p>
                      )}

                      <input name="parentName" type="text" required placeholder={t.name} aria-label={t.name} className={inputClass} />
                      <input name="phone" type="tel" required placeholder={t.phone} aria-label={t.phone} className={inputClass} />
                      <input name="childAge" type="text" placeholder={t.childAge} aria-label={t.childAge} className={inputClass} />
                      <BestTimeSelect lang={content.lang} className={inputClass} />
                      {!content.insuranceFirst && (
                        <select name="insurance" aria-label={t.insurance} className={inputClass} defaultValue="">
                      <option value="">{t.insurance}</option>
                      {insurers.map((ins) => (
                        <option key={ins} value={ins}>{ins}</option>
                      ))}
                      <option value="Other">{t.other}</option>
                      <option value="No Insurance / Self-Pay">{t.noIns}</option>
                      <option value="Not sure">{t.insNotSure}</option>
                    </select>
                      )}

                      <label className="flex items-center gap-3 text-sm text-dark font-medium cursor-pointer">
                        <input id={`${formId}-tour`} name="tour" type="checkbox" value="Yes" checked={wantsTour} onChange={(e) => setWantsTour(e.target.checked)} className="w-5 h-5 rounded border-blue-light accent-[#F16624]" />
                        {t.tour}
                      </label>

                      <details className="group">
                        <summary className="cursor-pointer list-none text-sm font-semibold text-blue flex items-center gap-2">
                          <span className="text-lg leading-none group-open:rotate-45 transition-transform">+</span>
                          {t.details}
                        </summary>
                        <div className="space-y-4 mt-4">
                          <input name="email" type="email" placeholder={t.email} aria-label={t.email} className={inputClass} />
                          <textarea name="message" rows={2} placeholder={t.message} aria-label={t.message} className={inputClass + " resize-none"} />
                        </div>
                      </details>

                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="btn-primary w-full justify-center text-lg !py-4 disabled:opacity-60"
                      >
                        {status === "sending" ? t.sending : t.submit}
                      </button>

                      {status === "error" && (
                        <p className="text-red-600 text-sm text-center">
                          {t.error}{" "}
                          <a href={PHONE_HREF} className="font-bold underline">{PHONE}</a>.
                        </p>
                      )}

                      <p className="text-center text-xs text-gray">
                        {t.formNote} {t.privacy}{" "}
                        <a href="/privacy/" className="underline">{t.privacyLink}</a>
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
  );

  // Experimental header: a muted, looping clip of a real group session.
  // Phones: the clip fills the header behind the headline. Desktop: it sits in a frame between the text and the form.
  const videoHero = content.heroVideo ? (
    <section className="bg-gradient-to-br from-warm-white via-blue-lightest to-cream pt-5 lg:py-16">
      <div className="max-w-6xl mx-auto lg:px-6">
        <div className="grid lg:grid-cols-[5fr_3fr_4fr] lg:gap-8 lg:items-center">
          {/* Phones: logo, then the clip in its own frame with nothing on it, then the words. */}
          <a href={homeHref} aria-label={t.fullSite} className="lg:hidden row-start-1 px-6 mb-4 inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Build-A-Block Therapy" className="h-14" />
          </a>

          {/* Phones: the words that confirm "you are in the right place" come before the clip. */}
          <div className="lg:hidden row-start-2 px-6 pb-5">
            <div className="flex">
              <div className="inline-flex items-center gap-2 bg-orange/10 text-orange rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-3">
                <span className="w-1.5 h-1.5 bg-orange rounded-full animate-pulse" />
                {content.hero.badge}
              </div>
            </div>
            <Heading className="text-3xl sm:text-4xl font-bold text-dark leading-[1.15] mb-3 text-balance">
              {content.hero.h1Before}
              <span className="text-blue">{content.hero.h1Highlight}</span>
              {content.hero.h1After}
            </Heading>
            <p className="text-dark text-[15px] font-semibold leading-snug text-pretty">{content.topLine ?? t.topLine}</p>
          </div>

          <figure data-track-section="Hero video" className="row-start-3 mx-6 lg:row-start-1 lg:col-start-2 lg:mx-0">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-xl ring-4 ring-white lg:aspect-[9/16] lg:rounded-[2rem] lg:shadow-2xl lg:ring-8 lg:rotate-1">
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover"
              poster={content.heroVideo.poster}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={videoPaused ? t.playVideo : t.pauseVideo}
              className="absolute z-20 top-3 right-3 w-9 h-9 rounded-full bg-dark/60 text-white text-xs font-bold flex items-center justify-center"
            >
              {videoPaused ? "▶" : "❚❚"}
            </button>
          </div>
          <figcaption className="text-xs text-gray text-center mt-2 lg:mt-4">{t.videoCaption}</figcaption>
          </figure>

          <div className="row-start-4 px-6 pt-6 pb-8 lg:row-start-1 lg:col-start-1 lg:p-0">
            <a href={homeHref} aria-label={t.fullSite} className="hidden lg:inline-block mb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="Build-A-Block Therapy" className="h-20" />
            </a>

            <div className="hidden lg:flex">
              <div className="inline-flex items-center gap-2 bg-orange/10 text-orange rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-4">
                <span className="w-1.5 h-1.5 bg-orange rounded-full animate-pulse" />
                {content.hero.badge}
              </div>
            </div>

            <Heading className="hidden lg:block text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-dark leading-[1.15] mb-4 text-balance">
              {content.hero.h1Before}
              <span className="text-blue">{content.hero.h1Highlight}</span>
              {content.hero.h1After}
            </Heading>

            <p className="text-gray text-base lg:text-lg leading-relaxed mb-6 text-pretty">{content.hero.sub}</p>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 mb-5">
              <a href={PHONE_HREF} className="btn-primary justify-center">
                {t.callNow} {PHONE}
              </a>
              <a href={`#${formId}`} className="lg:hidden btn-outline justify-center">
                {t.formTitle}
              </a>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-gray font-medium">{t.google}</span>
            </div>

            <figure className="mt-5 border-l-4 border-orange pl-4">
              <blockquote className="text-dark font-semibold leading-snug">&ldquo;{pullQuote[content.lang]}&rdquo;</blockquote>
              <figcaption className="text-xs text-gray mt-1.5">{t.quoteBy}</figcaption>
            </figure>

            <p className="hidden lg:block text-dark text-sm leading-relaxed mt-5 bg-white/70 border border-blue-light/30 rounded-2xl px-4 py-3">{t.insuranceLine}</p>
          </div>

          <div className="row-start-5 lg:col-start-3 lg:row-start-1 px-6 pb-8 lg:p-0">
            <p className="lg:hidden text-dark text-sm leading-relaxed mb-5 bg-white border border-blue-light/30 rounded-2xl px-4 py-3">{t.insuranceLine}</p>
            {formCard}
          </div>
        </div>
      </div>
    </section>
  ) : null;


  return (
    <div className="min-h-screen bg-warm-white pb-20 md:pb-0" lang={content.lang}>
      <MobileCtaBar lang={content.lang} pageKey={content.pageKey} formId={formId} />
      {/* Sticky top bar */}
      <div className="bg-blue text-white py-3 px-4 text-center text-sm font-semibold sticky top-0 z-50">
        <a href={PHONE_HREF} className="hover:underline">
          {t.callBar} <span className="whitespace-nowrap">{PHONE}</span>
        </a>
      </div>

      {/* Hero */}
      {guided ? (
        <GuidedHero
          content={content}
          settings={t.settings}
          founders={t.founders}
          hours={t.hours}
          address={address}
          homeHref={homeHref}
          google={t.google}
          quote={pullQuote[content.lang]}
          quoteBy={t.quoteBy}
          status={status}
          onSubmit={handleSubmit}
        />
      ) : content.heroVideo ? (
        videoHero
      ) : (
        <section className="bg-gradient-to-br from-warm-white via-blue-lightest to-cream py-10 md:py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-10 items-start">
              <div>
                <a href={homeHref} aria-label={t.fullSite} className="inline-block">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo.svg" alt="Build-A-Block Therapy" className="h-14 mb-6" />
                </a>

                <div className="inline-flex items-center gap-2 bg-orange/10 text-orange rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-5">
                  <span className="w-1.5 h-1.5 bg-orange rounded-full animate-pulse" />
                  {content.hero.badge}
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-dark leading-[1.15] mb-5 text-balance">
                  {content.hero.h1Before}
                  <span className="text-blue">{content.hero.h1Highlight}</span>
                  {content.hero.h1After}
                </h1>

                <p className="text-gray text-lg leading-relaxed mb-6">{content.hero.sub}</p>

                <HeroCta lang={content.lang} pageKey={content.pageKey} />

                <p className="text-dark text-sm leading-relaxed mb-5 bg-white/70 border border-blue-light/30 rounded-2xl px-4 py-3">{t.insuranceLine}</p>

                <div className="flex items-center gap-3 mb-5">
                  <div className="flex -space-x-2 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/kristel-arauz.jpg" alt="" className="w-10 h-10 rounded-full object-cover ring-2 ring-white" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/ana-jacome.jpg" alt="" className="w-10 h-10 rounded-full object-cover ring-2 ring-white" />
                  </div>
                  <span className="text-sm text-gray font-medium">{t.ledBy}</span>
                </div>

                <div className="flex items-center gap-2 mb-5">
                  <div className="flex" aria-hidden="true">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm text-gray font-medium">{t.google}</span>
                </div>

                <div className="flex flex-wrap gap-3">
                  {t.badges.map((label) => (
                    <div key={label} className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-blue-light/20">
                      <svg className="w-4 h-4 text-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-xs font-semibold text-dark">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {formCard}
            </div>
          </div>
        </section>
      )}

      {content.blocks.map((b) => sections[b])}

      {/* The quiz-first layout has no form at the top, so the full form sits here for the "Request a Call" buttons. */}
      {guided && (
        <section className="py-14 bg-cream">
          <div className="max-w-md mx-auto px-6">{formCard}</div>
        </section>
      )}

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-blue to-blue-dark py-14">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{content.finalTitle}</h2>
          <p className="text-white/70 text-lg mb-8">{content.finalSub}</p>
          <a href={PHONE_HREF} className="btn-primary text-xl !py-5 !px-10">{PHONE}</a>
          <p className="text-white/50 text-sm mt-4">
            {address} &bull; {t.hours}
          </p>
          <p className="mt-6">
            <a href={homeHref} className="text-white/80 text-sm underline hover:text-white">
              {t.fullSite}
            </a>
          </p>
        </div>
      </section>

      <div className="bg-dark py-6 px-6 text-center">
        <p className="text-white/30 text-xs">
          &copy; {new Date().getFullYear()} Build-A-Block Children Therapy Solutions Inc. {t.rights}
        </p>
      </div>
    </div>
  );
}
