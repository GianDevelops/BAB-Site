"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import type { LandingContent } from "./landingContent";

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

// One short line per age, so the step fits a phone screen. "more" is added on the tallest phones, where there is room.
const ages = [
  {
    label: "Under 3",
    answer: "Yes, we work with children as young as 18 months.",
    more: "A Board Certified Behavior Analyst gets to know your child and builds a plan around their strengths, needs and goals.",
  },
  {
    label: "3 to 5",
    answer: "Yes. A BCBA builds a plan around your child\u2019s strengths, needs and goals.",
    more: "You get parent support along the way.",
  },
  {
    label: "6 to 12",
    answer: "Yes. We work with school-age children at home, at school and in our clinic.",
    more: "When it helps, we work alongside your child\u2019s teachers so the same plan follows them into the classroom.",
  },
  {
    label: "13 to 18",
    answer: "Yes, we work with teens up to 18.",
    more: "The plan is built around your teen\u2019s strengths, needs and goals, and what matters most to your family right now.",
  },
];

/** Short tile labels for the six worries, same order as the page's concerns list. */
const worryShort = ["Just diagnosed", "No words yet", "Tantrums", "Daily routines", "Other kids", "School calls"];

/**
 * The three short lines shown for each worry, same order as the concerns list. One sentence each,
 * so the whole answer fits a phone screen without scrolling.
 * DRAFT wording: the BCBAs are to verify all of it before this goes live.
 */
const worryWhy = [
  "You do not need to have it all figured out before you call.",
  "Children often communicate before they talk, by pointing, pulling your hand or making sounds.",
  "A tantrum is often a child\u2019s way of saying something they cannot say yet.",
  "Getting dressed or eating a meal is really many small steps in a row.",
  "Playing with other children takes skills like joining in, waiting and taking turns.",
  "There is usually a reason behind what the school is seeing.",
];

const worryHelp = [
  "We walk you through each step, from checking your insurance to the first session.",
  "We build communication step by step, starting with sounds, signs, pictures or first words.",
  "We find what is behind it and teach your child a better way to ask.",
  "We practice daily routines in small steps your child can master.",
  "Our social skills groups give children a fun, guided place to practice.",
  "We work with your child\u2019s teachers so the same plan follows them into class.",
];

/**
 * The fuller wording for the same two lines, shown where the phone has room for it
 * ("What may be going on" on the tallest phones, "How we help" on all but the shortest).
 * DRAFT wording: the BCBAs are to verify it before this goes live.
 */
const worryWhyFull = [
  "The first weeks after a diagnosis bring a lot of new words and a lot of waiting. You do not need to have it all figured out before you call.",
  "Children often communicate long before they talk, by pulling your hand, pointing or making sounds. Those are the starting points we build on.",
  "A tantrum is often a child\u2019s way of saying something they cannot say yet: I want that, I need a break, this is too much.",
  "Getting dressed or sitting down for a meal is really many small steps in a row. When one step is hard, the whole routine can fall apart.",
  "Playing with other children takes skills most of us never think about: joining in, waiting, taking turns, and coping when the game changes.",
  "School asks a lot at once: sitting, listening, switching activities and being around many children. There is usually a reason behind what the school is seeing.",
];

const worryHelpFull = [
  "We walk you through each step, from checking your insurance to your child\u2019s first session, and answer every question along the way.",
  "We build communication one step at a time, whether that starts with sounds, signs, pictures or first words.",
  "We look for what is behind the behavior and teach your child a better way to ask for what they need. Parent training shows you the same strategies.",
  "We practice daily routines in small steps your child can master, in the places where they really happen.",
  "Our social skills groups give children a fun, guided place to practice taking turns, sharing and making friends.",
  "We work with your child\u2019s teachers so the same plan follows them into the classroom.",
];

const worryTry = [
  "Start a phone note of what your child enjoys, what is hard, and your questions.",
  "Name what your child reaches for in one word, like \u201Cjuice,\u201D as you hand it over.",
  "Jot down what happened right before the last few tantrums.",
  "Pick one small step, like pulling up socks, let your child finish it, and cheer.",
  "Roll a ball back and forth and say \u201Cmy turn\u201D and \u201Cyour turn.\u201D",
  "Ask the teacher which activity and time of day are hardest.",
];

/**
 * A second sentence for each at-home tip, shown only on taller phones where the step has room.
 * DRAFT wording: the BCBAs are to verify it before this goes live.
 */
const worryTryMore = [
  "It makes the first call much easier.",
  "Short, clear words, many times a day.",
  "A pattern such as hungry, tired or hearing \u201Cno\u201D often shows up.",
  "You do the rest of the routine for now.",
  "Keep it quick and fun.",
  "Details like that help everyone find the reason.",
];

/** One short line under each getting-started step on the result, shown only on taller phones. */
const stepShort = [
  "We listen and answer your questions. No obligation.",
  "We check your plan before anything starts.",
  "A plan built around your child.",
  "One-on-one, with parent support.",
];

/**
 * What each "where" answer shows under the text, same order as the settings list (home, school, clinic).
 * The home and school pictures are illustrations, so their labels stay general.
 * DRAFT wording: the BCBAs are to verify the short points before this goes live.
 */
const settingLooks = [
  {
    label: "Therapy at home",
    short: "Home",
    src: "/images/setting-home-800.webp",
    alt: "A therapist and a child doing a puzzle together in a living room",
    points: ["One-on-one", "Parent support", "Bilingual"],
  },
  {
    label: "Therapy at school",
    short: "School",
    src: "/images/setting-school-800.webp",
    alt: "A therapist sitting beside a child at a classroom desk",
    points: ["One-on-one", "With teachers", "IEP support"],
  },
  { label: "A look inside", short: "Clinic", src: "/images/hero-playroom-800.webp", alt: "The children\u2019s play area at our clinic", points: [] },
];

