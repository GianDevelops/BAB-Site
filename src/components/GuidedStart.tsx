"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { googleReviews } from "@/lib/googleReviews";

const PHONE_HREF = "tel:+13057412218";
const PHONE = "(305) 741-2218";

const plans = [
  { name: "Cigna", logo: "/images/insurance/cigna.png" },
  { name: "Aetna", logo: "/images/insurance/aetna.png" },
  { name: "Florida Blue", logo: "/images/insurance/floridablue.png" },
  { name: "United Healthcare", logo: "/images/insurance/uhc.png" },
  { name: "Humana", logo: "/images/insurance/humana.png" },
  { name: "AvMed", logo: "/images/insurance/avmed.png" },
  { name: "Oscar Health", logo: "/images/insurance/oscar.png" },
  { name: "Anthem BCBS", logo: "/images/insurance/anthem.png" },
];
const morePlans = ["Florida VPK", "Step Up for Students"];
const OTHER = "Other plan";
const NOT_SURE = "Not sure";
const SELF_PAY = "No insurance / self-pay";

const ages = [
  {
    label: "Under 3",
    answer:
      "Yes, we work with children as young as 18 months. A Board Certified Behavior Analyst gets to know your child and builds a plan around their strengths, needs and goals.",
  },
  {
    label: "3 to 5",
    answer:
      "A Board Certified Behavior Analyst gets to know your child and builds a plan around their strengths, needs and goals, with parent support along the way.",
  },
  {
    label: "6 to 12",
    answer:
      "We work with school-age children at home, at school and in our clinic. When it helps, we work alongside your child’s teachers so the same plan follows them into the classroom.",
  },
  {
    label: "13 to 18",
    answer:
      "Yes, we work with teens up to 18. The plan is built around your teen’s strengths, needs and goals, and what matters most to your family right now.",
  },
];

const blockColors = ["bg-blue", "bg-orange", "bg-yellow", "bg-blue-dark"];
const blockText = ["text-white", "text-white", "text-dark", "text-white"];

/** Anonymous progress signal: only which step was reached, never what was picked. */
function track(step: string, pageKey: string) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "guide_step", { event_category: "landing", event_label: step, page_key: pageKey });
  }
}

function insuranceAnswer(ins: string) {
  if (ins === OTHER)
    return "We accept most major insurance plans. Tell us yours on a quick call and we will check your benefits for free. We do not accept Medicaid.";
  if (ins === NOT_SURE) return "No problem. We check your benefits for free and explain what your plan covers before anything starts.";
  if (ins === SELF_PAY) return "We can talk through self-pay on a free, no-obligation call.";
  return `Yes, we accept ${ins}. We verify your benefits for free and explain your coverage before anything starts.`;
}

const Check = () => (
  <svg className="w-4 h-4 text-blue shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

const Stars = () => (
  <div className="flex gap-0.5" aria-hidden="true">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-4 h-4 text-yellow" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
      </svg>
    ))}
  </div>
);

/** The small card that rides along with each answer: a piece of what the rest of the page says. */
function Tidbit({ label, children }: { label: string; children: ReactNode }) {
  return (
    <aside className="guide-in-late bg-white rounded-2xl p-5 shadow-sm border border-blue-light/20">
      <p className="text-[11px] font-bold uppercase tracking-wider text-orange mb-3">{label}</p>
      {children}
    </aside>
  );
}

type Picks = { worry: number | null; age: number | null; where: number | null; ins: string | null };
type StepKey = keyof Picks;

/**
 * A short tap-through guide that replaces the "hardest part of your day" section on an ad page.
 * Four taps (what is hard, age, where, insurance), each one answered on the spot with a related
 * piece of the page beside it, ending in a short "what getting started looks like" summary and a
 * two-field form. Nothing is required and the rest of the page stays below it.
 */
