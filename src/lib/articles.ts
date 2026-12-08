/**
 * Parent-question articles. Each one answers a single question a parent would type into a search box.
 * Drafts written for review by a BCBA before they are treated as final.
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
    isoDate: "2026-12-07",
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
  {
    slug: "child-just-diagnosed-with-autism-what-to-do-first",
    title: "My Child Was Just Diagnosed With Autism. What Do I Do First?",
    short: "Just Diagnosed: What to Do First",
    description: "The first steps after an autism diagnosis in Florida: the report, insurance, therapy, school support and where to start this week.",
    category: "Parent Guide",
    date: "December 2026",
    isoDate: "2026-12-07",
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
    slug: "aba-therapy-at-home-school-or-clinic",
    title: "ABA Therapy at Home, at School or in a Clinic: Which Is Right for My Child?",
    short: "Home, School or Clinic",
    description: "How ABA therapy differs at home, at school and in a clinic, who each setting suits, and how families combine them.",
    category: "Parent Guide",
    date: "December 2026",
    isoDate: "2026-12-07",
    readTime: "5 min read",
    excerpt: "ABA therapy can happen in your living room, in a classroom or in a clinic. Each setting is good at different things. Here is how to think about which one fits your child and your family.",
    answer: "There is no single best setting. The right one is where your child's most important goals actually come up: home for daily routines, school for classroom and peer skills, and a clinic for structured learning and social practice. Many children do best with a combination.",
    sections: [
      {
        h: "Therapy at home",
        body: [
          "At home, your child learns in the place where daily life happens. This is often the best fit for goals like getting dressed, mealtimes, bedtime, toileting and communication with family members.",
          { list: [
            "You can watch sessions and learn the same strategies the therapist uses.",
            "Skills are practiced with your child's own toys, rooms and routines.",
            "It can be easier for young children and for families with a full schedule.",
          ] },
          "The home also has distractions, and an adult needs to be present during sessions.",
        ],
      },
      {
        h: "Therapy at school",
        body: [
          "At school, a therapist supports your child in the classroom when the school allows it. This fits goals like following class routines, staying with a task, taking part in group activities and getting along with classmates.",
          { list: [
            "Skills are practiced where your child needs them during the school day.",
            "The behavior analyst can work with teachers so everyone responds the same way.",
            "It can support the goals in your child's IEP.",
          ] },
          "Each school has its own rules about outside providers, so ask the school early.",
        ],
      },
      {
        h: "Therapy in a clinic",
        body: [
          "A clinic is a space set up for learning, with materials on hand and a team nearby. It fits goals that need structure, and it gives children a chance to practice with other children.",
          { list: [
            "Fewer distractions than home for children who need a calm, organized space.",
            "Social skills groups and play with peers.",
            "A behavior analyst and other staff are close by during sessions.",
          ] },
          "It does mean travel, and skills learned in the clinic still need to be practiced at home.",
        ],
      },
      {
        h: "How to decide",
        body: [
          "Start with the two or three things that would make the biggest difference in your child's day, and ask where those things happen. Then think about your family's schedule and what your insurance plan approves. Your behavior analyst will recommend a setting after the assessment, and the plan can change as your child grows.",
        ],
      },
      {
        h: "You can combine them",
        body: [
          "Many families use more than one setting, for example home sessions during the week and a social skills group at the clinic. At Build-A-Block Therapy we offer all three: in your home, at your child's school and in our Kendall clinic.",
        ],
      },
    ],
  },
  {
    slug: "how-many-hours-of-aba-therapy-does-a-child-need",
    title: "How Many Hours of ABA Therapy Does a Child Need?",
    short: "How Many Hours of ABA",
    description: "How ABA therapy hours are decided: focused and comprehensive programs, what guidelines say and what shapes your child's schedule.",
    category: "ABA Basics",
    date: "December 2026",
    isoDate: "2026-12-07",
    readTime: "4 min read",
    excerpt: "There is no one number that fits every child. Hours are recommended after an assessment and depend on your child's goals. Here is how that recommendation is made.",
    answer: "It depends on the child. Professional guidelines describe focused programs of about 10 to 25 hours a week for a small number of goals, and comprehensive programs of about 30 to 40 hours a week for children who need support across many areas. A behavior analyst recommends the hours for your child after an assessment.",
    sections: [
      {
        h: "Focused and comprehensive programs",
        body: [
          "Practice guidelines from the Council of Autism Service Providers describe two broad kinds of ABA programs.",
          { list: [
            "Focused ABA works on a limited number of goals, such as communication, a daily living skill or a specific challenging behavior. It generally ranges from 10 to 25 hours a week.",
            "Comprehensive ABA works across many areas of development at once and is often used with young children. It generally ranges from 30 to 40 hours a week.",
          ] },
          "These are ranges, not rules. The guidelines are clear that hours should be set for each child individually.",
        ],
      },
      {
        h: "What shapes your child's hours",
        body: [
          { list: [
            "Your child's age and how many areas need support.",
            "How urgent the goals are, for example safety concerns.",
            "School and other therapies already in your child's week.",
            "What your family can realistically keep up with.",
            "The hours your insurance plan approves.",
          ] },
        ],
      },
      {
        h: "Who decides",
        body: [
          "A Board Certified Behavior Analyst recommends hours after assessing your child and talking with you. That recommendation goes into a treatment plan, which most insurance plans review before approving a set number of hours. You are part of the decision. A good provider explains why they recommend what they do and listens to what works for your family.",
        ],
      },
      {
        h: "Hours change over time",
        body: [
          "Plans are reviewed regularly. As your child meets goals, hours often go down or the focus shifts. Parent training is part of the picture too: the more comfortable you are using the same strategies at home, the more your child practices outside of sessions.",
        ],
      },
      {
        h: "Questions to ask a provider",
        body: [
          { list: [
            "How did you arrive at the hours you are recommending?",
            "What would change if we did fewer hours?",
            "How often will we review the plan together?",
            "What does a typical week look like for a child like mine?",
          ] },
        ],
      },
    ],
  },
  {
    slug: "what-happens-in-a-first-aba-assessment",
    title: "What Happens in a First ABA Assessment?",
    short: "First ABA Assessment",
    description: "What to expect at your child's first ABA assessment: before, during and after, how long it takes and how to prepare.",
    category: "ABA Basics",
    date: "December 2026",
    isoDate: "2026-12-07",
    readTime: "5 min read",
    excerpt: "The first assessment is how a behavior analyst gets to know your child and builds a plan. Here is what happens before, during and after, and how to get ready.",
    answer: "In a first ABA assessment, a Board Certified Behavior Analyst talks with you, spends time with your child, and looks at skills like communication, play and daily routines. The result is a written treatment plan with goals and recommended hours. Nothing about it is a test your child can fail.",
    sections: [
      {
        h: "Before the assessment",
        body: [
          { list: [
            "Intake: a short call about your child, your concerns and your schedule.",
            "Paperwork: your child's diagnostic report and insurance information.",
            "Approval: many plans must authorize the assessment before it is scheduled, and the provider usually handles that request.",
          ] },
        ],
      },
      {
        h: "During the assessment",
        body: [
          "The assessment usually has three parts, which may happen in one visit or over a few.",
          { list: [
            "A conversation with you about your child's history, strengths, daily routines and what you most want help with.",
            "Time with your child. The behavior analyst plays and interacts with your child to see how they communicate, play and respond.",
            "A look at specific skills. Analysts often use structured tools for this, such as the VB-MAPP, the ABLLS-R or the Vineland, depending on your child's age and needs.",
          ] },
          "If challenging behavior is a concern, the analyst will also ask when it happens and what tends to come before and after it. This helps them understand what your child is trying to communicate.",
        ],
      },
      {
        h: "After the assessment",
        body: [
          "The behavior analyst writes a treatment plan. It describes your child's current skills, sets specific goals, and recommends weekly hours and where therapy should happen. They go over it with you, and you can ask for changes. The plan is then sent to your insurance for approval before therapy begins.",
        ],
      },
      {
        h: "How to prepare",
        body: [
          { list: [
            "Bring or send the diagnostic report and your insurance card.",
            "Write down your top three concerns and a few things your child loves.",
            "Pick a time of day when your child is usually rested and fed.",
            "Bring a favorite toy or snack.",
            "Tell the analyst about a typical day, including the hard parts.",
          ] },
        ],
      },
      {
        h: "What parents often worry about",
        body: [
          "Many parents worry that their child will not cooperate, or will have a hard day. That is fine. Behavior analysts expect it, and seeing a hard moment is useful. The goal is to understand your child as they are, so the plan fits them.",
        ],
      },
    ],
  },
];
