export type LandingBlock = "settings" | "steps" | "clinic" | "founders" | "insurance" | "faq" | "concerns";

export type LandingContent = {
  lang: "en" | "es";
  /** Short id sent with the lead and the conversion event so we can tell pages apart. No personal data. */
  pageKey: string;
  hero: { badge: string; h1Before: string; h1Highlight: string; h1After: string; sub: string };
  /** Optional. When set, the page uses the video header layout instead of the standard one. */
  heroVideo?: { src: string; poster: string };
  /** Optional. When true, the form asks for insurance first (one tap), then name and phone. */
  insuranceFirst?: boolean;
  /** Optional "what is hard right now" section, shown where blocks includes "concerns". */
  concerns?: { title: string; sub: string; items: { worry: string; help: string }[] };
  blocks: LandingBlock[];
  stepsTitle: string;
  steps: { title: string; desc: string }[];
  stepsNote: string;
  faqs: { q: string; a: string }[];
  finalTitle: string;
  finalSub: string;
};

const stepsEn = [
  { title: "Free consultation", desc: "Call us or send the form. We listen, answer your questions and explain how ABA therapy works. No obligation." },
  { title: "We verify your insurance", desc: "Our team checks your benefits for you and explains what your plan covers before anything starts." },
  { title: "Assessment with a BCBA", desc: "A Board Certified Behavior Analyst gets to know your child and builds a plan around their strengths, needs and goals." },
  { title: "Therapy begins", desc: "One-on-one sessions at home, at school or in our Kendall clinic, with parent support along the way." },
];

const faqInsurance = {
  q: "Does insurance cover ABA therapy in Florida?",
  a: "Florida law requires most insurance plans to cover ABA therapy for children diagnosed with autism. We accept Cigna, Aetna, Anthem BCBS, United Healthcare, Humana, Oscar Health, AvMed, Florida Blue, Florida VPK and Step Up for Students, and we handle the insurance verification for you. We do not accept Medicaid.",
};
const faqAge = {
  q: "How early can my child start?",
  a: "We work with children and teens from 18 months to 18 years old.",
};
const faqStart = {
  q: "How long does it take to get started?",
  a: "Most families begin therapy within 2 to 4 weeks of their first contact with us. It starts with a free consultation by phone.",
};
const faqWhere = {
  q: "Where does therapy take place?",
  a: "In your home, at your child's school, or at our clinic at 7990 SW 117th Ave, Suite 134, in Kendall. Many families combine settings, and we help you decide what fits your child.",
};
const faqSpanish = {
  q: "Do you offer services in Spanish?",
  a: "Yes. Our team is bilingual in English and Spanish, so parents can take part fully in their child's care in the language they prefer.",
};
const faqWhatIsAba = {
  q: "What is ABA therapy?",
  a: "Applied Behavior Analysis (ABA) is an evidence-based therapy for children with autism. It uses positive reinforcement and step-by-step teaching to build communication, social and daily living skills, and to reduce challenging behaviors.",
};
const faqEvaluating = {
  q: "We are still waiting on an evaluation. Can we talk to you now?",
  a: "Yes. We work with children who have been diagnosed with autism and with children who are being evaluated. Call us and we will explain what you can do while you wait.",
};
const faqSwitch = {
  q: "We already have an ABA provider. Can we switch?",
  a: "Yes. Families change providers for many reasons. Call us and we will explain how the transition works with your insurance.",
};

export const generalEn: LandingContent = {
  lang: "en",
  pageKey: "lp_general",
  hero: {
    badge: "Now Accepting New Clients",
    h1Before: "ABA Therapy in Kendall & Miami, Built Around ",
    h1Highlight: "Your\u00a0Child",
    h1After: "",
    sub: "One-on-one ABA therapy for children with autism, at home, at school or in our Kendall clinic. Board-certified, bilingual team. Most insurance accepted.",
  },
  blocks: ["settings", "steps", "clinic", "insurance", "founders", "faq"],
  stepsTitle: "How Getting Started Works",
  steps: stepsEn,
  stepsNote: "Most families begin therapy within 2 to 4 weeks of their first call.",
  faqs: [faqInsurance, faqStart, faqWhere, faqAge, faqSwitch, faqSpanish],
  finalTitle: "Talk to Our Team Today",
  finalSub: "Call for a free, no-obligation consultation. We'll talk through your child's needs and verify your insurance benefits at no cost.",
};

