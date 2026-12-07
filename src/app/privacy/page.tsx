import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Build-A-Block Therapy",
  description: "How Build-A-Block Therapy handles the information you share through this website.",
  alternates: { canonical: "/privacy/" },
};

const sections = [
  {
    h: "What we collect",
    p: [
      "When you send a form on this website, we receive what you type into it: your name, phone number and, if you choose to add them, your email, your child's age, your insurance company and your message.",
      "Like most websites, we also use Google Analytics and Google Ads to count visits and to see which pages and ads bring families to us. These tools use cookies and record general information such as the page you visited and the type of device you used.",
    ],
  },
  {
    h: "How we use it",
    p: [
      "We use what you send us to call or email you back about ABA therapy for your child, to answer your questions and to check insurance benefits when you ask us to.",
      "We do not sell your information, and we do not share it with anyone for their own marketing.",
    ],
  },
  {
    h: "Please keep forms brief",
    p: [
      "You do not need to include medical details in a website form. A name and phone number are enough for us to call you, and we can talk through everything else by phone.",
    ],
  },
  {
    h: "Who can see it",
    p: [
      "Form messages are delivered to our office through our website hosting provider and are read by the Build-A-Block team so we can respond to you.",
    ],
  },
  {
    h: "Your choices",
    p: [
      "You can ask us to correct or delete the information you sent through this website at any time. Call (305) 741-2218 or visit us at 7990 SW 117th Ave, Suite 134, Kendall, FL 33183.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <section className="pt-36 pb-20 bg-warm-white">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-bold text-dark mb-3">Privacy Policy</h1>
        <p className="text-gray text-sm mb-10">Build-A-Block Children Therapy Solutions Inc.</p>
        <div className="space-y-8">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-xl font-bold text-dark mb-3">{s.h}</h2>
              {s.p.map((para) => (
                <p key={para.slice(0, 24)} className="text-gray leading-relaxed mb-3">{para}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