export default function GuidedStart({
  pageKey,
  concerns,
  settings,
  steps,
  founders,
  clinicTitle,
  address,
  hours,
  photoAlt,
  status,
  onSubmit,
}: {
  pageKey: string;
  concerns: { title: string; sub: string; items: { worry: string; help: string }[] };
  settings: { title: string; desc: string }[];
  steps: { title: string; desc: string }[];
  founders: { name: string; role: string; desc: string }[];
  clinicTitle: string;
  address: string;
  hours: string;
  photoAlt: string[];
  status: "idle" | "sending" | "success" | "error";
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}) {
  const [picks, setPicks] = useState<Picks>({ worry: null, age: null, where: null, ins: null });
  // Which step was just answered, so the page can glide down to its answer.
  const [justPicked, setJustPicked] = useState<{ step: StepKey; n: number } | null>(null);
  const answerRefs = useRef<Partial<Record<StepKey, HTMLDivElement | null>>>({});
  const [editing, setEditing] = useState<StepKey | null>(null);

  const whereOptions = [...settings.map((s) => s.title), "Not sure yet"];
  const whereAnswer = (i: number) =>
    i < settings.length ? settings[i].desc : "That is okay. Many families combine settings, and we help you decide what fits your child.";

  const pick = <K extends StepKey>(step: K, value: Picks[K]) => {
    setPicks((p) => ({ ...p, [step]: value }));
    setEditing(null);
    setJustPicked((p) => ({ step, n: (p?.n ?? 0) + 1 }));
    track(`${["worry", "age", "where", "ins"].indexOf(step) + 1}_answered`, pageKey);
  };

  useEffect(() => {
    if (!justPicked) return;
    const el = answerRefs.current[justPicked.step];
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Wait for the options to fold away so the scroll lands in the right place.
    const id = window.setTimeout(() => el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }), 60);
    return () => window.clearTimeout(id);
  }, [justPicked]);

  const answered = [picks.worry !== null, picks.age !== null, picks.where !== null, picks.ins !== null];
  const done = answered.every(Boolean);
  const doneCount = answered.filter(Boolean).length;

  useEffect(() => {
    if (done) track("result_shown", pageKey);
  }, [done, pageKey]);

  const acceptedPlan = picks.ins !== null && ![OTHER, NOT_SURE, SELF_PAY].includes(picks.ins);
  const worryText = picks.worry !== null ? concerns.items[picks.worry].worry.replace(/[“”]/g, "") : "";
  const summary =
    done && picks.where !== null && picks.age !== null
      ? `From the page guide. Hardest right now: ${worryText} Age: ${ages[picks.age].label}. Setting: ${whereOptions[picks.where]}.`
      : "";

  const optionClass =
    "w-full text-left rounded-2xl border border-blue-light/50 bg-white px-4 py-3.5 text-[15px] font-semibold text-dark shadow-sm active:scale-[0.99] hover:border-blue hover:bg-blue-lightest transition";

  // One step: the question with its options until answered, then the pick, the answer and a tidbit beside it.
  const renderStep = (
    index: number,
    step: StepKey,
    question: string,
    options: ReactNode,
    pickedLabel: string,
    answer: string,
    tidbit: ReactNode
  ) => {
    const isAnswered = answered[index] && editing !== step;
    const visible = index === 0 || answered[index - 1];
    if (!visible) return null;
    return (
      <div key={step} className="guide-in">
        <div className="flex items-center gap-3 mb-4">
          <span
            className={`w-9 h-9 shrink-0 rounded-xl font-bold flex items-center justify-center shadow-sm ${blockColors[index]} ${blockText[index]}`}
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-dark leading-tight text-balance">{question}</h3>
        </div>

        {!isAnswered ? (
          options
        ) : (
          <div
            ref={(el) => {
              answerRefs.current[step] = el;
            }}
            className="scroll-mt-[52px] grid lg:grid-cols-[3fr_2fr] gap-4 lg:gap-8 items-start"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-blue text-white text-sm font-semibold px-4 py-2">
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {pickedLabel}
                </span>
                <button type="button" onClick={() => setEditing(step)} className="text-sm text-blue underline shrink-0">
                  Change
                </button>
              </div>
              <div className="guide-in bg-white rounded-2xl p-5 shadow-sm border-l-4 border-orange">
                <p className="text-dark leading-relaxed">{answer}</p>
              </div>
            </div>
            {tidbit}
          </div>
        )}
      </div>
    );
  };

  const review = googleReviews[1];

  return (
    <section className="py-14 bg-cream" data-track-section="Guided start">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-8">
          <p className="inline-flex items-center gap-2 bg-orange/10 text-orange rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-4">
            4 quick taps. No typing.
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-dark mb-3 text-balance">See How We Can Help Your Family</h2>
          <p className="text-gray max-w-2xl mx-auto">Tell us a little about your child and get answers as you go.</p>
          <div className="flex items-center justify-center gap-2 mt-5" role="img" aria-label={`${doneCount} of 4 answered`}>
            {blockColors.map((c, i) => (
              <span
                key={c}
                className={`h-3 w-10 rounded-md transition-colors duration-500 ${answered[i] ? c : "bg-blue-light/30"}`}
              />
            ))}
          </div>
        </div>

        <div className="space-y-10">
          {renderStep(
            0,
            "worry",
            concerns.title,
            <div className="grid md:grid-cols-2 gap-3">
              {concerns.items.map((c, i) => (
                <button key={c.worry} type="button" onClick={() => pick("worry", i)} className={optionClass}>
                  {c.worry}
                </button>
              ))}
            </div>,
            worryText,
            picks.worry !== null ? concerns.items[picks.worry].help : "",
            <Tidbit label="Parents say">
              <Stars />
              <p className="text-gray text-sm leading-relaxed mt-3">&ldquo;{review.en}&rdquo;</p>
              <p className="font-bold text-dark text-sm mt-3">{review.name}</p>
              <p className="text-xs text-blue">Google review</p>
            </Tidbit>
          )}

          {renderStep(
            1,
            "age",
            "How Old Is Your Child?",
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {ages.map((a, i) => (
                <button key={a.label} type="button" onClick={() => pick("age", i)} className={optionClass + " text-center"}>
                  {a.label}
                </button>
              ))}
            </div>,
            picks.age !== null ? ages[picks.age].label : "",
            picks.age !== null ? ages[picks.age].answer : "",
            <Tidbit label="Your child&rsquo;s team">
              <ul className="space-y-3">
                <li className="flex gap-3 items-start">
                  <span className="w-3 h-3 mt-1.5 rounded-[4px] bg-blue shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-dark text-sm leading-tight">A Board Certified Behavior Analyst (BCBA)</p>
                    <p className="text-gray text-sm leading-relaxed">Gets to know your child, builds the plan and oversees it.</p>
                  </div>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="w-3 h-3 mt-1.5 rounded-[4px] bg-orange shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-dark text-sm leading-tight">A therapist, one-on-one</p>
                    <p className="text-gray text-sm leading-relaxed">Works with your child in every session.</p>
                  </div>
                </li>
              </ul>
              <p className="text-dark text-sm font-semibold mt-3">We match both to your child when you start.</p>
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-blue-light/30">
                <div className="flex -space-x-2 shrink-0">
                  {founders.map((f, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={f.name}
                      src={i === 0 ? "/images/kristel-arauz.jpg" : "/images/ana-jacome.jpg"}
                      alt=""
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-white"
                      loading="lazy"
                    />
                  ))}
                </div>
                <p className="text-xs text-gray leading-snug">Founded and led by Kristel Arauz, BCBA, and Ana Jacome</p>
              </div>
            </Tidbit>
          )}

          {renderStep(
            2,
            "where",
            "Where Would Therapy Fit Your Family Best?",
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {whereOptions.map((w, i) => (
                <button key={w} type="button" onClick={() => pick("where", i)} className={optionClass + " text-center"}>
                  {w}
                </button>
              ))}
            </div>,
            picks.where !== null ? whereOptions[picks.where] : "",
            picks.where !== null ? whereAnswer(picks.where) : "",
            <Tidbit label="A look inside">
              <div className="grid grid-cols-3 gap-2">
                {["/images/bab-lobby-web.jpg", "/images/bab-front-desk-web.jpg", "/images/therapy-room-web.jpg"].map((src, i) => (
                  <div key={src} className="aspect-square rounded-xl overflow-hidden shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={photoAlt[i]} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                ))}
              </div>
              <p className="font-bold text-dark text-sm mt-3">{clinicTitle}</p>
              <p className="text-gray text-xs">{address}</p>
              <p className="text-gray text-xs">{hours}</p>
            </Tidbit>
          )}

          {renderStep(
            3,
            "ins",
            "What Insurance Does Your Child Have?",
            <div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {plans.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => pick("ins", p.name)}
                    className={optionClass + " flex flex-col items-center justify-center gap-1.5 min-h-[76px] !px-2"}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.logo} alt="" className="h-7 w-auto object-contain max-w-[100px]" loading="lazy" />
                    <span className="text-[11px] font-semibold text-gray">{p.name}</span>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {[...morePlans, OTHER, NOT_SURE, SELF_PAY].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => pick("ins", p)}
                    className="rounded-full border border-blue-light/60 bg-white px-4 py-2.5 text-sm font-semibold text-dark hover:border-blue hover:bg-blue-lightest"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>,
            picks.ins ?? "",
            picks.ins !== null ? insuranceAnswer(picks.ins) : "",
            <Tidbit label="Good to know">
              <ul className="space-y-2 text-sm text-dark font-semibold">
                <li className="flex gap-2"><Check />No wait list</li>
                <li className="flex gap-2"><Check />We check your benefits for free</li>
                <li className="flex gap-2"><Check />Bilingual team, English and Spanish</li>
                <li className="flex gap-2"><Check />A real person answers the phone, {hours}</li>
              </ul>
            </Tidbit>
          )}

          {done && (
            <div className="guide-in bg-white rounded-3xl shadow-xl border border-blue-light/20 overflow-hidden">
              <div className="bg-gradient-to-r from-blue to-blue-dark p-6 text-center">
                <h3 className="text-xl md:text-2xl font-bold text-white text-balance">Here Is What Getting Started Looks Like for You</h3>
              </div>
              <div className="p-6 grid lg:grid-cols-[3fr_2fr] gap-8 items-start">
                <ol className="space-y-4">
                  {steps.map((s, i) => (
                    <li key={s.title} className="flex gap-3 items-start">
                      <span
                        className={`w-8 h-8 shrink-0 rounded-xl font-bold flex items-center justify-center ${blockColors[i % 4]} ${blockText[i % 4]}`}
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-bold text-dark">{i === 1 && acceptedPlan ? `We verify your ${picks.ins} benefits` : s.title}</p>
                        <p className="text-gray text-sm leading-relaxed">{s.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="bg-cream rounded-2xl p-5">
                  {status === "success" ? (
                    <div className="text-center py-4">
                      <p className="text-xl font-bold text-dark mb-2">Thank You!</p>
                      <p className="text-gray text-sm mb-4">We&apos;ll call you by the next business day to talk about your child&apos;s needs.</p>
                      <a href={PHONE_HREF} className="btn-primary justify-center w-full">Call Now: {PHONE}</a>
                    </div>
                  ) : (
                    <form name="lp-lead" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} className="space-y-3">
                      <p className="font-bold text-dark text-lg leading-tight">Ready to talk it through?</p>
                      <p className="text-gray text-sm">A free, friendly call with our team. No wait list.</p>
                      <input type="hidden" name="form-name" value="lp-lead" />
                      <input type="hidden" name="page" value={`${pageKey}_guide`} />
                      <input type="hidden" name="childAge" value={picks.age !== null ? ages[picks.age].label : ""} />
                      <input type="hidden" name="insurance" value={picks.ins ?? ""} />
                      <input type="hidden" name="message" value={summary} />
                      <p className="hidden"><label>Don&apos;t fill this out: <input name="bot-field" /></label></p>
                      <input
                        name="parentName"
                        type="text"
                        required
                        placeholder="Your Name *"
                        aria-label="Your Name"
                        className="w-full px-4 py-3.5 rounded-xl border border-blue-light/40 bg-white text-dark placeholder:text-gray/50 text-sm"
                      />
                      <input
                        name="phone"
                        type="tel"
                        required
                        placeholder="Phone *"
                        aria-label="Phone"
                        className="w-full px-4 py-3.5 rounded-xl border border-blue-light/40 bg-white text-dark placeholder:text-gray/50 text-sm"
                      />
                      <button type="submit" disabled={status === "sending"} className="btn-primary w-full justify-center text-lg !py-4 disabled:opacity-60">
                        {status === "sending" ? "Sending..." : "Request My Free Call"}
                      </button>
                      {status === "error" && (
                        <p className="text-red-600 text-sm text-center">
                          Something went wrong and your request wasn&apos;t sent. Please try again or call us at{" "}
                          <a href={PHONE_HREF} className="font-bold underline">{PHONE}</a>.
                        </p>
                      )}
                      <a href={PHONE_HREF} className="btn-outline w-full justify-center !px-4 whitespace-nowrap">Or Call {PHONE}</a>
                      <p className="text-center text-xs text-gray">
                        No obligation. Your information stays private and is only used to contact you.{" "}
                        <a href="/privacy/" className="underline">Privacy Policy</a>
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