const blockColors = ["bg-blue", "bg-orange", "bg-yellow", "bg-blue-dark"];
const blockText = ["text-white", "text-white", "text-dark", "text-white"];

// Little blocks that burst out when the result appears. Fixed positions, so every visit looks the same.
const confetti = Array.from({ length: 20 }, (_, i) => {
  const angle = (i / 20) * Math.PI * 2;
  const dist = 80 + ((i * 37) % 70);
  return {
    x: Math.round(Math.cos(angle) * dist),
    y: Math.round(Math.sin(angle) * dist * 0.6) - 20,
    r: (i * 47) % 360,
    c: ["bg-blue", "bg-orange", "bg-yellow", "bg-blue-light"][i % 4],
    d: (i % 5) * 0.04,
  };
});

// Soft blocks drifting behind the top of the page.
const floaters = [
  { cls: "right-[5%] top-[3%] w-10 h-10 bg-yellow/60", r: -12, dur: 8 },
  { cls: "right-[-3%] top-[34%] w-14 h-14 bg-blue-light/50", r: 10, dur: 9.5 },
  { cls: "left-[-4%] bottom-[5%] w-16 h-16 bg-orange/20", r: 18, dur: 11 },
  { cls: "hidden lg:block left-[44%] bottom-[7%] w-9 h-9 bg-orange/30", r: -20, dur: 7.5 },
  { cls: "left-[47%] top-[4%] w-7 h-7 bg-blue/20", r: 30, dur: 10 },
];

/** Anonymous progress signal: only which step was reached, never what was picked. */
function track(step: string, pageKey: string) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "guide_step", { event_category: "landing", event_label: step, page_key: pageKey });
  }
}

function insuranceAnswer(ins: string): { head: string; body: string } {
  if (ins === OTHER)
    return { head: "We accept most major plans.", body: "Tell us yours on a quick call and we will check your benefits for free. We do not accept Medicaid." };
  if (ins === NOT_SURE) return { head: "No problem.", body: "We check your benefits for free and explain what your plan covers before anything starts." };
  if (ins === SELF_PAY) return { head: "We can help with that.", body: "We can talk through self-pay on a free, no-obligation call." };
  return { head: `Yes, we accept ${ins}.`, body: "We verify your benefits for free and explain your coverage before anything starts." };
}

const Check = ({ className = "w-4 h-4 text-blue shrink-0 mt-0.5" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

const Arrow = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Stars = () => (
  <div className="flex gap-0.5" aria-hidden="true">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-5 h-5 text-yellow" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
      </svg>
    ))}
  </div>
);

const svgBase = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 3.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** One small moving line drawing per worry. */
function WorryIcon({ index, className = "w-6 h-6" }: { index: number; className?: string }) {
  const common = { ...svgBase, className: `gi ${className}` };
  switch (index) {
    case 0: // compass: finding where to start
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="17" />
          <path className="gi-sway" d="M24 12l4.5 12L24 36l-4.5-12z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 1: // speech bubble: first words
      return (
        <svg {...common}>
          <path d="M9 10h30a4 4 0 014 4v15a4 4 0 01-4 4H23l-9 8v-8H9a4 4 0 01-4-4V14a4 4 0 014-4z" />
          {[16, 24, 32].map((x, i) => (
            <circle key={x} className="gi-blink" style={{ animationDelay: `${i * 0.25}s` }} cx={x} cy="21.5" r="2.4" fill="currentColor" stroke="none" />
          ))}
        </svg>
      );
    case 2: // cloud with the sun coming out: big feelings
      return (
        <svg {...common}>
          <g className="gi-peek">
            <circle cx="33" cy="15" r="6" />
          </g>
          <path d="M14 37a8 8 0 01.6-16A11 11 0 0136 23.5 6.8 6.8 0 0135 37z" />
        </svg>
      );
    case 3: // clock: daily routines
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="17" />
          <path className="gi-hand" d="M24 24V13" />
          <path d="M24 24h7" />
        </svg>
      );
    case 4: // two friends
      return (
        <svg {...common}>
          <g className="gi-hop">
            <circle cx="16" cy="17" r="5.5" />
            <path d="M6 39a10 10 0 0120 0" />
          </g>
          <g className="gi-hop" style={{ animationDelay: "0.45s" }}>
            <circle cx="33" cy="17" r="5.5" />
            <path d="M23 39a10 10 0 0120 0" />
          </g>
        </svg>
      );
    default: // open book: school
      return (
        <svg {...common}>
          <g className="gi-bob">
            <path d="M24 14c-5-3.500-11.500-3.800-17-2v24c5.500-1.800 12-1.500 17 2 5-3.500 11.500-3.800 17-2V12c-5.500-1.800-12-1.500-17 2z" />
            <path d="M24 14v24" />
          </g>
        </svg>
      );
  }
}

/** Home, school, clinic, not sure. */
function WhereIcon({ index, className = "w-6 h-6" }: { index: number; className?: string }) {
  const common = { ...svgBase, className: `gi ${className}` };
  switch (index) {
    case 0:
      return (
        <svg {...common}>
          <path d="M7 23L24 8l17 15" />
          <path d="M11 20v19h26V20" />
          <path className="gi-blink" d="M20 39V28h8v11" />
        </svg>
      );
    case 1:
      return (
        <svg {...common}>
          <path d="M6 40V20l18-10 18 10v20z" />
          <path d="M24 10V4" />
          <path className="gi-sway" d="M24 4h8l-2 3 2 3h-8" />
          <path d="M20 40V30h8v10" />
        </svg>
      );
    case 2:
      return (
        <svg {...common}>
          <rect className="gi-hop" x="8" y="26" width="14" height="14" rx="3" />
          <rect className="gi-hop" style={{ animationDelay: "0.3s" }} x="26" y="26" width="14" height="14" rx="3" />
          <rect className="gi-hop" style={{ animationDelay: "0.6s" }} x="17" y="9" width="14" height="14" rx="3" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="17" />
          <g className="gi-bob">
            <path d="M19 19a5 5 0 119 3c-1.500 1.500-4 2.500-4 5" />
            <path d="M24 33v.5" />
          </g>
        </svg>
      );
  }
}

