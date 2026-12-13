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

/**
 * A short, plain "what may be going on" note for each worry, in the same order as the page's
 * concerns list. Draft wording, to be reviewed by the clinical team before this goes live.
 */
const worryWhy = [
  "The first weeks after a diagnosis bring a lot of new words and a lot of waiting. You do not need to have it all figured out before you call.",
  "Children often communicate long before they talk: pulling your hand, pointing, making sounds. Those are the starting points we build on.",
  "A tantrum is often a child’s way of saying something they cannot say yet: I want that, I need a break, this is too much.",
  "Getting dressed or sitting down for a meal is really many small steps in a row. When one step is hard, the whole routine can fall apart.",
  "Playing with other children takes skills most of us never think about: joining in, waiting, taking turns, and coping when the game changes.",
  "School asks a lot at once: sitting, listening, switching activities and being around many children. There is usually a reason behind what the school is seeing.",
];

/**
 * One small thing a parent can try at home for each worry, same order as the concerns list.
 * DRAFT wording: the BCBAs are to verify every tip before this goes live.
 */
const worryTry = [
  "Start a note on your phone. Write down what your child enjoys, what is hard, and questions as they come up. It makes the first call much easier.",
  "Name what your child is reaching for in one word, like \u201Cjuice\u201D or \u201Cball,\u201D as you hand it over. Short, clear words, many times a day.",
  "When things are calm, jot down what happened right before the last few tantrums. A pattern such as hungry, tired or hearing \u201Cno\u201D often shows up.",
  "Pick one routine and one small step, such as pulling up socks. Do the rest yourself, let your child finish that one step, and cheer for it.",
  "Play a quick turn-taking game together, like rolling a ball back and forth, and say \u201Cmy turn\u201D and \u201Cyour turn\u201D as you go.",
  "Ask the teacher when the hard moments usually happen: which activity and what time of day. Details like that help everyone find the reason.",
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

const Check = ({ className = "w-4 h-4 text-blue shrink-0 mt-0.5" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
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

/** One small line drawing per worry. `live` turns on its looping motion (used in the open answer). */
function WorryIcon({ index, live = false, className = "w-6 h-6" }: { index: number; live?: boolean; className?: string }) {
  const a = (name: string) => (live ? name : undefined);
  const common = { className: `gi ${className}`, viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 3.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (index) {
    case 0: // compass: finding where to start
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="17" />
          <path className={a("gi-sway")} d="M24 12l4.5 12L24 36l-4.5-12z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 1: // speech bubble: first words
      return (
        <svg {...common}>
          <path d="M9 10h30a4 4 0 014 4v15a4 4 0 01-4 4H23l-9 8v-8H9a4 4 0 01-4-4V14a4 4 0 014-4z" />
          {[16, 24, 32].map((x, i) => (
            <circle key={x} className={a("gi-blink")} style={live ? { animationDelay: `${i * 0.25}s` } : undefined} cx={x} cy="21.5" r="2.4" fill="currentColor" stroke="none" />
          ))}
        </svg>
      );
    case 2: // cloud with the sun coming out: big feelings
      return (
        <svg {...common}>
          <g className={a("gi-peek")}>
            <circle cx="33" cy="15" r="6" />
          </g>
          <path d="M14 37a8 8 0 01.6-16A11 11 0 0136 23.5 6.8 6.8 0 0135 37z" fill="none" />
        </svg>
      );
    case 3: // clock: daily routines
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="17" />
          <path className={a("gi-hand")} d="M24 24V13" />
          <path d="M24 24h7" />
        </svg>
      );
    case 4: // two friends
      return (
        <svg {...common}>
          <g className={a("gi-hop")}>
            <circle cx="16" cy="17" r="5.5" />
            <path d="M6 39a10 10 0 0120 0" />
          </g>
          <g className={a("gi-hop")} style={live ? { animationDelay: "0.45s" } : undefined}>
            <circle cx="33" cy="17" r="5.5" />
            <path d="M23 39a10 10 0 0120 0" />
          </g>
        </svg>
      );
    default: // open book: school
      return (
        <svg {...common}>
          <g className={a("gi-bob")}>
            <path d="M24 14c-5-3.5-11.500-3.800-17-2v24c5.500-1.800 12-1.500 17 2 5-3.500 11.500-3.800 17-2V12c-5.500-1.800-12-1.500-17 2z" />
            <path d="M24 14v24" />
          </g>
        </svg>
      );
  }
}

/** The small card that rides along with each answer: a piece of what the rest of the page says. */
function Tidbit({ label, children }: { label: string; children: ReactNode }) {
  return (
    <aside className="guide-in-late bg-white rounded-2xl p-5 shadow-sm border border-blue-light/20">
      <p className="text-[11px] font-bold uppercase tracking-wider text-orange mb-3">{label}</p>
      {children}
    </aside>
  );
}

type Picks = { age: number | null; where: number | null; ins: string | null };
type StepKey = "worry" | keyof Picks;
const stepOrder: StepKey[] = ["worry", "age", "where", "ins"];

/**
 * A tap-through guide that replaces the "hardest part of your day" section on an ad page.
 * Step 1 is a set of worries a parent can explore, each opening a short explanation. Then three
 * single taps (age, where, insurance), each answered on the spot with a related piece of the page
 * beside it, ending in a "what getting started looks like" summary and a two-field form.
 * Nothing is required and the rest of the page stays below it.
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
  videoPoster,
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
  videoPoster?: string;
  status: "idle" | "sending" | "success" | "error";
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}) {
  // Step 1: which worries have been opened, which one is open now, and whether they moved on.
  const [explored, setExplored] = useState<number[]>([]);
  const [openWorry, setOpenWorry] = useState<number | null>(null);
  const [worryDone, setWorryDone] = useState(false);
  const [picks, setPicks] = useState<Picks>({ age: null, where: null, ins: null });
  // Where the page should glide to after a tap.
  const [glide, setGlide] = useState<{ to: string; n: number } | null>(null);
  const targets = useRef<Record<string, HTMLElement | null>>({});
  const [editing, setEditing] = useState<StepKey | null>(null);

  const whereOptions = [...settings.map((s) => s.title), "Not sure yet"];
  const whereAnswer = (i: number) =>
    i < settings.length ? settings[i].desc : "That is okay. Many families combine settings, and we help you decide what fits your child.";

  const glideTo = (to: string) => setGlide((g) => ({ to, n: (g?.n ?? 0) + 1 }));

  const tapWorry = (i: number) => {
    if (openWorry === i) {
      setOpenWorry(null);
      return;
    }
    setOpenWorry(i);
    if (!explored.includes(i)) {
      setExplored((e) => [...e, i]);
      track("1_explored", pageKey);
    }
    // Phones open the answer under the tile, so keep the tapped tile in view as the others fold away.
    if (typeof window !== "undefined" && !window.matchMedia("(min-width: 1024px)").matches) glideTo(`worry-${i}`);
  };

  const finishWorries = () => {
    setWorryDone(true);
    track("1_answered", pageKey);
    glideTo("step-age");
  };

  const pick = <K extends keyof Picks>(step: K, value: Picks[K]) => {
    setPicks((p) => ({ ...p, [step]: value }));
    setEditing(null);
    track(`${stepOrder.indexOf(step) + 1}_answered`, pageKey);
    glideTo(`answer-${step}`);
  };

  useEffect(() => {
    if (!glide) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Wait for the layout to settle so the scroll lands in the right place.
    const id = window.setTimeout(() => {
      targets.current[glide.to]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }, 80);
    return () => window.clearTimeout(id);
  }, [glide]);

  const answered = [worryDone, picks.age !== null, picks.where !== null, picks.ins !== null];
  const done = answered.every(Boolean);
  const doneCount = answered.filter(Boolean).length;

  useEffect(() => {
    if (done) track("result_shown", pageKey);
  }, [done, pageKey]);

  const acceptedPlan = picks.ins !== null && ![OTHER, NOT_SURE, SELF_PAY].includes(picks.ins);
  const clean = (s: string) => s.replace(/[“”]/g, "");
  const summary =
    done && picks.where !== null && picks.age !== null
      ? `From the page guide. Looked at: ${explored.map((i) => clean(concerns.items[i].worry)).join(" ")} Age: ${ages[picks.age].label}. Setting: ${whereOptions[picks.where]}.`
      : "";

  const optionClass =
    "w-full text-left rounded-2xl border border-blue-light/50 bg-white px-4 py-3.5 text-[15px] font-semibold text-dark shadow-sm active:scale-[0.99] hover:border-blue hover:bg-blue-lightest transition";

  const stepHeading = (index: number, title: ReactNode) => (
    <div className="flex items-center gap-3 mb-4">
      <span
        className={`guide-drop w-9 h-9 shrink-0 rounded-xl font-bold flex items-center justify-center shadow-sm ${blockColors[index]} ${blockText[index]}`}
        aria-hidden="true"
      >
        {index + 1}
      </span>
      <h3 className="text-xl md:text-2xl font-bold text-dark leading-tight text-balance">{title}</h3>
    </div>
  );

  // The related piece of the page that goes with each worry.
  const worryExtra = (i: number) => {
    if (i === 0)
      return { label: "Good to know", body: <p className="text-dark text-sm font-semibold leading-relaxed">Still waiting on an evaluation? You can talk to us now, and we will explain what you can do while you wait.</p> };
    if (i === 3) return { label: settings[0].title, body: <p className="text-gray text-sm leading-relaxed">{settings[0].desc}</p> };
    if (i === 4 && videoPoster)
      return {
        label: "A look inside",
        body: (
          <div>
            <div className="aspect-[16/10] rounded-xl overflow-hidden shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={videoPoster} alt="" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <p className="text-xs text-gray mt-2">A social skills group in session</p>
          </div>
        ),
      };
    if (i === 5) return { label: settings[1].title, body: <p className="text-gray text-sm leading-relaxed">{settings[1].desc}</p> };
    const review = googleReviews[1];
    return {
      label: "From a Google review",
      body: (
        <div>
          <Stars />
          <p className="text-gray text-sm leading-relaxed mt-2">&ldquo;{review.en}&rdquo;</p>
          <p className="font-bold text-dark text-sm mt-2">{review.name}</p>
        </div>
      ),
    };
  };

  // The answer for one worry: what may be going on, how we help, and a related piece of the page.
  const worryDetail = (i: number) => {
    const extra = worryExtra(i);
    return (
      <div key={i} className="guide-in bg-white rounded-2xl shadow-md border border-blue-light/20 overflow-hidden">
        <div className={`hidden lg:flex items-center gap-3 px-5 py-4 ${blockColors[i % 4]} ${blockText[i % 4]}`}>
          <span className="guide-pop shrink-0">
            <WorryIcon index={i} live className="w-10 h-10" />
          </span>
          <p className="font-bold leading-snug">{clean(concerns.items[i].worry)}</p>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-orange mb-1.5">What may be going on</p>
            <p className="text-dark leading-relaxed">{worryWhy[i] ?? ""}</p>
          </div>
          <div className="guide-in-late">
            <p className="text-[11px] font-bold uppercase tracking-wider text-orange mb-1.5">How we help</p>
            <p className="text-dark leading-relaxed">{concerns.items[i].help}</p>
          </div>
          {worryTry[i] && (
            <div className="guide-in-later flex gap-3 items-start bg-yellow-light rounded-2xl p-4">
              <span className="guide-bob w-9 h-9 shrink-0 rounded-xl bg-yellow text-dark flex items-center justify-center" aria-hidden="true">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.500 10.900c.600.500 1 1.200 1 2V16h5v-.100c0-.800.400-1.500 1-2A6 6 0 0012 3z" />
                </svg>
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-dark mb-1">Something to try at home today</p>
                <p className="text-dark text-[15px] leading-relaxed">{worryTry[i]}</p>
              </div>
            </div>
          )}
          <div className="guide-in-last pt-4 border-t border-blue-light/30">
            <p className="text-[11px] font-bold uppercase tracking-wider text-blue mb-2">{extra.label}</p>
            {extra.body}
          </div>
        </div>
      </div>
    );
  };

  // Steps 2 to 4: the question with its options until answered, then the pick, the answer and a tidbit beside it.
  const renderStep = (
    index: number,
    step: keyof Picks,
    question: string,
    options: ReactNode,
    pickedLabel: string,
    answer: string,
    tidbit: ReactNode
  ) => {
    const isAnswered = answered[index] && editing !== step;
    if (!answered[index - 1]) return null;
    return (
      <div
        key={step}
        ref={(el) => {
          targets.current[`step-${step}`] = el;
        }}
        className="guide-in scroll-mt-16"
      >
        {stepHeading(index, question)}

        {!isAnswered ? (
          options
        ) : (
          <div
            ref={(el) => {
              targets.current[`answer-${step}`] = el;
            }}
            className="scroll-mt-[52px] grid lg:grid-cols-[3fr_2fr] gap-4 lg:gap-8 items-start"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="guide-pop inline-flex items-center gap-2 rounded-full bg-blue text-white text-sm font-semibold px-4 py-2">
                  <Check className="w-4 h-4 shrink-0" />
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

  return (
    <section className="py-14 bg-cream" data-track-section="Guided start">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-8">
          <p className="inline-flex items-center gap-2 bg-orange/10 text-orange rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-4">
            Just tap. No typing.
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-dark mb-3 text-balance">See How We Can Help Your Family</h2>
          <p className="text-gray max-w-2xl mx-auto">Tell us a little about your child and get answers as you go.</p>
          <div className="flex items-center justify-center gap-2 mt-5" role="img" aria-label={`${doneCount} of 4 steps done`}>
            {blockColors.map((c, i) => (
              <span
                key={c}
                className={`h-3 w-10 rounded-md transition-colors duration-500 ${answered[i] ? `${c} guide-drop` : "bg-blue-light/30"}`}
              />
            ))}
          </div>
        </div>

        <div className="space-y-12">
          {/* Step 1: worries to explore */}
          <div>
            {stepHeading(0, concerns.title)}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4">
              <p className="text-gray text-[15px]">Tap any that sound familiar. Each one opens a short answer.</p>
              <div className="flex items-end gap-1" role="img" aria-label={`${explored.length} of ${concerns.items.length} opened`}>
                {concerns.items.map((c, i) => {
                  const on = i < explored.length;
                  return (
                    <span
                      key={c.worry}
                      className={`w-4 h-4 rounded-[5px] ${on ? `${blockColors[explored[i] % 4]} guide-drop` : "bg-blue-light/30"}`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="grid lg:grid-cols-[3fr_2fr] gap-4 lg:gap-8 items-start">
              <div className="space-y-3">
                {concerns.items.map((c, i) => {
                  const isOpen = openWorry === i;
                  const seen = explored.includes(i);
                  return (
                    <div
                      key={c.worry}
                      ref={(el) => {
                        targets.current[`worry-${i}`] = el;
                      }}
                      className="scroll-mt-[56px]"
                    >
                      <button
                        type="button"
                        onClick={() => tapWorry(i)}
                        aria-expanded={isOpen}
                        className={`group w-full text-left rounded-2xl border px-3.5 py-3 text-[15px] font-semibold shadow-sm flex items-center gap-3 transition active:scale-[0.99] ${
                          isOpen ? "border-blue bg-blue-lightest text-dark ring-2 ring-blue/20" : "border-blue-light/50 bg-white text-dark hover:border-blue hover:bg-blue-lightest"
                        }`}
                      >
                        <span
                          className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center transition-transform group-hover:-rotate-6 group-hover:scale-105 ${blockColors[i % 4]} ${blockText[i % 4]} ${isOpen ? "guide-pop" : ""}`}
                        >
                          <WorryIcon index={i} live={isOpen} />
                        </span>
                        <span className="flex-1">{c.worry}</span>
                        {seen ? (
                          <span className="guide-pop w-6 h-6 shrink-0 rounded-full bg-blue text-white flex items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        ) : (
                          <span className="w-6 h-6 shrink-0 rounded-full border-2 border-blue-light/60 text-blue flex items-center justify-center text-sm leading-none" aria-hidden="true">
                            +
                          </span>
                        )}
                      </button>
                      {/* Phones: the answer opens right under the tile. */}
                      {isOpen && <div className="lg:hidden mt-3">{worryDetail(i)}</div>}
                    </div>
                  );
                })}
              </div>

              {/* Computers: the answer shows beside the list and follows the page. */}
              <div className="hidden lg:block lg:sticky lg:top-16">
                {openWorry !== null ? (
                  worryDetail(openWorry)
                ) : (
                  <div className="rounded-2xl border-2 border-dashed border-blue-light/60 p-8 text-center">
                    <div className="flex items-end justify-center gap-1.5 mb-4" aria-hidden="true">
                      {blockColors.map((c, i) => (
                        <span key={c} className={`guide-bob w-7 rounded-lg ${c}`} style={{ height: `${28 + (i % 2) * 14}px`, animationDelay: `${i * 0.3}s` }} />
                      ))}
                    </div>
                    <p className="font-bold text-dark">Tap one to see what may be going on and how we help.</p>
                  </div>
                )}
              </div>
            </div>

            {explored.length > 0 && !worryDone && (
              <div className="guide-in mt-7 text-center">
                <button type="button" onClick={finishWorries} className="btn-secondary justify-center">
                  Keep Going
                  <svg className="guide-bob w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.250l-7.500 7.500-7.500-7.500" />
                  </svg>
                </button>
                <p className="text-xs text-gray mt-2">
                  {explored.length < concerns.items.length ? "Or tap another one first. Three quick taps to go." : "Three quick taps to go."}
                </p>
              </div>
            )}
          </div>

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
                  <div key={src} className="guide-drop aspect-square rounded-xl overflow-hidden shadow-sm" style={{ animationDelay: `${0.35 + i * 0.12}s` }}>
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
                {["No wait list", "We check your benefits for free", "Bilingual team, English and Spanish", `A real person answers the phone, ${hours}`].map((line, i) => (
                  <li key={line} className="guide-in flex gap-2" style={{ animationDelay: `${0.45 + i * 0.15}s` }}>
                    <Check />
                    {line}
                  </li>
                ))}
              </ul>
            </Tidbit>
          )}

          {done && (
            <div className="guide-in bg-white rounded-3xl shadow-xl border border-blue-light/20 overflow-hidden">
              <div className="bg-gradient-to-r from-blue to-blue-dark p-6 text-center">
                <div className="flex items-end justify-center gap-1.5 mb-3" aria-hidden="true">
                  {["bg-white", "bg-orange", "bg-yellow", "bg-white"].map((c, i) => (
                    <span key={i} className={`guide-drop w-5 h-5 rounded-md ${c}`} style={{ animationDelay: `${0.2 + i * 0.15}s` }} />
                  ))}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white text-balance">Here Is What Getting Started Looks Like for You</h3>
              </div>
              <div className="p-6 grid lg:grid-cols-[3fr_2fr] gap-8 items-start">
                <ol className="space-y-4">
                  {steps.map((s, i) => (
                    <li key={s.title} className="guide-in flex gap-3 items-start" style={{ animationDelay: `${0.3 + i * 0.2}s` }}>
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
                      <input type="hidden" name="page" value={`${pageKey}_result`} />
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