export const diagnosisEn: LandingContent = {
  lang: "en",
  pageKey: "lp_diagnosis",
  hero: {
    badge: "Free Consultation",
    h1Before: "Your Child Was Just Diagnosed With Autism. ",
    h1Highlight: "Here's What Comes\u00a0Next.",
    h1After: "",
    sub: "A new diagnosis brings a lot of questions. We walk you through insurance, assessment and starting ABA therapy, one step at a time, in English or Spanish.",
  },
  blocks: ["steps", "settings", "faq", "insurance", "clinic", "founders"],
  stepsTitle: "Your Next Steps, One at a Time",
  steps: [
    { title: "Talk to us, free", desc: "Call or send the form. Tell us where you are in the process and we will explain your options in plain language. No obligation." },
    { title: "Have the diagnostic report handy", desc: "Most insurance plans ask for your child's evaluation before approving ABA therapy. We tell you exactly what your plan needs." },
    { title: "We verify your insurance", desc: "Our team checks your benefits for you and explains what is covered before anything starts." },
    { title: "Assessment with a BCBA", desc: "A Board Certified Behavior Analyst gets to know your child and builds a plan around their strengths, needs and goals." },
    { title: "Therapy begins", desc: "One-on-one sessions at home, at school or in our Kendall clinic, with training and support for you as a parent." },
  ],
  stepsNote: "Most families begin therapy within 2 to 4 weeks of their first call.",
  faqs: [faqWhatIsAba, faqInsurance, faqAge, faqStart, faqEvaluating, faqWhere, faqSpanish],
  finalTitle: "You Don't Have to Figure This Out Alone",
  finalSub: "Call for a free, no-obligation consultation. We'll answer your questions and explain the next steps for your family.",
};

export const settingsEn: LandingContent = {
  lang: "en",
  pageKey: "lp_settings",
  hero: {
    badge: "Now Accepting New Clients",
    h1Before: "ABA Therapy at Home, at School, or in ",
    h1Highlight: "Our Kendall\u00a0Clinic",
    h1After: "",
    sub: "Your child learns in the place that works best for them. One-on-one ABA therapy for children with autism from a board-certified, bilingual team. Most insurance accepted.",
  },
  blocks: ["settings", "clinic", "steps", "insurance", "founders", "faq"],
  stepsTitle: "How Getting Started Works",
  steps: stepsEn,
  stepsNote: "Most families begin therapy within 2 to 4 weeks of their first call.",
  faqs: [faqWhere, faqInsurance, faqStart, faqAge, faqSwitch, faqSpanish],
  finalTitle: "Find the Right Setting for Your Child",
  finalSub: "Call for a free, no-obligation consultation. We'll talk through home, school and clinic options and verify your insurance at no cost.",
};