type Picks = { age: number | null; where: number | null; ins: string | null };
type View = { step: number; mode: "pick" | "answer" | "result"; worry?: number };

/**
 * Quiz-first top of an ad page. A blue band with the logo and headline, then a card that asks one
 * question at a time (what is hard, age, where, insurance) and answers each tap on the spot,
 * ending in a "what getting started looks like" summary with a two-field form.
 *
 * On phones the card takes over the screen once the first tile is tapped: it fills the space
 * between the call bar and the bottom buttons, every step is sized to fit without scrolling, and
 * the button to continue stays pinned to the bottom of the card.
 * Nothing is required: the call bar stays on top and the rest of the page is below.
 */
// The hero photos take turns: the therapist and child first, then the real play area, then the front desk, fading every few seconds.
const heroPhotos = [
  { name: "hero-blocks", alt: "A therapist and a child building a tower of blocks together", phonePos: "object-[50%_24%]" },
  { name: "hero-playroom", alt: "The children's play area at our clinic", phonePos: "object-[50%_72%]" },
  { name: "hero-frontdesk", alt: "The Build-A-Block logo painted on the wall by our front desk", phonePos: "object-[50%_48%]" },
];

function HeroPhotos({ phone }: { phone: boolean }) {
  const [shown, setShown] = useState(0);
  const imgs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setShown((now) => {
        const next = (now + 1) % heroPhotos.length;
        const img = imgs.current[next];
        // Never fade to a photo that has not finished loading.
        return img && img.complete && img.naturalWidth > 0 ? next : now;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      {heroPhotos.map((photo, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={photo.name}
          ref={(el) => {
            imgs.current[i] = el;
          }}
          src={`/images/${photo.name}-${phone ? 800 : 1200}.webp`}
          alt={photo.alt}
          aria-hidden={i !== shown}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${phone ? photo.phonePos : ""} ${i === shown ? "opacity-100" : "opacity-0"}`}
          fetchPriority={phone && i === 0 ? "high" : "low"}
          loading={phone && i === 0 ? "eager" : "lazy"}
          decoding="async"
        />
      ))}
    </>
  );
}

export default function GuidedHero({
  content,
  settings,
  founders,
  hours,
  homeHref,
  google,
  status,
  onSubmit,
}: {
  content: LandingContent;
  settings: { title: string; desc: string }[];
  founders: { name: string }[];
  hours: string;
  homeHref: string;
  google: string;
  status: "idle" | "sending" | "success" | "error";
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}) {
  const { pageKey, steps } = content;
  const concerns = content.concerns ?? { title: "", sub: "", items: [] };

  const [view, setView] = useState<View>({ step: 0, mode: "pick" });
  // +1 slides the next panel in from the right, -1 from the left. n re-triggers the motion.
  const [move, setMove] = useState({ dir: 1, n: 0 });
  const [explored, setExplored] = useState<number[]>([]);
  const [picks, setPicks] = useState<Picks>({ age: null, where: null, ins: null });
  const cardRef = useRef<HTMLDivElement>(null);
  // Once the first tile is tapped the quiz is "on": on phones the card fills the screen from here.
  const started = move.n > 0;

  const whereOptions = [...settings.map((s) => s.title), "Not sure yet"];
  const whereAnswer = (i: number) =>
    i < settings.length ? settings[i].desc : "That is okay. Many families combine settings, and we help you decide what fits your child.";

  const go = (next: View, dir = 1) => {
    setView(next);
    setMove((m) => ({ dir, n: m.n + 1 }));
  };

  // Phones: bring the card right under the call bar on every step so the whole step is on screen.
  // Computers: only if the card has drifted out of view.
  useEffect(() => {
    if (move.n === 0) return;
    const el = cardRef.current;
    if (!el) return;
    const phone = !window.matchMedia("(min-width: 1024px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const align = () => {
      const top = el.getBoundingClientRect().top;
      if (phone ? Math.abs(top - 44) > 4 : top < 48 || top > window.innerHeight * 0.45) {
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
    };
    align();
    // Check once more after the step has settled, in case the page moved in the meantime.
    const again = window.setTimeout(align, 450);
    return () => window.clearTimeout(again);
  }, [move.n]);

  useEffect(() => {
    if (view.mode === "result") track("result_shown", pageKey);
  }, [view.mode, pageKey]);

  // Fetch the setting pictures one step early, so they are ready when a parent taps a setting.
  useEffect(() => {
    if (view.step !== 1) return;
    settingLooks.forEach((l) => {
      const img = new Image();
      img.src = l.src;
    });
  }, [view.step]);

  const openWorry = (i: number) => {
    if (!explored.includes(i)) {
      setExplored((e) => [...e, i]);
      track("1_explored", pageKey);
    }
    go({ step: 0, mode: "answer", worry: i });
  };

  const pick = <K extends keyof Picks>(key: K, value: Picks[K], step: number) => {
    setPicks((p) => ({ ...p, [key]: value }));
    track(`${step + 1}_answered`, pageKey);
    go({ step, mode: "answer" });
  };

  const next = () => {
    if (view.step === 0) track("1_answered", pageKey);
    if (view.step >= 3) go({ step: 4, mode: "result" });
    else go({ step: view.step + 1, mode: "pick" });
  };

  const back = () => {
    if (view.mode === "answer") go({ step: view.step, mode: "pick" }, -1);
    else if (view.mode === "result") go({ step: 3, mode: "answer" }, -1);
    else if (view.step === 1) go({ step: 0, mode: "pick" }, -1);
    else if (view.step > 1) go({ step: view.step - 1, mode: "answer" }, -1);
  };
  const canBack = !(view.step === 0 && view.mode === "pick");

  const clean = (s: string) => s.replace(/[“”]/g, "");
  const acceptedPlan = picks.ins !== null && ![OTHER, NOT_SURE, SELF_PAY].includes(picks.ins);
  const summary =
    view.mode === "result" && picks.where !== null && picks.age !== null
      ? `From the page guide. Looked at: ${explored.map((i) => clean(concerns.items[i].worry)).join(" ")} Age: ${ages[picks.age].label}. Setting: ${whereOptions[picks.where]}.`
      : "";

  const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });
  const eyebrow = "text-[11px] font-bold uppercase tracking-wider text-orange";
  const question = "text-xl sm:text-2xl font-bold text-dark leading-tight text-balance";
  const tile =
    "relative w-full rounded-2xl border border-blue-light/50 bg-white text-left shadow-sm transition active:scale-[0.97] hover:border-blue hover:bg-blue-lightest hover:-translate-y-0.5";
  const nextBtn = "btn-secondary w-full justify-center !py-3.5";
  const input = "w-full px-4 py-3 rounded-xl border border-blue-light/40 bg-white text-dark placeholder:text-gray/50 text-[15px]";

  const pickedChip = (label: string) => (
    <span className="guide-pop short:hidden inline-flex items-center gap-2 rounded-full bg-blue text-white text-sm font-semibold px-4 py-2">
      <Check className="w-4 h-4 shrink-0" />
      {label}
    </span>
  );

  const answerCard = (text: ReactNode) => (
    <div className="guide-in bg-cream rounded-2xl px-4 py-3 border-l-4 border-orange" style={delay(0.15)}>
      <p className="text-dark text-[15px] tall:text-[17px] leading-snug">{text}</p>
    </div>
  );

  // Each step is a body that fits one phone screen, plus (when there is one) the button that moves on.
  let panel: ReactNode = null;
  let footer: ReactNode = null;

  if (view.step === 0 && view.mode === "pick") {
    panel = (
      <div>
        <p className={`${eyebrow} mb-1 flex items-center gap-2`}>
          {explored.length === 0 && (
            // A little toy block with two studs, like the ones in the logo. It wiggles until the first tap.
            <svg className="quiz-block w-[17px] h-[13px] shrink-0 text-orange" viewBox="0 0 17 13" fill="currentColor" aria-hidden="true">
              <rect x="2.5" y="0" width="4.5" height="4" rx="1" />
              <rect x="10" y="0" width="4.5" height="4" rx="1" />
              <rect x="0" y="3" width="17" height="10" rx="2" />
            </svg>
          )}
          1-minute guide. Tap one.
        </p>
        <h2 className={`${question} tall:text-[22px] mb-2`}>{concerns.title}</h2>
        <div className="grid grid-cols-2 gap-1.5 tall:gap-2 sm:gap-2.5">
          {concerns.items.map((c, i) => {
            const seen = explored.includes(i);
            return (
              <button
                key={c.worry}
                type="button"
                onClick={() => openWorry(i)}
                aria-label={clean(c.worry)}
                className={`guide-drop ${tile} flex items-center gap-2.5 px-2 py-1.5 tall:py-2 ${seen ? "!border-blue !bg-blue-lightest" : ""}`}
                style={delay(0.08 + i * 0.07)}
              >
                <span className={`w-10 h-10 tall:w-11 tall:h-11 shrink-0 rounded-xl flex items-center justify-center ${blockColors[i % 4]} ${blockText[i % 4]}`}>
                  <WorryIcon index={i} />
                </span>
                <span className="text-[14px] tall:text-[15px] font-bold text-dark leading-tight">{worryShort[i]}</span>
                {seen && (
                  <span className="guide-pop absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-blue text-white flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
    if (explored.length > 0)
      footer = (
        <button type="button" onClick={next} className={nextBtn}>
          Next <Arrow />
        </button>
      );
  } else if (view.step === 0 && view.mode === "answer" && view.worry !== undefined) {
    const i = view.worry;
    panel = (
      <div className="space-y-3 short:space-y-2 xtall:space-y-4">
        <div className={`short:hidden rounded-2xl px-3.5 py-2.5 flex items-center gap-3 ${blockColors[i % 4]} ${blockText[i % 4]}`}>
          <span className="guide-pop shrink-0">
            <WorryIcon index={i} className="w-8 h-8" />
          </span>
          <p className="font-bold text-[15px] tall:text-[17px] leading-snug">{concerns.items[i].worry}</p>
        </div>
        <div className="guide-in" style={delay(0.15)}>
          <p className={`${eyebrow} mb-0.5`}>What may be going on</p>
          <p className="text-dark text-[15px] tall:text-[17px] leading-snug">
            <span className="xtall:hidden">{worryWhy[i] ?? ""}</span>
            <span className="hidden xtall:inline">{worryWhyFull[i] ?? worryWhy[i] ?? ""}</span>
          </p>
        </div>
        <div className="guide-in" style={delay(0.4)}>
          <p className={`${eyebrow} mb-0.5`}>How we help</p>
          <p className="text-dark text-[15px] tall:text-[17px] leading-snug">
            <span className="hidden short:inline">{worryHelp[i] ?? concerns.items[i].help}</span>
            <span className="short:hidden">{worryHelpFull[i] ?? concerns.items[i].help}</span>
          </p>
        </div>
        {worryTry[i] && (
          <div className="guide-in flex gap-3 items-start bg-yellow-light rounded-2xl px-3.5 py-3" style={delay(0.65)}>
            <span className="guide-bob w-8 h-8 shrink-0 rounded-xl bg-yellow text-dark flex items-center justify-center" aria-hidden="true">
              <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.500 10.900c.600.500 1 1.200 1 2V16h5v-.100c0-.800.400-1.500 1-2A6 6 0 0012 3z" />
              </svg>
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-dark mb-0.5">Try at home today</p>
              <p className="text-dark text-[15px] tall:text-[17px] leading-snug">
                {worryTry[i]}
                {worryTryMore[i] && <span className="hidden tall:inline"> {worryTryMore[i]}</span>}
              </p>
            </div>
          </div>
        )}
      </div>
    );
    footer = (
      <div className="grid grid-cols-2 gap-2.5">
        <button type="button" onClick={back} className="btn-outline justify-center !px-3 !py-3 text-sm">
          See another
        </button>
        <button type="button" onClick={next} className="btn-secondary justify-center !px-3 !py-3.5">
          Next <Arrow />
        </button>
      </div>
    );
  } else if (view.step === 1 && view.mode === "pick") {
    panel = (
      <div>
        <p className={`${eyebrow} mb-1.5`}>About your child</p>
        <h2 className={`${question} mb-3.5`}>How old is your child?</h2>
        <div className="grid grid-cols-2 gap-2.5">
          {ages.map((a, i) => (
            <button key={a.label} type="button" onClick={() => pick("age", i, 1)} className={`guide-drop ${tile} p-3 flex flex-col items-center gap-2`} style={delay(0.08 + i * 0.08)}>
              {/* A little tower that grows with age. */}
              <span className="h-[60px] flex flex-col-reverse items-center gap-0.5" aria-hidden="true">
                {[...Array(i + 1)].map((_, b) => (
                  <span key={b} className={`guide-drop block rounded-[4px] ${blockColors[b % 4]}`} style={{ width: 34 - b * 3, height: 13, ...delay(0.3 + i * 0.08 + b * 0.1) }} />
                ))}
              </span>
              <span className="font-display text-xl font-bold text-dark leading-none">{a.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  } else if (view.step === 1 && picks.age !== null) {
    panel = (
      <div className="space-y-2.5 tall:space-y-3">
        {pickedChip(ages[picks.age].label)}
        {answerCard(
          <>
            {ages[picks.age].answer}
            <span className="hidden xtall:inline"> {ages[picks.age].more}</span>
          </>,
        )}
        <div className="guide-in rounded-2xl border border-blue-light/40 px-4 py-2.5 tall:py-3" style={delay(0.4)}>
          <p className={`${eyebrow} mb-2`}>Your child&rsquo;s team</p>
          <ul className="space-y-2">
            <li className="flex gap-3 items-start">
              <span className="guide-drop w-3.5 h-3.5 mt-1 rounded-[4px] bg-blue shrink-0" style={delay(0.55)} aria-hidden="true" />
              <p className="text-sm text-gray leading-snug">
                <span className="font-bold text-dark">A BCBA</span> gets to know your child, builds the plan and oversees it.
              </p>
            </li>
            <li className="flex gap-3 items-start">
              <span className="guide-drop w-3.5 h-3.5 mt-1 rounded-[4px] bg-orange shrink-0" style={delay(0.7)} aria-hidden="true" />
              <p className="text-sm text-gray leading-snug">
                <span className="font-bold text-dark">A therapist, one-on-one,</span> works with your child in every session.
              </p>
            </li>
          </ul>
          <p className="text-dark text-sm font-semibold mt-2">We match both to your child when you start.</p>
          <div className="short:hidden flex items-center gap-3 mt-2.5 pt-2.5 border-t border-blue-light/30">
            <div className="flex -space-x-2 shrink-0">
              {founders.map((f, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={f.name} src={i === 0 ? "/images/kristel-arauz.jpg" : "/images/ana-jacome.jpg"} alt="" className="w-8 h-8 rounded-full object-cover ring-2 ring-white" loading="lazy" />
              ))}
            </div>
            <p className="text-xs text-gray leading-snug">Founded and led by Kristel Arauz, BCBA, and Ana Jacome</p>
          </div>
        </div>
      </div>
    );
    footer = (
      <button type="button" onClick={next} className={nextBtn}>
        Next <Arrow />
      </button>
    );
  } else if (view.step === 2 && view.mode === "pick") {
    panel = (
      <div>
        <p className={`${eyebrow} mb-1.5`}>Where it happens</p>
        <h2 className={`${question} mb-3.5`}>Where would therapy fit your family best?</h2>
        <div className="grid grid-cols-2 gap-2.5">
          {whereOptions.map((w, i) => (
            <button key={w} type="button" onClick={() => pick("where", i, 2)} className={`guide-drop ${tile} p-3 flex flex-col items-center gap-2 text-center`} style={delay(0.08 + i * 0.08)}>
              <span className={`w-12 h-12 rounded-xl flex items-center justify-center ${blockColors[i % 4]} ${blockText[i % 4]}`}>
                <WhereIcon index={i} className="w-7 h-7" />
              </span>
              <span className="w-full text-center text-[14px] font-bold text-dark leading-tight">{w}</span>
            </button>
          ))}
        </div>
      </div>
    );
  } else if (view.step === 2 && picks.where !== null) {
    const w = picks.where;
    const look = w < 2 ? settingLooks[w] : null;
    let extra: ReactNode = null;
    if (look) {
      // Home and school: a picture of that setting, not of the clinic.
      extra = (
        <div className="guide-in" style={delay(0.4)}>
          <p className={`${eyebrow} mb-1.5`}>{look.label}</p>
          <div className="relative aspect-[16/9] short:aspect-[5/2] xtall:aspect-[3/2] rounded-2xl overflow-hidden shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={look.src} alt={look.alt} className="absolute inset-0 w-full h-full object-cover object-[50%_35%]" />
          </div>
          <ul className="short:hidden flex flex-wrap gap-x-3 gap-y-1 mt-2">
            {look.points.map((pt, i) => (
              <li key={pt} className="guide-in flex items-center gap-1 text-xs font-bold text-dark" style={delay(0.6 + i * 0.12)}>
                <Check className="w-3 h-3 text-blue shrink-0" />
                {pt}
              </li>
            ))}
          </ul>
          <p className="hidden xtall:block text-sm text-gray leading-snug mt-2">Many families combine settings. We help you decide what fits your child.</p>
        </div>
      );
    } else if (w === 2 && content.heroVideo) {
      // The clinic: the real place, on video and in photos.
      extra = (
        <div className="guide-in" style={delay(0.4)}>
          <p className={`${eyebrow} mb-1.5`}>A look inside</p>
          <div className="relative aspect-[16/9] short:aspect-[5/2] rounded-2xl overflow-hidden shadow-md">
            <video className="absolute inset-0 w-full h-full object-cover" src={content.heroVideo.src} poster={content.heroVideo.poster} muted loop playsInline autoPlay aria-hidden="true" />
          </div>
          <p className="short:hidden text-xs text-gray mt-1.5">A social skills group in session</p>
          {/* Tallest phones have room for a look at the clinic too. */}
          <div className="hidden xtall:grid grid-cols-3 gap-2 mt-2.5">
            {["/images/bab-lobby-web.jpg", "/images/bab-front-desk-web.jpg", "/images/therapy-room-web.jpg"].map((src, i) => (
              <div key={src} className="guide-drop aspect-[3/2] rounded-xl overflow-hidden shadow-sm" style={delay(0.6 + i * 0.12)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      );
    } else if (w > 2) {
      // Not sure yet: all three settings side by side.
      extra = (
        <div className="guide-in" style={delay(0.4)}>
          <p className={`${eyebrow} mb-1.5`}>Three places we work</p>
          <div className="grid grid-cols-3 gap-2">
            {settingLooks.map((l, i) => (
              <div key={l.short} className="guide-drop" style={delay(0.5 + i * 0.12)}>
                <div className="aspect-[4/3] short:aspect-[3/2] xtall:aspect-square rounded-xl overflow-hidden shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.src} alt={l.alt} className={`w-full h-full object-cover ${i === 2 ? "object-[50%_70%]" : ""}`} />
                </div>
                <p className="text-xs font-bold text-dark text-center mt-1">{l.short}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }
    panel = (
      <div className="space-y-2 tall:space-y-3">
        {pickedChip(whereOptions[w])}
        {answerCard(whereAnswer(w))}
        {extra}
      </div>
    );
    footer = (
      <button type="button" onClick={next} className={nextBtn}>
        Next <Arrow />
      </button>
    );
  } else if (view.step === 3 && view.mode === "pick") {
    panel = (
      <div>
        <p className={`${eyebrow} mb-1.5 short:hidden`}>Last one</p>
        <h2 className={`${question} mb-3 short:text-lg short:mb-2`}>What insurance does your child have?</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2">
          {plans.map((p, i) => (
            <button
              key={p.name}
              type="button"
              onClick={() => pick("ins", p.name, 3)}
              aria-label={p.name}
              className={`guide-drop ${tile} flex items-center justify-center h-[50px] short:h-[40px] px-2`}
              style={delay(0.06 + i * 0.05)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.logo} alt="" className="h-6 w-auto object-contain max-w-[104px]" />
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2.5">
          {[...morePlans, OTHER, NOT_SURE, SELF_PAY].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => pick("ins", p, 3)}
              className="rounded-full border border-blue-light/60 bg-white px-3 py-1.5 text-[12.5px] font-semibold text-dark hover:border-blue hover:bg-blue-lightest"
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    );
  } else if (view.step === 3 && picks.ins !== null) {
    const a = insuranceAnswer(picks.ins);
    panel = (
      <div className="space-y-3.5 short:space-y-2">
        <div className="flex flex-col items-center text-center pt-1 short:pt-0">
          <svg className="w-16 h-16 short:w-11 short:h-11 text-blue" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle className="quiz-draw" style={{ "--len": 126 } as CSSProperties} cx="24" cy="24" r="20" />
            <path className="quiz-draw" style={{ "--len": 30, animationDelay: "0.55s" } as CSSProperties} d="M14.500 24.500l6.500 6.500 12.500-13.500" />
          </svg>
          <p className="guide-in font-display text-2xl font-bold text-dark leading-tight mt-2 text-balance" style={delay(0.5)}>
            {a.head}
          </p>
          <p className="guide-in text-gray text-[15px] leading-snug mt-1.5" style={delay(0.7)}>
            {a.body}
          </p>
        </div>
        <ul className="rounded-2xl bg-cream px-4 py-3 space-y-1.5 text-sm text-dark font-semibold">
          {["No wait list", "Bilingual team, English and Spanish", `A real person answers the phone, ${hours}`].map((line, i) => (
            <li key={line} className="guide-in flex gap-2" style={delay(0.9 + i * 0.15)}>
              <Check />
              {line}
            </li>
          ))}
        </ul>
      </div>
    );
    footer = (
      <button type="button" onClick={next} className={nextBtn}>
        See My Next Steps <Arrow />
      </button>
    );
  } else if (view.mode === "result") {
    panel = (
      <div className="relative">
        <div className="pointer-events-none absolute left-1/2 top-4" aria-hidden="true">
          {confetti.map((c, i) => (
            <span
              key={i}
              className={`quiz-confetti absolute w-2.5 h-2.5 rounded-[3px] ${c.c}`}
              style={{ "--x": `${c.x}px`, "--y": `${c.y}px`, "--r": `${c.r}deg`, animationDelay: `${c.d}s` } as CSSProperties}
            />
          ))}
        </div>
        <h2 className={`${question} text-center mb-3 short:text-lg short:mb-2`}>Here is what getting started looks like for you</h2>
        <ol className="grid grid-cols-2 gap-2">
          {steps.map((s, i) => (
            <li key={s.title} className="guide-in flex gap-2 items-center tall:items-start rounded-xl bg-cream px-2.5 py-2 short:py-1" style={delay(0.3 + i * 0.15)}>
              <span className={`w-7 h-7 shrink-0 rounded-lg text-sm font-bold flex items-center justify-center ${blockColors[i % 4]} ${blockText[i % 4]}`} aria-hidden="true">
                {i + 1}
              </span>
              <span className="leading-tight">
                <span className="block text-[13px] font-bold text-dark leading-tight">{i === 1 && acceptedPlan ? `We verify your ${picks.ins} benefits` : s.title}</span>
                {stepShort[i] && <span className="hidden tall:block text-[12px] text-gray leading-snug mt-0.5">{stepShort[i]}</span>}
              </span>
            </li>
          ))}
        </ol>

        <div className="guide-in mt-3.5" style={delay(0.95)}>
          {status === "success" ? (
            <div className="text-center py-4">
              <p className="text-xl font-bold text-dark mb-2">Thank You!</p>
              <p className="text-gray text-sm mb-4">We&apos;ll call you by the next business day to talk about your child&apos;s needs.</p>
              <a href={PHONE_HREF} className="btn-primary justify-center w-full">Call Now: {PHONE}</a>
            </div>
          ) : (
            <form name="lp-lead" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} className="space-y-2">
              <p className="short:hidden font-bold text-dark text-[17px] leading-tight">Ready to talk it through? It is a free call.</p>
              <input type="hidden" name="form-name" value="lp-lead" />
              <input type="hidden" name="page" value={`${pageKey}_result`} />
              <input type="hidden" name="childAge" value={picks.age !== null ? ages[picks.age].label : ""} />
              <input type="hidden" name="insurance" value={picks.ins ?? ""} />
              <input type="hidden" name="message" value={summary} />
              <p className="hidden"><label>Don&apos;t fill this out: <input name="bot-field" /></label></p>
              <div className="space-y-2 short:space-y-0 short:grid short:grid-cols-2 short:gap-2">
                <input name="parentName" type="text" required placeholder="Your Name *" aria-label="Your Name" className={input} />
                <input name="phone" type="tel" required placeholder="Phone *" aria-label="Phone" className={input} />
              </div>
              <button type="submit" disabled={status === "sending"} className="btn-primary w-full justify-center text-lg !py-3.5 disabled:opacity-60">
                {status === "sending" ? "Sending..." : "Request My Free Call"}
              </button>
              {status === "error" && (
                <p className="text-red-600 text-sm text-center">
                  Something went wrong and your request wasn&apos;t sent. Please try again or call us at{" "}
                  <a href={PHONE_HREF} className="font-bold underline">{PHONE}</a>.
                </p>
              )}
              <p className="text-center text-[11px] leading-snug text-gray">
                No obligation. Your information stays private and is only used to contact you.{" "}
                <a href="/privacy/" className="underline">Privacy Policy</a>
              </p>
            </form>
          )}
        </div>
      </div>
    );
  }

  const filled = view.mode === "result" ? 4 : view.step + (view.mode === "answer" ? 1 : 0);
  // The photo tops the card until the first tile is tapped.
  const showPhoto = !started;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-warm-white via-blue-lightest to-cream flex flex-col min-h-[calc(100svh-36px)] pb-[73px] md:pb-10 lg:block lg:min-h-0 lg:py-12" data-track-section="Guided top">
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        {floaters.map((f) => (
          <span key={f.cls} className={`quiz-float absolute rounded-2xl ${f.cls}`} style={{ "--r0": `${f.r}deg`, "--dur": `${f.dur}s` } as CSSProperties} />
        ))}
      </div>

      {/* Phones: a blue band holds the logo and the headline, and the quiz card (with the photo as its top) overlaps it. */}
      <div className="lg:hidden shrink-0 bg-blue rounded-b-[40px] px-5 sm:px-8 pt-2.5 pb-[76px]">
        <div className="flex items-center justify-between gap-3 mb-1.5">
          <a href={homeHref} aria-label="Visit our full website">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={content.look === "pastel" ? "/logo.svg" : "/logo-on-blue.svg"} alt="Build-A-Block Therapy" className="h-[38px] tall:h-[42px] sm:h-12 -ml-0.5" />
          </a>
          <span className="shrink-0 rounded-full bg-yellow text-dark text-[11px] font-extrabold uppercase tracking-wide px-3 py-1">No wait list</span>
        </div>
        <h1 className="font-bold text-white leading-[1.12]">
          <span className="block text-[25px] tall:text-[27px] sm:text-4xl">{content.hero.h1Before}</span>
          <span className="block text-yellow text-[19px] tall:text-[20px] sm:text-2xl leading-tight mt-0.5 text-balance">{content.hero.h1Highlight}</span>
          {content.hero.h1After}
        </h1>
        {content.topLine && <p className="text-white/90 text-[13px] sm:text-base font-semibold leading-snug mt-1">{content.topLine}</p>}
      </div>

      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 -mt-[64px] lg:mt-0 flex-1 flex flex-col lg:block">
        <div className="flex-1 flex flex-col lg:grid lg:grid-cols-[5fr_6fr] gap-4 lg:gap-12 lg:items-center">
          {/* Computers: words on top, then the photo with soft edges so it sits in the page instead of on it. */}
          <div className="hidden lg:block">
            <a href={homeHref} aria-label="Visit our full website" className="inline-block mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="Build-A-Block Therapy" className="h-14" />
            </a>
            {content.hero.badge && (
              <div className="flex">
                <div className="inline-flex items-center gap-2 bg-orange/10 text-orange rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-3">
                  <span className="w-1.5 h-1.5 bg-orange rounded-full animate-pulse" />
                  {content.hero.badge}
                </div>
              </div>
            )}
            <p className="text-[2.6rem] font-display font-bold text-dark leading-[1.12] text-balance" role="heading" aria-level={1}>
              {content.hero.h1Before}
              <span className="block text-blue text-[2rem] leading-tight mt-1.5">{content.hero.h1Highlight}</span>
              {content.hero.h1After}
            </p>
            {content.topLine && (
              <p className="text-gray text-lg leading-relaxed mt-3">
                {content.topLine} <span className="font-extrabold text-orange whitespace-nowrap">No wait list.</span>
              </p>
            )}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-5">
              <a href={PHONE_HREF} className="btn-primary justify-center">Call Now: {PHONE}</a>
              <div className="flex items-center gap-2">
                <Stars />
                <span className="text-sm text-gray font-medium">{google}</span>
              </div>
            </div>
            <div className="relative mt-3 -mx-6">
              <div className="hero-soft relative w-full aspect-[3/2]">
                <HeroPhotos phone={false} />
              </div>
              <span className="quiz-float absolute left-[6%] top-[16%] w-9 h-9 rounded-xl bg-yellow shadow-md" style={{ "--r0": "-14deg", "--dur": "7s" } as CSSProperties} aria-hidden="true" />
              <span className="quiz-float absolute right-[5%] top-[26%] w-7 h-7 rounded-lg bg-orange shadow-md" style={{ "--r0": "18deg", "--dur": "8.500s" } as CSSProperties} aria-hidden="true" />
              <span className="quiz-float absolute right-[14%] bottom-[9%] w-10 h-10 rounded-xl bg-blue shadow-md" style={{ "--r0": "-22deg", "--dur": "9s" } as CSSProperties} aria-hidden="true" />
              <span className="quiz-float absolute left-[12%] bottom-[12%] w-6 h-6 rounded-lg bg-blue-light shadow-md" style={{ "--r0": "26deg", "--dur": "6.500s" } as CSSProperties} aria-hidden="true" />
            </div>
          </div>

          <div className="relative flex-1 flex flex-col lg:block">
            {/* Phones: chunky blocks peeking out from behind the card. */}
            <span className="lg:hidden quiz-float absolute -right-2 top-8 w-14 h-14 rounded-2xl bg-orange shadow-md" style={{ "--r0": "15deg", "--dur": "7s" } as CSSProperties} aria-hidden="true" />
            <span className="lg:hidden quiz-float absolute -left-3 top-[42%] w-12 h-12 rounded-xl bg-yellow shadow-md" style={{ "--r0": "-12deg", "--dur": "8.500s" } as CSSProperties} aria-hidden="true" />
            <span className="lg:hidden quiz-float absolute -right-2 bottom-3 w-12 h-12 rounded-xl bg-blue-light shadow-md" style={{ "--r0": "20deg", "--dur": "9s" } as CSSProperties} aria-hidden="true" />

            {/* Once started, phones give the card the whole space between the call bar (44px) and the bottom buttons. */}
            <div
              ref={cardRef}
              className={`relative scroll-mt-[44px] bg-white rounded-3xl shadow-xl border border-blue-light/20 overflow-hidden flex flex-col ${started ? "flex-none h-[calc(100svh-124px)] md:h-[calc(100svh-56px)] lg:h-auto" : "flex-1 lg:flex-none"}`}
            >
              {/* Phones: the photo is the top of the card until the first tile is tapped. */}
              {showPhoto && (
                <div className="lg:hidden relative grow basis-[96px] short:basis-[72px] sm:basis-[230px] min-h-[96px] short:min-h-[72px] max-h-[300px] sm:max-h-[440px]">
                  <HeroPhotos phone />
                </div>
              )}
              <div className={`shrink-0 flex items-center gap-2 px-3 ${started ? "pt-2.5" : "pt-1 lg:pt-2.5"}`}>
                {canBack ? (
                  <button type="button" onClick={back} aria-label="Back" className="w-9 h-9 rounded-full text-blue hover:bg-blue-lightest flex items-center justify-center">
                    <Arrow className="w-4 h-4 rotate-180" />
                  </button>
                ) : (
                  <span className="w-9 h-6 lg:h-9" />
                )}
                <div className="flex-1 flex items-center justify-center gap-1.5" role="img" aria-label={`Step ${Math.min(view.step + 1, 4)} of 4`}>
                  {blockColors.map((c, i) => (
                    <span key={c} className={`h-2.5 w-9 rounded-md transition-colors duration-500 ${i < filled ? `${c} guide-drop` : "bg-blue-light/30"}`} />
                  ))}
                </div>
                <span className="w-9 text-right text-[11px] font-bold text-gray pr-1">{view.mode === "result" ? "" : `${view.step + 1}/4`}</span>
              </div>
              {/* The step itself. It is sized to fit; on a very small phone it scrolls here and the button below stays put. */}
              <div className={`${started ? "flex-1" : "flex-none"} min-h-0 overflow-y-auto overscroll-contain flex flex-col`}>
                <div key={move.n} className={`${move.n === 0 ? "" : move.dir > 0 ? "quiz-in-right" : "quiz-in-left"} ${started ? "my-auto lg:my-0 pb-3" : "pb-2.5 lg:pb-3"} px-4 pt-2 sm:px-6`}>
                  {panel}
                </div>
              </div>
              {footer && <div className="shrink-0 px-4 pb-4 pt-1 sm:px-6">{footer}</div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
