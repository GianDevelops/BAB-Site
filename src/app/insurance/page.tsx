import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTABanner from "@/components/CTABanner";
import ServiceLeadForm from "@/components/ServiceLeadForm";
import { MobileCtaBar } from "@/components/LeadCta";
import { GOOGLE_LISTING_URL } from "@/lib/googleReviews";

export const metadata: Metadata = {
  title: "Insurance Accepted for ABA Therapy in Kendall & Miami",
  description:
    "Build-A-Block Therapy accepts Cigna, Aetna, Anthem BCBS, United Healthcare, Humana, Oscar, AvMed and Florida Blue. Free benefits check.",
  alternates: { canonical: "https://buildablocktherapy.com/insurance/" },
};

const insuranceProviders = [
  { name: "Cigna", logo: "/images/insurance/cigna.png" },
  { name: "Aetna", logo: "/images/insurance/aetna.png" },
  { name: "Florida Blue", logo: "/images/insurance/floridablue.png" },
  { name: "Anthem BCBS", logo: "/images/insurance/anthem.png" },
  { name: "AvMed", logo: "/images/insurance/avmed.png" },
  { name: "Oscar Health", logo: "/images/insurance/oscar.png" },
  { name: "Humana", logo: "/images/insurance/humana.png" },
  { name: "United Healthcare", logo: "/images/insurance/uhc.png" },
  { name: "Florida VPK", logo: "/images/insurance/vpk.png" },
  { name: "Step Up for Students", logo: "/images/insurance/stepup.svg" },
];

const steps = [
  { title: "Tell us your insurance", desc: "Tap your plan in the form or call us. All we need to start is your name and phone number." },
  { title: "We call your plan", desc: "Our team asks about your deductible, how much of it is met, your copay or coinsurance, your out-of-pocket maximum and whether prior authorization is needed." },
  { title: "We explain your cost", desc: "You hear the answers in plain language, so you know what you would pay before your child's assessment is scheduled." },
];

const faqs = [
  { q: "Which insurance plans do you accept for ABA therapy?", a: "We accept Cigna, Aetna, Florida Blue, Anthem BCBS, AvMed, Oscar Health, Humana and United Healthcare. We also accept Florida VPK and Step Up for Students scholarships." },
  { q: "Do you accept Medicaid?", a: "No. We do not accept Medicaid." },
  { q: "Does my plan cover ABA therapy?", a: "It depends on your specific plan. Many plans cover ABA therapy for children with autism, but the only way to know is to check your benefits. We do that for free." },
  { q: "How much will I pay?", a: "What you pay depends on your deductible, your copay or coinsurance and your out-of-pocket maximum. We check those numbers with your plan and explain them before anything starts." },
  { q: "What if my insurance is not listed, or I do not have insurance?", a: "Call us at (305) 741-2218. We can tell you whether we work with your plan, and we accept Step Up for Students scholarships and self-pay." },
  { q: "Does the benefits check cost anything?", a: "No. The benefits check is free and there is no obligation." },
];

export default function InsurancePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Insurance", href: "/insurance" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="relative pt-32 pb-16 bg-gradient-to-br from-blue-lightest via-warm-white to-cream">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <span className="text-orange font-semibold text-sm uppercase tracking-wider">Insurance Accepted</span>
          <h1 className="text-4xl md:text-5xl font-bold text-dark mt-3 mb-6">
            Find Out What Your <span className="text-blue">Insurance Covers</span>
          </h1>
          <p className="text-gray text-lg max-w-2xl mx-auto leading-relaxed text-balance">
            We work with most major insurance plans for ABA therapy, and we check your benefits for free so you know your cost before anything starts.
          </p>
          <a href={GOOGLE_LISTING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-dark">
            <span className="text-yellow text-lg tracking-tight" aria-hidden="true">★★★★★</span>
            Rated 5.0 on Google
          </a>
        </div>
      </section>

      <section className="py-16 bg-warm-white">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">Insurance We Accept</h2>
              <div className="grid grid-cols-2 gap-4 mb-5">
                {insuranceProviders.map((provider) => (
                  <div key={provider.name} className="bg-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2 shadow-sm border border-blue-light/20 min-h-[96px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={provider.logo} alt={`${provider.name} logo`} className="h-8 w-auto object-contain max-w-[120px]" loading="lazy" />
                    <span className="text-[11px] font-semibold text-gray text-center leading-tight">{provider.name}</span>
                  </div>
                ))}
              </div>
              <p className="text-gray text-sm leading-relaxed text-pretty">
                We do not accept Medicaid. If your plan is not listed, call us at{" "}
                <a href="tel:+13057412218" className="text-blue font-semibold">(305) 741-2218</a> and we will tell you whether we work with it.
              </p>

              <h2 className="text-2xl md:text-3xl font-bold text-dark mt-12 mb-6">How the Free Benefits Check Works</h2>
              <div className="space-y-5">
                {steps.map((step, i) => (
                  <div key={step.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue/10 rounded-xl flex items-center justify-center shrink-0">
                      <span className="text-blue font-bold text-lg">{i + 1}</span>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-dark mb-1">{step.title}</h3>
                      <p className="text-gray text-sm leading-relaxed text-pretty">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 order-first lg:order-last">
              <ServiceLeadForm pageKey="insurance" title="Check My Insurance for Free" submitLabel="Check My Insurance" />
              <div className="bg-cream rounded-3xl p-8">
                <h3 className="text-lg font-bold text-dark mb-3">Want to Understand the Numbers First?</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="/blog/aba-therapy-cost-with-insurance-florida" className="text-blue font-semibold text-sm hover:text-orange transition-colors">
                      How Much Does ABA Therapy Cost With Insurance in Florida? →
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/does-insurance-cover-aba-therapy-florida" className="text-blue font-semibold text-sm hover:text-orange transition-colors">
                      Does Insurance Cover ABA Therapy in Florida? →
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12">
          <h2 className="text-2xl md:text-3xl font-bold text-dark mb-8 text-center">Questions Parents Ask</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="bg-white rounded-2xl p-6 shadow-sm border border-blue-light/20">
                <h3 className="text-base font-bold text-dark mb-2">{f.q}</h3>
                <p className="text-gray text-sm leading-relaxed text-pretty">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner buttonHref="#consultation" />
      <MobileCtaBar pageKey="insurance" formId="consultation" />
    </>
  );
}
