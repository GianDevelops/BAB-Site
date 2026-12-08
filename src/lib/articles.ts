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
