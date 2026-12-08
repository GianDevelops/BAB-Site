/**
 * One entry per service that has its own page built from the shared ServicePage layout.
 * `allServices` drives the cross-links between them.
 */
export type ServiceFaq = { q: string; a: string };
export type ServiceDetail = {
  slug: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  heading: string;
  paragraphs: string[];
  listTitle: string;
  list: string[];
  img: string;
  imgAlt: string;
  gallery?: { src: string; alt: string }[];
  formTitle?: string;
  defaultTour?: boolean;
  infoTitle?: string;
  infoText?: string;
  mapQuery?: string;
  fitTitle: string;
  fit: string[];
  faqs: ServiceFaq[];
};

export const allServices = [
  { title: "In-Home ABA Therapy", href: "/in-home-aba-therapy", desc: "One-on-one therapy in your home, built around your family's routines." },
  { title: "Clinic-Based ABA Therapy", href: "/clinic-based-aba-therapy", desc: "One-on-one therapy in our Kendall clinic, in rooms set up for learning and play." },
  { title: "School Consultation", href: "/school-consultation", desc: "Support at your child's school, working alongside teachers and staff." },
  { title: "Social Skills Groups", href: "/social-skills", desc: "Small groups where children practice communication and friendship with peers." },
  { title: "Parent Training", href: "/parent-training", desc: "Hands-on coaching so you can support your child's progress every day." },
  { title: "Telehealth Services", href: "/telehealth-aba-therapy", desc: "Parent training and support by secure video, anywhere in Florida." },
];