export const generalEs: LandingContent = {
  lang: "es",
  pageKey: "lp_es",
  hero: {
    badge: "Aceptamos Nuevos Clientes",
    h1Before: "Terapia ABA en Kendall y Miami, Diseñada Para ",
    h1Highlight: "Su\u00a0Hijo",
    h1After: "",
    sub: "Terapia ABA individual para niños con autismo, en casa, en la escuela o en nuestra clínica de Kendall. Equipo bilingüe y certificado. Aceptamos la mayoría de los seguros.",
  },
  blocks: ["settings", "steps", "clinic", "insurance", "founders", "faq"],
  stepsTitle: "Cómo Empezar",
  steps: [
    { title: "Consulta gratuita", desc: "Llámenos o envíe el formulario. Le escuchamos, respondemos sus preguntas y le explicamos cómo funciona la terapia ABA. Sin compromiso." },
    { title: "Verificamos su seguro", desc: "Nuestro equipo revisa sus beneficios y le explica qué cubre su plan antes de comenzar." },
    { title: "Evaluación con una BCBA", desc: "Una analista de conducta certificada conoce a su hijo y crea un plan según sus fortalezas, necesidades y metas." },
    { title: "Comienza la terapia", desc: "Sesiones individuales en casa, en la escuela o en nuestra clínica de Kendall, con apoyo para los padres." },
  ],
  stepsNote: "La mayoría de las familias comienza la terapia entre 2 y 4 semanas después de la primera llamada.",
  faqs: [
    { q: "¿El seguro cubre la terapia ABA en Florida?", a: "La ley de Florida exige que la mayoría de los planes de seguro cubran la terapia ABA para niños con diagnóstico de autismo. Aceptamos Cigna, Aetna, Anthem BCBS, United Healthcare, Humana, Oscar Health, AvMed, Florida Blue, Florida VPK y Step Up for Students, y nos encargamos de verificar su seguro. No aceptamos Medicaid." },
    { q: "¿Cuánto tiempo toma comenzar?", a: "La mayoría de las familias comienza la terapia entre 2 y 4 semanas después del primer contacto. Todo empieza con una consulta gratuita por teléfono." },
    { q: "¿Dónde se realiza la terapia?", a: "En su hogar, en la escuela de su hijo o en nuestra clínica en 7990 SW 117th Ave, Suite 134, en Kendall. Le ayudamos a decidir qué opción es mejor para su hijo." },
    { q: "¿Desde qué edad puede empezar mi hijo?", a: "Trabajamos con niños y adolescentes desde los 18 meses hasta los 18 años." },
    { q: "¿Todo el proceso puede ser en español?", a: "Sí. Nuestro equipo es bilingüe en inglés y español, para que usted participe plenamente en el cuidado de su hijo en el idioma que prefiera." },
    { q: "¿Qué es la terapia ABA?", a: "El Análisis de Conducta Aplicado (ABA) es una terapia basada en evidencia para niños con autismo. Usa el refuerzo positivo y la enseñanza paso a paso para desarrollar la comunicación, las habilidades sociales y de la vida diaria, y reducir conductas difíciles." },
  ],
  finalTitle: "Hable Hoy con Nuestro Equipo",
  finalSub: "Llame para una consulta gratuita y sin compromiso. Hablaremos de las necesidades de su hijo y verificaremos su seguro sin costo.",
};

const faqHours = {
  q: "How many hours a week is therapy?",
  a: "It depends on your child. After the assessment, your BCBA recommends a weekly schedule based on your child's needs and your family's routine, and we go over it with you before anything starts.",
};

/** Experiment: the general page with a video header, an insurance-first form and a section on what parents are dealing with. Not used by any ad. */
export const videoTestEn: LandingContent = {
  ...generalEn,
  pageKey: "lp_video_test",
  heroVideo: { src: "/videos/social-skills-group.mp4", poster: "/videos/social-skills-group-poster.jpg" },
  insuranceFirst: true,
  blocks: ["concerns", "settings", "steps", "clinic", "insurance", "founders", "faq"],
  concerns: {
    title: "What Is the Hardest Part of Your Day Right Now?",
    sub: "Every plan starts with what your family is dealing with today. These are the things parents tell us about most, and how we help.",
    items: [
      { worry: "\u201CWe just got the diagnosis and don\u2019t know where to start.\u201D", help: "We walk you through each step, from checking your insurance to your child\u2019s first session, and answer every question along the way." },
      { worry: "\u201CHe isn\u2019t using words yet.\u201D", help: "We build communication one step at a time, whether that starts with sounds, signs, pictures or first words." },
      { worry: "\u201CThe tantrums are wearing us out.\u201D", help: "We look for what is behind the behavior and teach your child a better way to ask for what they need. Parent training shows you the same strategies." },
      { worry: "\u201CGetting dressed, meals and bedtime are a struggle.\u201D", help: "We practice daily routines in your home, where they really happen, in small steps your child can master." },
      { worry: "\u201CShe has a hard time with other kids.\u201D", help: "Our social skills groups give children a fun, guided place to practice taking turns, sharing and making friends." },
      { worry: "\u201CSchool keeps calling us.\u201D", help: "We work with your child\u2019s teachers so the same plan follows them into the classroom." },
    ],
  },
  faqs: [faqInsurance, faqStart, faqWhere, faqAge, faqHours, faqSwitch, faqSpanish],
};
