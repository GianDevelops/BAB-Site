export type LandingBlock = "settings" | "steps" | "clinic" | "founders" | "insurance" | "faq" | "concerns" | "reviews";

export type LandingContent = {
  lang: "en" | "es";
  /** Short id sent with the lead and the conversion event so we can tell pages apart. No personal data. */
  pageKey: string;
  /** City ad pages other than Kendall: the clinic is "our clinic" with its Miami postal address. */
  clinicGeneric?: boolean;
  /** Replaces the shared line under the headline on phones. */
  topLine?: string;
  hero: { badge: string; h1Before: string; h1Highlight: string; h1After: string; sub: string };
  /** Optional. When set, the page uses the video header layout instead of the standard one. */
  heroVideo?: { src: string; poster: string };
  /** Optional. When true, the form asks for insurance first (one tap), then name and phone. */
  insuranceFirst?: boolean;
  /** Optional "what is hard right now" section, shown where blocks includes "concerns". */
  concerns?: { title: string; sub: string; items: { worry: string; help: string }[] };
  /** Preview only. When true, the "concerns" block becomes the tap-through guide (English pages). */
  guide?: boolean;
  /** Test only. "pastel" shows the same page with softer colors, so the two looks can be compared. */
  look?: "pastel";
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
  a: "Many insurance plans cover ABA therapy for children with autism, and Florida law requires it for certain plans. We accept Cigna, Aetna, Anthem BCBS, United Healthcare, Humana, Oscar Health, AvMed, Florida Blue, Florida VPK and Step Up for Students, and we check your benefits for free so you know where you stand. We do not accept Medicaid.",
};
const faqAge = {
  q: "How early can my child start?",
  a: "We work with children and teens from 18 months to 18 years old.",
};
const faqStart = {
  q: "How long does it take to get started?",
  a: "It starts with a free consultation by phone. From there we verify your insurance and schedule your child's assessment, and we give you a clear timeline on that first call.",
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


const videoEn = { src: "/videos/social-skills-group-full.mp4", poster: "/videos/social-skills-group-full-poster.jpg" };

const faqHours = {
  q: "How many hours a week is therapy?",
  a: "It depends on your child. After the assessment, your BCBA recommends a weekly schedule based on your child's needs and your family's routine, and we go over it with you before anything starts.",
};

export const concernsEn = {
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
  };

export const concernsEs = {
  title: "\u00bfCu\u00e1l Es la Parte M\u00e1s Dif\u00edcil de Su D\u00eda en Este Momento?",
  sub: "Cada plan comienza con lo que su familia est\u00e1 viviendo hoy. Esto es lo que m\u00e1s nos cuentan los padres, y c\u00f3mo ayudamos.",
  items: [
    { worry: "\u201CAcabamos de recibir el diagn\u00f3stico y no sabemos por d\u00f3nde empezar.\u201D", help: "Le guiamos en cada paso, desde verificar su seguro hasta la primera sesi\u00f3n de su hijo, y respondemos todas sus preguntas." },
    { worry: "\u201CTodav\u00eda no usa palabras.\u201D", help: "Desarrollamos la comunicaci\u00f3n paso a paso, ya sea que comience con sonidos, se\u00f1as, im\u00e1genes o primeras palabras." },
    { worry: "\u201CLas rabietas nos tienen agotados.\u201D", help: "Buscamos qu\u00e9 hay detr\u00e1s de la conducta y le ense\u00f1amos a su hijo una mejor manera de pedir lo que necesita. En el entrenamiento para padres usted aprende las mismas estrategias." },
    { worry: "\u201CVestirse, comer y la hora de dormir son una lucha.\u201D", help: "Practicamos las rutinas diarias en su hogar, donde realmente ocurren, en pasos peque\u00f1os que su hijo puede dominar." },
    { worry: "\u201CLe cuesta relacionarse con otros ni\u00f1os.\u201D", help: "Nuestros grupos de habilidades sociales ofrecen un espacio divertido y guiado para practicar turnos, compartir y hacer amigos." },
    { worry: "\u201CDe la escuela nos llaman a cada rato.\u201D", help: "Trabajamos con los maestros de su hijo para que el mismo plan lo acompa\u00f1e en el sal\u00f3n de clases." },
  ],
};

export const generalEn: LandingContent = {
  lang: "en",
  pageKey: "lp_general",
  heroVideo: videoEn,
  insuranceFirst: false,
  concerns: concernsEn,
  topLine: "No wait list. We accept Cigna, Aetna, Florida Blue and most major insurance, and we check your benefits for free.",
  hero: {
    badge: "ABA Therapy in Miami",
    h1Before: "Helping Your Child ",
    h1Highlight: "Communicate, Connect and\u00a0Grow",
    h1After: "",
    sub: "One-on-one ABA therapy for children with autism, at home, at school or in our Kendall clinic. No wait list. Board-certified, bilingual team. Most insurance accepted.",
  },
  blocks: ["concerns", "reviews", "settings", "steps", "clinic", "insurance", "founders", "faq"],
  stepsTitle: "How Getting Started Works",
  steps: stepsEn,
  stepsNote: "",
  faqs: [faqInsurance, faqStart, faqWhere, faqAge, faqHours, faqSwitch, faqSpanish],
  finalTitle: "Talk to Our Team Today",
  finalSub: "Call for a free, no-obligation consultation. We'll talk through your child's needs and verify your insurance benefits at no cost.",
};

export const diagnosisEn: LandingContent = {
  lang: "en",
  pageKey: "lp_diagnosis",
  heroVideo: videoEn,
  insuranceFirst: false,
  concerns: concernsEn,
  hero: {
    badge: "Free Consultation",
    h1Before: "Your Child Was Just Diagnosed With Autism. ",
    h1Highlight: "Here's What Comes\u00a0Next.",
    h1After: "",
    sub: "A new diagnosis brings a lot of questions. We walk you through insurance, assessment and starting ABA therapy, one step at a time, in English or Spanish.",
  },
  blocks: ["concerns", "reviews", "steps", "settings", "faq", "insurance", "clinic", "founders"],
  stepsTitle: "Your Next Steps, One at a Time",
  steps: [
    { title: "Talk to us, free", desc: "Call or send the form. Tell us where you are in the process and we will explain your options in plain language. No obligation." },
    { title: "Have the diagnostic report handy", desc: "Most insurance plans ask for your child's evaluation before approving ABA therapy. We tell you exactly what your plan needs." },
    { title: "We verify your insurance", desc: "Our team checks your benefits for you and explains what is covered before anything starts." },
    { title: "Assessment with a BCBA", desc: "A Board Certified Behavior Analyst gets to know your child and builds a plan around their strengths, needs and goals." },
    { title: "Therapy begins", desc: "One-on-one sessions at home, at school or in our Kendall clinic, with training and support for you as a parent." },
  ],
  stepsNote: "",
  faqs: [faqWhatIsAba, faqInsurance, faqAge, faqHours, faqStart, faqEvaluating, faqWhere, faqSpanish],
  finalTitle: "You Don't Have to Figure This Out Alone",
  finalSub: "Call for a free, no-obligation consultation. We'll answer your questions and explain the next steps for your family.",
};

export const settingsEn: LandingContent = {
  lang: "en",
  pageKey: "lp_settings",
  heroVideo: videoEn,
  insuranceFirst: false,
  concerns: concernsEn,
  hero: {
    badge: "Now Accepting New Clients",
    h1Before: "ABA Therapy at Home, at School, or in ",
    h1Highlight: "Our Kendall\u00a0Clinic",
    h1After: "",
    sub: "Your child learns in the place that works best for them. One-on-one ABA therapy for children with autism from a board-certified, bilingual team. Most insurance accepted.",
  },
  blocks: ["settings", "concerns", "reviews", "clinic", "steps", "insurance", "founders", "faq"],
  stepsTitle: "How Getting Started Works",
  steps: stepsEn,
  stepsNote: "",
  faqs: [faqWhere, faqInsurance, faqStart, faqAge, faqHours, faqSwitch, faqSpanish],
  finalTitle: "Find the Right Setting for Your Child",
  finalSub: "Call for a free, no-obligation consultation. We'll talk through home, school and clinic options and verify your insurance at no cost.",
};

export const generalEs: LandingContent = {
  lang: "es",
  pageKey: "lp_es",
  heroVideo: videoEn,
  insuranceFirst: false,
  concerns: concernsEs,
  topLine: "Sin lista de espera. Aceptamos Cigna, Aetna, Florida Blue y la mayoría de los seguros principales, y verificamos sus beneficios sin costo.",
  hero: {
    badge: "Terapia ABA en Miami",
    h1Before: "Ayudamos a Su Hijo a ",
    h1Highlight: "Comunicarse, Conectar y\u00a0Crecer",
    h1After: "",
    sub: "Terapia ABA individual para niños con autismo, en casa, en la escuela o en nuestra clínica de Kendall. Sin lista de espera. Equipo bilingüe y certificado. Aceptamos la mayoría de los seguros.",
  },
  blocks: ["concerns", "reviews", "settings", "steps", "clinic", "insurance", "founders", "faq"],
  stepsTitle: "Cómo Empezar",
  steps: [
    { title: "Consulta gratuita", desc: "Llámenos o envíe el formulario. Le escuchamos, respondemos sus preguntas y le explicamos cómo funciona la terapia ABA. Sin compromiso." },
    { title: "Verificamos su seguro", desc: "Nuestro equipo revisa sus beneficios y le explica qué cubre su plan antes de comenzar." },
    { title: "Evaluación con una BCBA", desc: "Una analista de conducta certificada conoce a su hijo y crea un plan según sus fortalezas, necesidades y metas." },
    { title: "Comienza la terapia", desc: "Sesiones individuales en casa, en la escuela o en nuestra clínica de Kendall, con apoyo para los padres." },
  ],
  stepsNote: "",
  faqs: [
    { q: "¿El seguro cubre la terapia ABA en Florida?", a: "Muchos planes de seguro cubren la terapia ABA para niños con autismo, y la ley de Florida lo exige para ciertos planes. Aceptamos Cigna, Aetna, Anthem BCBS, United Healthcare, Humana, Oscar Health, AvMed, Florida Blue, Florida VPK y Step Up for Students, y verificamos sus beneficios sin costo para que sepa cuál es su situación. No aceptamos Medicaid." },
    { q: "¿Cuánto tiempo toma comenzar?", a: "Todo empieza con una consulta gratuita por teléfono. Después verificamos su seguro y programamos la evaluación de su hijo, y en esa primera llamada le damos un plazo claro." },
    { q: "¿Dónde se realiza la terapia?", a: "En su hogar, en la escuela de su hijo o en nuestra clínica en 7990 SW 117th Ave, Suite 134, en Kendall. Le ayudamos a decidir qué opción es mejor para su hijo." },
    { q: "¿Desde qué edad puede empezar mi hijo?", a: "Trabajamos con niños y adolescentes desde los 18 meses hasta los 18 años." },
    { q: "¿Cuántas horas a la semana es la terapia?", a: "Depende de su hijo. Después de la evaluación, su BCBA recomienda un horario semanal según las necesidades de su hijo y la rutina de su familia, y lo revisamos con usted antes de comenzar." },
    { q: "¿Todo el proceso puede ser en español?", a: "Sí. Nuestro equipo es bilingüe en inglés y español, para que usted participe plenamente en el cuidado de su hijo en el idioma que prefiera." },
    { q: "¿Qué es la terapia ABA?", a: "El Análisis de Conducta Aplicado (ABA) es una terapia basada en evidencia para niños con autismo. Usa el refuerzo positivo y la enseñanza paso a paso para desarrollar la comunicación, las habilidades sociales y de la vida diaria, y reducir conductas difíciles." },
  ],
  finalTitle: "Hable Hoy con Nuestro Equipo",
  finalSub: "Llame para una consulta gratuita y sin compromiso. Hablaremos de las necesidades de su hijo y verificaremos su seguro sin costo.",
};

/** City pages in ad mode use the same template as the landing pages, with the city in the headline. */
export function areaLanding(city: string, slug: string): LandingContent {
  // Someone who searched for another city should not meet "Kendall" before they decide to call.
  const generic = slug !== "kendall";
  const clinic = generic ? "our clinic" : "our Kendall clinic";
  const plain = (text: string) =>
    generic
      ? text.replace("our Kendall clinic", "our clinic").replace("Suite 134, in Kendall.", "Suite 134, Miami, FL 33183.")
      : text;
  return {
    ...generalEn,
    pageKey: `area_${slug}`,
    clinicGeneric: generic,
    steps: generalEn.steps.map((s) => ({ ...s, desc: plain(s.desc) })),
    faqs: generalEn.faqs.map((f) => ({ ...f, a: plain(f.a) })),
    hero: {
      // The city sits in the small label so the headline can carry the promise.
      badge: `ABA Therapy in ${city}`,
      h1Before: "Helping Your Child ",
      h1Highlight: "Communicate, Connect and\u00a0Grow",
      h1After: "",
      sub: `One-on-one ABA therapy for children with autism in ${city}, at home, at school or in ${clinic}. No wait list. Board-certified, bilingual team. Most insurance accepted.`,
    },
  };
}