export const serviceDetails: Record<string, ServiceDetail> = {
  "in-home-aba-therapy": {
    slug: "in-home-aba-therapy",
    eyebrow: "In-Home ABA Therapy",
    metaTitle: "In-Home ABA Therapy in Kendall & Miami",
    metaDescription:
      "One-on-one ABA therapy for children with autism in your home, across Kendall and Miami-Dade. Free insurance check. Call (305) 741-2218.",
    h1: "In-Home ABA Therapy,",
    h1Highlight: "Where Your Child Feels Safest",
    intro:
      "A certified therapist comes to your home and works one-on-one with your child, in the place where their routines, their toys and the people they love already are.",
    heading: "Skills Learned in the Moments Your Family Lives Every Day",
    paragraphs: [
      "Mealtimes, getting dressed, playing with a brother or sister, bedtime. These are the moments where many families need the most help, and they all happen at home. In-home therapy lets us teach your child right there, so new skills become part of daily life from the start.",
      "A Board Certified Behavior Analyst (BCBA) assesses your child, writes the treatment plan and oversees it. A dedicated therapist carries out the sessions with your child, and you are coached along the way so progress continues after the therapist leaves.",
    ],
    listTitle: "What In-Home Therapy Includes",
    list: [
      "One-on-one sessions with a dedicated therapist, starting as early as 18 months",
      "Adaptive and behavioral assessments used to build a plan for your child",
      "A blend of tabletop work, natural environment teaching and play-based instruction",
      "Focus on communication, daily living skills, social interaction and behavior reduction",
      "Regular progress reports, with the plan adjusted as your child grows",
    ],
    img: "/images/stock/service-inhome.jpg",
    imgAlt: "In-home ABA therapy session with a child in Miami-Dade",
    fitTitle: "In-Home Therapy Is Often a Good Fit When",
    fit: [
      "The hardest parts of the day happen at home, like meals, bedtime or getting ready",
      "Your child is young and learns best in familiar surroundings",
      "You want to see sessions and learn the strategies yourself",
      "Getting to a clinic several times a week is hard for your family",
    ],
    faqs: [
      { q: "What areas do you serve for in-home ABA therapy?", a: "We serve families in Kendall and across Miami-Dade County. Call us at (305) 741-2218 and we will confirm that we cover your address." },
      { q: "What ages do you work with?", a: "We work with children from 18 months to 18 years old." },
      { q: "Can my child have therapy at home and in the clinic or at school?", a: "Yes. Many families combine settings, and we help you decide what fits your child." },
      { q: "Does insurance cover in-home ABA therapy?", a: "Coverage depends on your plan. We check your benefits for free and explain what you would pay before anything starts. We do not accept Medicaid." },
    ],
  },
  "clinic-based-aba-therapy": {
    slug: "clinic-based-aba-therapy",
    eyebrow: "Clinic-Based ABA Therapy",
    metaTitle: "Clinic-Based ABA Therapy in Kendall, FL",
    metaDescription:
      "One-on-one ABA therapy for children with autism at our Kendall clinic, 7990 SW 117th Ave. Tours welcome. Free insurance check. Call (305) 741-2218.",
    h1: "Clinic-Based ABA Therapy",
    h1Highlight: "in Kendall",
    intro:
      "One-on-one ABA therapy at our Kendall clinic, in rooms set up for learning and play, with our team close by.",
    heading: "A Space Built for Your Child to Learn",
    paragraphs: [
      "Some children do their best work away from the distractions of home. Our clinic gives your child a calm, structured place to learn, with a dedicated therapist and the materials for each session ready and waiting.",
      "A Board Certified Behavior Analyst (BCBA) assesses your child, writes the treatment plan and oversees it. You get regular updates and coaching, so what your child learns with us carries over to home and school.",
    ],
    listTitle: "What Clinic-Based Therapy Includes",
    list: [
      "One-on-one sessions with a dedicated therapist",
      "A structured setting with fewer distractions than home",
      "Learning and play materials chosen for your child's goals",
      "A treatment plan written and overseen by a BCBA",
      "Parent coaching and regular progress updates",
      "Easy to combine with therapy at home or at school",
    ],
    img: "/images/therapy-room-web.jpg",
    imgAlt: "ABA therapy room at Build-A-Block Therapy in Kendall, FL",
    gallery: [
      { src: "/images/bab-lobby-web.jpg", alt: "Build-A-Block Therapy lobby in Kendall, FL" },
      { src: "/images/bab-front-desk-web.jpg", alt: "Build-A-Block Therapy front desk in Kendall, FL" },
    ],
    formTitle: "Schedule a Clinic Tour",
    defaultTour: true,
    mapQuery: "Build-A-Block Therapy, 7990 SW 117th Ave Suite 134, Miami, FL 33183",
    infoTitle: "Where to Find Us",
    infoText: "7990 SW 117th Ave, Suite 134, Kendall, FL 33183. Open Monday to Friday, 9:00 AM to 6:30 PM.",
    fitTitle: "The Clinic Is Often a Good Fit When",
    fit: [
      "Your child focuses better in a quiet, structured space",
      "Home is busy, or sessions at home are hard to schedule",
      "You want your child to get used to a setting outside the home, like a classroom",
      "You would like therapy in more than one setting",
    ],
    faqs: [
      { q: "Where is the Build-A-Block Therapy clinic?", a: "Our clinic is at 7990 SW 117th Ave, Suite 134, Kendall, FL 33183. We are open Monday to Friday, 9:00 AM to 6:30 PM." },
      { q: "Can I tour the clinic before deciding?", a: "Yes. Call (305) 741-2218 or send us a message and we will set up a time for you to visit." },
      { q: "What ages do you work with?", a: "We work with children from 18 months to 18 years old." },
      { q: "Does insurance cover clinic-based ABA therapy?", a: "Coverage depends on your plan. We check your benefits for free and explain what you would pay before anything starts. We do not accept Medicaid." },
    ],
  },
  "school-consultation": {
    slug: "school-consultation",
    eyebrow: "School Consultation",
    metaTitle: "ABA School Consultation in Miami-Dade",
    metaDescription:
      "ABA support at your child's school in Miami-Dade: behavior assessments, teacher training and IEP goal support. Call (305) 741-2218.",
    h1: "School Consultation:",
    h1Highlight: "Bridging Therapy and Education",
    intro:
      "We work with your child's school so that what your child learns in therapy also shows up in the classroom.",
    heading: "One Plan Shared Between Home, Therapy and School",
    paragraphs: [
      "A child can make real progress in therapy and still struggle at school if the classroom uses a different approach. Our BCBAs work with teachers, aides and administrators so everyone is using the same strategies and working toward the same goals.",
      "We coordinate with the school on access and scheduling, and we keep you informed about what we see and what we recommend.",
    ],
    listTitle: "What School Consultation Includes",
    list: [
      "Behavioral assessments within the school setting",
      "Teacher and staff training on ABA strategies and behavior management",
      "IEP goal development, implementation support and progress monitoring",
      "Curriculum modifications suited to your child's learning style",
      "Social facilitation and peer interaction support during school hours",
    ],
    img: "/images/stock/service-school.jpg",
    imgAlt: "ABA school consultation for a child in a Miami-Dade classroom",
    fitTitle: "School Consultation Is Often a Good Fit When",
    fit: [
      "Your child does well in therapy but has a hard time in class",
      "Teachers are asking for help with behavior",
      "An IEP meeting is coming up and you want support with goals",
      "Your child needs help joining in with classmates",
    ],
    faqs: [
      { q: "Do you work with my child's school directly?", a: "Yes. With the school's agreement, our BCBAs work with teachers, aides and administrators, and we coordinate access and scheduling with the school." },
      { q: "Can you help with my child's IEP?", a: "Yes. We help develop IEP goals, support the school in carrying them out and monitor your child's progress." },
      { q: "Can school support be combined with therapy at home or in the clinic?", a: "Yes. Many families combine settings, and we help you decide what fits your child." },
      { q: "Does insurance cover ABA support at school?", a: "Coverage depends on your plan. We check your benefits for free and explain what you would pay before anything starts. We do not accept Medicaid." },
    ],
  },
  "telehealth-aba-therapy": {
    slug: "telehealth-aba-therapy",
    eyebrow: "Telehealth Services",
    metaTitle: "Telehealth ABA Therapy in Florida",
    metaDescription:
      "ABA therapy, parent training and social skills groups by secure video for families across Florida. Call (305) 741-2218.",
    h1: "Telehealth ABA Services,",
    h1Highlight: "Wherever You Are in Florida",
    intro:
      "The same team and the same quality of care, by secure video. Telehealth keeps your child's program going when meeting in person is not possible.",
    heading: "Expert Care That Comes to Your Screen",
    paragraphs: [
      "Telehealth works well for parent training, check-ins with your BCBA and some direct sessions. It is also a way for families outside Miami-Dade to work with our team.",
      "Your BCBA will tell you honestly which parts of your child's program work well by video and which are better in person.",
    ],
    listTitle: "What Telehealth Includes",
    list: [
      "Live ABA therapy sessions by secure video",
      "Virtual parent training with real-time coaching and feedback",
      "Online social skills groups",
      "Flexible scheduling that fits your family",
      "Available throughout the state of Florida",
    ],
    img: "/images/stock/service-telehealth.jpg",
    imgAlt: "Telehealth ABA therapy session by video in Florida",
    fitTitle: "Telehealth Is Often a Good Fit When",
    fit: [
      "You want parent coaching without leaving home",
      "You live in Florida but outside Miami-Dade County",
      "Travel, illness or schedules make in-person sessions hard for a while",
      "You want extra check-ins with your BCBA between visits",
    ],
    faqs: [
      { q: "Is telehealth ABA therapy available outside Miami?", a: "Yes. Our telehealth services are available throughout the state of Florida." },
      { q: "What can be done by telehealth?", a: "Parent training, check-ins with your BCBA, some direct therapy sessions and online social skills groups. Your BCBA will tell you which parts of your child's program work well by video." },
      { q: "Can telehealth be combined with in-person therapy?", a: "Yes. Many families use telehealth alongside therapy at home, at school or in our Kendall clinic." },
      { q: "Does insurance cover telehealth ABA services?", a: "Coverage depends on your plan. We check your benefits for free and explain what you would pay before anything starts. We do not accept Medicaid." },
    ],
  },
  "social-skills": {
    slug: "social-skills",
    eyebrow: "Social Skills Groups",
    metaTitle: "Social Skills Groups for Children with Autism in Kendall & Miami",
    metaDescription:
      "Social skills groups for children with autism in Kendall and Miami-Dade. Communication, friendship and emotional regulation. Call (305) 741-2218.",
    h1: "Social Skills Groups for Children with",
    h1Highlight: "Autism",
    intro:
      "Fun, structured group sessions where children practice communication, friendship-building, and emotional regulation with peers in a supportive, BCBA-supervised setting.",
    heading: "Building Friendships, One Step at a Time",
    paragraphs: [
      "Social skills don't come naturally for every child. For children with autism, reading social cues, starting conversations, sharing, taking turns, and managing emotions in group settings can be especially challenging. Our social skills groups give your child a safe, guided space to practice these critical life skills.",
      "Each group is led by a Board Certified Behavior Analyst (BCBA) and tailored to the participants' ages and developmental levels. We use evidence-based ABA techniques to teach skills in a way that feels like play, not work. Children practice with real peers in real situations, building confidence that carries over into school, home, and community settings.",
    ],
    listTitle: "What Your Child Will Practice",
    list: [
      "Starting and maintaining conversations with peers",
      "Taking turns, sharing, and cooperative play",
      "Reading facial expressions and body language",
      "Managing frustration and regulating emotions",
      "Problem-solving and conflict resolution",
      "Perspective-taking and empathy",
      "Making and keeping friends",
      "Community outings to generalize skills in real-world settings",
    ],
    img: "/images/stock/service-social.jpg",
    imgAlt: "Children in a social skills group session at Build-A-Block Therapy",
    fitTitle: "A Social Skills Group Is Often a Good Fit When",
    fit: [
      "Your child wants friends but is not sure how to join in",
      "Sharing, taking turns or losing a game often ends in frustration",
      "Your child does well one-on-one and is ready to practice with peers",
      "You want skills from therapy to carry over to school and the playground",
    ],
    faqs: [
      { q: "How are the social skills groups organized?", a: "Groups are organized by age and skill level, and each group is led by a Board Certified Behavior Analyst (BCBA)." },
      { q: "What ages do you work with?", a: "We work with children from 18 months to 18 years old. Call us and we will tell you which group fits your child." },
      { q: "Can my child join a group and also have one-on-one therapy?", a: "Yes. Many families combine a social skills group with one-on-one therapy at home, at school or in our Kendall clinic." },
      { q: "Does insurance cover social skills groups?", a: "Coverage depends on your plan. We check your benefits for free and explain what you would pay before anything starts. We do not accept Medicaid." },
    ],
  },
  "parent-training": {
    slug: "parent-training",
    eyebrow: "Parent Training",
    metaTitle: "ABA Parent Training in Kendall & Miami: Empower Your Family",
    metaDescription:
      "ABA parent training in Kendall and Miami-Dade. Learn practical strategies to support your child's progress at home. Call (305) 741-2218.",
    h1: "ABA Parent Training:",
    h1Highlight: "Empowering Your Family",
    intro:
      "You are your child's greatest advocate. Our parent training program equips you with proven ABA strategies so you can reinforce your child's progress every day, not just during therapy sessions.",
    heading: "Because You Spend More Time With Your Child Than Anyone",
    paragraphs: [
      "Your child's therapist sees them for a few hours a week. You see them every day. That's why parent training is one of the most impactful parts of any ABA therapy program. When you understand the same strategies your child's therapist uses, you can reinforce progress during meals, bedtime, outings, and everyday routines.",
      "Our BCBAs work directly with you in hands-on coaching sessions. This isn't a lecture or a handout. It's practical, real-time training where you practice techniques with your child while your BCBA provides feedback and guidance. We meet you where you are and build your confidence step by step.",
    ],
    listTitle: "What You'll Learn",
    list: [
      "How to use positive reinforcement effectively at home",
      "Strategies for improving your child's communication",
      "Techniques for reducing challenging behaviors",
      "How to teach daily living skills (dressing, eating, toileting)",
      "Creating structured routines and visual schedules",
      "Managing transitions and preventing meltdowns",
      "Promoting independence and self-help skills",
      "How to generalize therapy gains across all settings",
    ],
    img: "/images/stock/service-parent.jpg",
    imgAlt: "Parent training session at Build-A-Block Therapy",
    fitTitle: "Parent Training Helps Most When",
    fit: [
      "You want to know what to do in the moment when a hard behavior starts",
      "Progress in sessions is not yet showing up at home",
      "Routines like meals, bedtime or leaving the house are a daily struggle",
      "You want everyone at home using the same approach",
    ],
    faqs: [
      { q: "Is parent training part of my child's ABA therapy?", a: "Yes. Parent training is included as part of your child's ABA therapy program." },
      { q: "What happens in a parent training session?", a: "Your BCBA coaches you while you practice techniques with your child, and gives you feedback and guidance in real time. It is hands-on, not a lecture." },
      { q: "Can parent training be done by video?", a: "Yes. Parent training is available in person throughout Miami-Dade County and by telehealth across Florida." },
      { q: "Does insurance cover parent training?", a: "Coverage depends on your plan. We check your benefits for free and explain what you would pay before anything starts. We do not accept Medicaid." },
    ],
  },
};
