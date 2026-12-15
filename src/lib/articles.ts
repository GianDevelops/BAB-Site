/**
 * Parent-question articles. Each one answers a single question a parent would type into a search box.
 * Newest first. One is published each week.
 */
export type ArticleBlock = string | { list: string[] };
export type Article = {
  slug: string;
  title: string;
  short: string;
  description: string;
  category: string;
  date: string;
  isoDate: string;
  readTime: string;
  excerpt: string;
  /** One or two sentences that answer the question directly, shown first. */
  answer: string;
  sections: { h: string; body: ArticleBlock[] }[];
};

export const articles: Article[] = [
  {
    slug: "child-just-diagnosed-with-autism-what-to-do-first",
    title: "My Child Was Just Diagnosed With Autism. What Do I Do First?",
    short: "Just Diagnosed: What to Do First",
    description: "The first steps after an autism diagnosis in Florida: the report, insurance, therapy, school support and where to start this week.",
    category: "Parent Guide",
    date: "December 2026",
    isoDate: "2026-12-15",
    readTime: "6 min read",
    excerpt: "A diagnosis brings a lot of questions at once. You do not have to answer all of them this week. Here are the first steps, in an order that makes the rest easier.",
    answer: "Start with three things: get a copy of the full evaluation report, ask your insurance what it covers, and contact therapy providers early, because assessments and approvals take time. Everything else can follow from there.",
    sections: [
      {
        h: "First, give yourself a moment",
        body: [
          "Your child is the same child they were the day before the diagnosis. What changed is that you now have a name for what you have been seeing, and that name opens doors to services and support. It is normal to feel relief, worry and grief all in the same day.",
        ],
      },
      {
        h: "Step 1: Get the full written report",
        body: [
          "Ask the doctor or psychologist who made the diagnosis for the complete evaluation report, not only the summary. Insurance plans and therapy providers will ask for it. Keep a paper copy and a digital copy, because you will send it more than once.",
        ],
      },
      {
        h: "Step 2: Find out what your insurance covers",
        body: [
          "Many plans in Florida cover ABA therapy for children with autism, but the details depend on your plan. You can call the number on your card, or ask a provider to do a free benefits check for you. Ask about your deductible, your copay and whether prior authorization is required.",
        ],
      },
      {
        h: "Step 3: Contact therapy providers early",
        body: [
          "Starting therapy involves several steps: an intake call, an insurance approval, an assessment and a treatment plan. Reaching out soon after the diagnosis means those steps can begin while you are still learning. When you talk to a provider, it helps to ask:",
          { list: [
            "Who designs my child's plan, and are they a Board Certified Behavior Analyst?",
            "Where does therapy happen: at home, at school or in a clinic?",
            "How are parents involved, and is parent training included?",
            "How will I hear about my child's progress?",
          ] },
        ],
      },
      {
        h: "Step 4: Ask about other therapies",
        body: [
          "Many children with autism also benefit from speech therapy or occupational therapy. Ask your pediatrician whether a referral makes sense for your child. These can happen alongside ABA therapy.",
        ],
      },
      {
        h: "Step 5: Connect with early intervention and school services",
        body: [
          "In Florida, Early Steps is the state's early intervention program for children from birth to 36 months. For children ages 3 to 5, the school district's Child Find program can evaluate your child for preschool services. If your child is already in school, you can ask the school in writing for an evaluation for an Individualized Education Program, known as an IEP.",
        ],
      },
      {
        h: "You do not have to do this alone",
        body: [
          "Write your questions down as they come up, and bring them to every appointment. If you are in Miami-Dade and want to talk through where to start, our team is glad to help, in English or Spanish, whether or not you choose us.",
        ],
      },
    ],
  },
  {
    slug: "aba-therapy-cost-with-insurance-florida",
    title: "How Much Does ABA Therapy Cost With Insurance in Florida?",
    short: "ABA Therapy Cost With Insurance",
    description: "What ABA therapy costs with insurance in Florida: deductibles, copays, what state law requires and how a free benefits check works.",
    category: "Insurance & Finance",
    date: "December 2026",
    isoDate: "2026-12-08",
    readTime: "5 min read",
    excerpt: "What you pay for ABA therapy depends on three numbers in your own plan. Here is what they are, what Florida law requires, and how to find out your real cost before you commit to anything.",
    answer: "With insurance, what you pay for ABA therapy depends on your own plan: your deductible, your copay or coinsurance, and your out-of-pocket maximum. No provider can give you an honest number until someone checks those benefits, and a good provider will do that check for free.",
    sections: [
      {
        h: "The three numbers that decide your cost",
        body: [
          "Almost every plan works the same way, and three numbers do most of the work.",
          { list: [
            "Deductible: what you pay each plan year before your insurance starts paying. If part of it is already met from other medical bills, your therapy costs start lower.",
            "Copay or coinsurance: what you pay for each visit after the deductible. A copay is a flat amount. Coinsurance is a percentage of the visit.",
            "Out-of-pocket maximum: the most you can pay in a plan year. Once you reach it, covered care is paid in full for the rest of that year.",
          ] },
          "Because ABA therapy usually means several sessions a week, many families reach their out-of-pocket maximum during the year. That is why this number matters as much as the copay.",
        ],
      },
      {
        h: "What Florida law requires",
        body: [
          "Florida has an autism coverage law, the Steven A. Geller Autism Coverage Act. It requires certain health plans to cover applied behavior analysis for eligible children.",
          { list: [
            "It applies to fully insured large group plans and HMOs regulated by Florida, including the state employee plan.",
            "An eligible child is under 18, or 18 or older and still in high school, and was diagnosed with a developmental disability at age 8 or younger.",
            "The therapy has to be provided by a certified behavior analyst or another licensed professional named in the law.",
          ] },
          "Not every plan falls under the state law. Many large employers pay claims themselves, which is called a self-funded plan, and those follow federal rules. Individual and small group plans have their own rules too. Many of these plans still cover ABA therapy, but the only way to know is to check your specific plan.",
        ],
      },
      {
        h: "Other things that change what you pay",
        body: [
          { list: [
            "In-network or out-of-network: you almost always pay less with a provider that is in your plan's network.",
            "Prior authorization: most plans must approve ABA therapy before it starts, and they approve a set number of hours.",
            "The plan year: deductibles usually reset in January, so costs can be higher early in the year.",
            "A second plan: if your child is covered by two plans, the second one may pick up part of the cost.",
          ] },
        ],
      },
      {
        h: "If you do not have insurance that covers ABA",
        body: [
          "Florida's Step Up for Students scholarships can help eligible students pay for therapy, and some families choose to pay privately. We accept Step Up for Students and self-pay. We do not accept Medicaid.",
        ],
      },
      {
        h: "How a free benefits check works",
        body: [
          "You give us your insurance card. Our team calls your plan and asks about your deductible, how much of it is met, your copay or coinsurance, your out-of-pocket maximum and whether prior authorization is needed. Then we explain the answers in plain language, so you know your cost before your child's assessment is scheduled. There is no charge and no obligation.",
        ],
      },
    ],
  },
];
