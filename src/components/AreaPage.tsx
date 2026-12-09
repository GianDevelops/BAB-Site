import Link from "next/link";
import CTABanner from "@/components/CTABanner";
import Breadcrumbs from "@/components/Breadcrumbs";
import LeadForm from "@/components/LeadForm";
import LandingPage from "@/components/LandingPage";
import { areaLanding } from "@/components/landingContent";
import { HeroCta, MobileCtaBar } from "@/components/LeadCta";
import ClinicVideo from "@/components/ClinicVideo";
import { areaLocal } from "@/lib/areaLocal";
import { googleReviews, reviewText, GOOGLE_LISTING_URL } from "@/lib/googleReviews";

interface AreaPageProps {
  city: string;
  slug: string;
  intro: string;
  description: string;
  nearby: string[];
  mapQuery: string;
  /** Extra questions specific to this city, shown after the three standard ones. */
  extraFaqs?: { q: string; a: string }[];
  /** Neighborhoods and ZIP codes, for the city where that local detail matters most. */
  local?: { title: string; intro: string; neighborhoods: string[]; zips: string[] };
  /** Show the three real Google reviews on this page. */
  showReviews?: boolean;
  /** Show the clinic (photos and the group video) right under the header instead of near the bottom. */
  clinicFirst?: boolean;
}

const services = [
  { title: "In-Home ABA Therapy", href: "/in-home-aba-therapy", desc: "One-on-one therapy sessions in your home, tailored to your child's unique needs and goals." },
  { title: "Clinic-Based ABA Therapy", href: "/clinic-based-aba-therapy", desc: "One-on-one therapy at our clinic, in rooms set up for learning and play." },
  { title: "Social Skills Groups", href: "/social-skills", desc: "Structured group sessions where children practice communication, friendship-building, and emotional regulation." },
  { title: "Parent Training", href: "/parent-training", desc: "Hands-on coaching in ABA strategies so you can support your child's progress every day." },
  { title: "School Consultation", href: "/school-consultation", desc: "We collaborate with your child's school on IEP goals, behavior plans, and staff training." },
    { title: "Telehealth Services", href: "/telehealth-aba-therapy", desc: "Virtual ABA therapy and parent training sessions from the comfort of your home." },
];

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

function listWithAnd(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export default function AreaPage({ city, slug, intro, description, nearby, mapQuery, extraFaqs: givenFaqs, local: givenLocal, showReviews = true, clinicFirst = true }: AreaPageProps) {
  // Only the Kendall page names Kendall. Elsewhere the clinic is "our clinic" with its Miami postal address,
  // so the location never reads as a reason not to call.
  const clinicWord = slug === "kendall" ? "Kendall Clinic" : "Clinic";
  const clinicAddress = `7990 SW 117th Ave, Suite 134, ${slug === "kendall" ? "Kendall" : "Miami"}, FL 33183`;

  // Pages that do not pass their own local details get them from the shared list, written for that city.
  const fromList = areaLocal[slug];
  const local =
    givenLocal ??
    (fromList && {
      title: `Areas We Serve in ${city}`,
      intro: `Our therapists travel to homes and schools in and around ${city}.`,
      neighborhoods: fromList.neighborhoods,
      zips: fromList.zips,
    });
  const extraFaqs =
    givenFaqs ??
    (fromList
      ? [
          { q: `Which areas of ${city} do you serve?`, a: `We serve families in and around ${city}, including ${listWithAnd(fromList.neighborhoods)}.` },
          { q: `Where is your clinic, and can ${city} families use it?`, a: `Our clinic is at ${clinicAddress}, open Monday to Friday, 9:00 AM to 6:30 PM. ${city} families are welcome there, and we also come to homes and schools in ${city}, so you can choose what works for your family.` },
          { q: `Can you work with my child's school in ${city}?`, a: `Yes. With the school's agreement, our BCBAs work with teachers and staff in ${city} so the same strategies are used in the classroom and in therapy.` },
          { q: `What ages do you work with in ${city}?`, a: "We work with children from 18 months to 18 years old." },
          { q: "Do you accept Medicaid?", a: "No. We do not accept Medicaid. We accept most major private insurance plans, Step Up for Students scholarships and self-pay, and we check your benefits for free." },
        ]
      : []);

  const faqs = [
    {
      q: `Do you provide in-home ABA therapy in ${city}?`,
      a: `Yes! Build-A-Block Therapy provides in-home ABA therapy throughout ${city} and surrounding areas of Miami-Dade County. Our BCBAs and RBTs travel directly to your home so your child can learn in a comfortable, familiar environment.`,
    },
    {
      q: `What insurance do you accept for ABA therapy in ${city}?`,
      a: `We accept most major insurance plans including Cigna, Aetna, Anthem BCBS, United Healthcare, Humana, Oscar Health, AvMed, Florida Blue, Florida VPK, and Step Up for Students. Our team handles insurance verification for ${city} families to make the process easy.`,
    },
    {
      q: `How do I get started with ABA therapy in ${city}?`,
      a: `Getting started is simple. Call us at (305) 741-2218 or fill out our contact form for a free consultation. We'll discuss your child's needs, verify your insurance, and create a personalized treatment plan.`,
    },
    ...extraFaqs,
  ];

  const clinicPhotos = [
    { src: "/images/bab-lobby-web.jpg", alt: "Build-A-Block Therapy lobby in Kendall, FL" },
    { src: "/images/bab-front-desk-web.jpg", alt: "Build-A-Block Therapy front desk in Kendall, FL" },
    { src: "/images/therapy-room-web.jpg", alt: "Build-A-Block ABA therapy room in Kendall, FL" },
  ];
  const clinicText = (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">Visit Our {clinicWord}</h2>
      <p className="text-gray leading-relaxed mb-4">
        Our clinic was designed with your child in mind: bright colors, organized play areas and a welcoming
        atmosphere where children feel comfortable from the moment they walk in.
      </p>
      <p className="text-dark text-sm font-semibold">{clinicAddress}</p>
      <p className="text-gray text-sm">Mon–Fri 9AM–6:30PM</p>
      {clinicFirst && (
        <Link href="/clinic-based-aba-therapy#consultation" className="btn-outline justify-center mt-5">
          Schedule a Clinic Tour
        </Link>
      )}
    </div>
  );
  const clinicSection = clinicFirst ? (
    <section className="hidden lg:block py-14 bg-cream">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-[4fr_3fr_4fr] gap-8 lg:gap-10 items-center">
          {clinicText}
          <div className="max-w-xs w-full mx-auto lg:max-w-none">
            <ClinicVideo src="/videos/social-skills-group-full.mp4" poster="/videos/social-skills-group-full-poster.jpg" caption="A social skills group in session" />
          </div>
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-3">
            {clinicPhotos.map((img) => (
              <div key={img.src} className="aspect-square lg:aspect-[16/9] rounded-2xl overflow-hidden shadow-md ring-4 ring-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  ) : (
    <section className="py-14 bg-cream">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-[2fr_3fr] gap-10 items-center">
          {clinicText}
          <div className="grid grid-cols-3 gap-3">
            {clinicPhotos.map((img) => (
              <div key={img.src} className="aspect-square lg:aspect-[5/4] rounded-2xl overflow-hidden shadow-md ring-4 ring-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <>
      {/* Ad mode only (?ad=1): the same template as the ad landing pages, with this city in the headline.
          Hidden for normal visitors, who get the regular page below. */}
      <div data-ad-only data-nosnippet>
        <LandingPage content={areaLanding(city, slug)} formId="ad-consultation" embedded />
      </div>

      {/* The regular city page. Hidden in ad mode. */}
      <div data-site-chrome className="contents">
      {/* Old ad-mode call bar (now inside the hidden regular page, kept for reference only). */}
      <div data-ad-only className="bg-blue text-white py-3 px-4 text-center text-sm font-semibold sticky top-0 z-50">
        <a href="tel:+13057412218" className="hover:underline">
          Call Now for a Free Consultation: <span className="whitespace-nowrap">(305) 741-2218</span>
        </a>
      </div>

      <div data-site-chrome className="contents">
        <Breadcrumbs items={[
          { name: "Home", href: "/" },
          { name: "Areas We Serve", href: "/areas/kendall" },
          { name: city, href: `/areas/${slug}` },
        ]} />
      </div>

      {/* Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: `ABA Therapy in ${city}`,
            description: `Build-A-Block Therapy provides in-home Applied Behavior Analysis (ABA) therapy for children with autism in ${city}, FL and surrounding areas of Miami-Dade County.`,
            provider: {
              "@type": "MedicalBusiness",
              name: "Build-A-Block Children Therapy Solutions Inc",
              url: "https://buildablocktherapy.com",
              telephone: "+1-305-741-2218",
              address: {
                "@type": "PostalAddress",
                streetAddress: "7990 SW 117th Ave, Suite 134",
                addressLocality: "Kendall",
                addressRegion: "FL",
                postalCode: "33183",
                addressCountry: "US",
              },
            },
            areaServed: { "@type": "City", name: `${city}, FL` },
            serviceType: "Applied Behavior Analysis Therapy",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      {/* Hero */}
      <section data-area-hero className="relative pt-32 pb-16 bg-gradient-to-br from-blue-lightest via-warm-white to-cream overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              {/* Ad mode only: logo linking to the main site. A plain <a> (full page load) on purpose: it clears ad mode so the main site shows its menu. */}
              <div data-ad-only className="mb-6">
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/" aria-label="Visit our full website" className="inline-block">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo.svg" alt="Build-A-Block Therapy" className="h-14" />
                </a>
              </div>
              <span className="text-orange font-semibold text-sm uppercase tracking-wider">ABA Therapy in {city}</span>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-dark leading-[1.15] mt-3 mb-6 text-balance">
                ABA Therapy for Children with Autism in <span className="text-blue">{city},&nbsp;FL</span>
              </h1>
              <p className="text-gray text-lg leading-relaxed mb-6">
                {intro}
              </p>
              {/* Ad mode only: call-first buttons and a plain insurance line. */}
              <div data-ad-only>
                <HeroCta pageKey={`area_${slug}`} />
                <p className="text-dark text-sm leading-relaxed mb-5 bg-white/70 border border-blue-light/30 rounded-2xl px-4 py-3">
                  We accept Cigna, Aetna, Florida Blue, United Healthcare, Humana, AvMed, Oscar Health and Anthem BCBS, and we verify your benefits for free. We do not accept Medicaid.
                </p>
              </div>
              <div className="flex items-center gap-2 mb-5">
                <div className="flex" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-gray font-medium">Rated 5.0 on Google Reviews</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {["10+ Years Experience", "Board Certified (BCBA)", "Bilingual Team", "Most Insurance Accepted"].map((label) => (
                  <div key={label} className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-blue-light/20">
                    <svg className="w-4 h-4 text-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span className="text-xs font-semibold text-dark">{label}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Phones only: the clinic comes before the form, so parents see the real place first. */}
            {clinicFirst && (
              <div className="lg:hidden">
                <ClinicVideo src="/videos/social-skills-group-full.mp4" poster="/videos/social-skills-group-full-poster.jpg" caption="A social skills group in session" />
                <div className="grid grid-cols-3 gap-3 mt-4">
                  {clinicPhotos.map((img) => (
                    <div key={img.src} className="aspect-square rounded-2xl overflow-hidden shadow-md ring-4 ring-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  ))}
                </div>
                <p className="text-dark font-bold mt-5">Visit Our {clinicWord}</p>
                <p className="text-dark text-sm font-semibold mt-1">{clinicAddress}</p>
                <p className="text-gray text-sm">Mon–Fri 9AM–6:30PM</p>
                <Link href="/clinic-based-aba-therapy#consultation" className="btn-outline justify-center mt-4">
                  Schedule a Clinic Tour
                </Link>
              </div>
            )}
            <LeadForm pageKey={`area_${slug}`} />
          </div>
        </div>
      </section>

      {clinicFirst && clinicSection}

      {/* Reviews come early: the strongest proof, right after the clinic. */}
      {showReviews && (
        <section className="py-14 bg-gradient-to-br from-blue to-blue-dark">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-10">{reviewText.en.title}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {googleReviews.map((t) => (
                <div key={t.name} className="bg-white rounded-3xl p-7 flex flex-col">
                  <span className="text-yellow text-lg tracking-tight mb-3" aria-label="5 stars">★★★★★</span>
                  <p className="text-gray text-sm leading-relaxed flex-1">&ldquo;{t.en}&rdquo;</p>
                  <div className="mt-5">
                    <p className="font-bold text-dark">{t.name}</p>
                    <p className="text-sm text-blue">{reviewText.en.label}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center mt-8">
              <a href={GOOGLE_LISTING_URL} target="_blank" rel="noopener noreferrer" className="text-white font-semibold underline">
                {reviewText.en.all}
              </a>
            </p>
          </div>
        </section>
      )}

      {/* Settings */}
      <section className="py-14 bg-cream">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <h2 className="text-2xl md:text-3xl font-bold text-dark text-center mb-10">Therapy Where Your Child Learns Best</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { title: "At Home", desc: `Sessions in your home in ${city}, where daily routines happen. Your child builds skills in a familiar place and you see the strategies firsthand.` },
              { title: "At School", desc: "We work alongside your child's teachers so progress carries into the classroom, from behavior plans to IEP support." },
              { title: `In Our ${clinicWord}`, desc: `Bright, organized play areas designed for children, with our team on site. ${clinicAddress}.` },
            ].map((s) => (
              <div key={s.title} className="bg-white rounded-2xl p-6 shadow-sm border border-blue-light/20">
                <h3 className="font-bold text-dark text-lg mb-2">{s.title}</h3>
                <p className="text-gray text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-warm-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Content */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                Compassionate ABA Therapy Serving {city} Families
              </h2>
              <div className="text-gray leading-relaxed space-y-4 mb-10">
                <p>{description}</p>
                <p>
                  Our office is conveniently located at <strong>{clinicAddress}</strong>,
                  and our therapists also travel to homes and schools in {city}. Families can choose therapy at home,
                  at school, in our clinic, or a mix, because children learn best where they feel most comfortable.
                </p>
                <p>
                  Every treatment plan at Build-A-Block is individualized. We start with a comprehensive behavioral
                  assessment, then design a program built around your child&apos;s specific strengths, challenges, and
                  goals. Our board-certified behavior analysts (BCBAs) oversee all programs and maintain small caseloads
                  so your family always receives personalized attention.
                </p>
              </div>

              {local && (
                <div className="mb-10">
                  <h3 className="text-xl font-bold text-dark mb-3">{local.title}</h3>
                  <p className="text-gray leading-relaxed mb-4">{local.intro}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {local.neighborhoods.map((n) => (
                      <span key={n} className="bg-blue/5 text-blue text-xs font-semibold px-3 py-1.5 rounded-full">{n}</span>
                    ))}
                  </div>
                  <p className="text-gray text-sm leading-relaxed">ZIP codes we serve in the {city} area: {local.zips.join(", ")}.</p>
                </div>
              )}

              {/* Services grid (links to other pages: hidden in ad mode) */}
              <div data-site-chrome className="contents">
              <h3 className="text-xl font-bold text-dark mb-5">Our Services Available in {city}</h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {services.map((service) => (
                  <Link
                    key={service.title}
                    href={service.href}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-blue-light/20 card-hover block"
                  >
                    <h4 className="font-bold text-dark mb-2 text-sm">{service.title}</h4>
                    <p className="text-gray text-xs leading-relaxed">{service.desc}</p>
                  </Link>
                ))}
              </div>
              </div>

              {/* Insurance */}
              <h3 className="text-xl font-bold text-dark mb-5">Insurance We Accept in {city}</h3>
              <p className="text-gray text-sm mb-4">
                We accept most major insurance plans for ABA therapy in {city}. Our team handles insurance verification
                so you can focus on your child.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-10">
                {insuranceProviders.map((provider) => (
                  <div key={provider.name} className="bg-white rounded-2xl p-3 flex flex-col items-center justify-center gap-2 shadow-sm border border-blue-light/20 min-h-[80px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={provider.logo}
                      alt={`${provider.name} logo - accepted insurance for ABA therapy in ${city}`}
                      className="h-7 w-auto object-contain max-w-[100px]"
                      loading="lazy"
                    />
                    <span className="text-[10px] font-semibold text-gray text-center leading-tight">{provider.name}</span>
                  </div>
                ))}
              </div>

              {/* FAQ */}
              <h3 className="text-xl font-bold text-dark mb-5">Frequently Asked Questions About ABA Therapy in {city}</h3>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <details key={i} className="group bg-white rounded-2xl shadow-sm border border-blue-light/20 overflow-hidden">
                    <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none font-bold text-dark hover:text-blue transition-colors text-sm">
                      <span className="text-left">{faq.q}</span>
                      <svg className="w-4 h-4 shrink-0 text-blue transition-transform duration-300 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                    </summary>
                    <div className="px-5 pb-5 text-gray text-sm leading-relaxed">{faq.a}</div>
                  </details>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA card */}
              <div className="bg-blue rounded-3xl p-8 text-white">
                <h3 className="text-xl font-bold mb-3">Free Consultation</h3>
                <p className="text-white/70 text-sm mb-6">
                  Ready to get started with ABA therapy in {city}? We&apos;ll discuss your child&apos;s needs and
                  verify your insurance at no cost.
                </p>
                <a href="#consultation" className="btn-primary w-full justify-center !bg-orange">
                  Request Consultation
                </a>
                <a href="tel:+13057412218" className="flex items-center justify-center gap-2 text-white/80 text-sm mt-4 hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  (305) 741-2218
                </a>
              </div>

              {/* Map */}
              <div className="rounded-3xl overflow-hidden shadow-sm border border-blue-light/20">
                <iframe
                  src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(mapQuery)}&zoom=13`}
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title={`Map of ${city}, FL - Build-A-Block Therapy service area`}
                />
              </div>

              {/* Nearby areas (hidden in ad mode) */}
              <div data-site-chrome className="bg-white rounded-3xl p-8 shadow-sm border border-blue-light/20">
                <h3 className="text-lg font-bold text-dark mb-4">Nearby Areas We Serve</h3>
                <div className="flex flex-wrap gap-2">
                  {nearby.map((area) => (
                    <Link
                      key={area.toLowerCase().replace(/\s+/g, "-")}
                      href={`/areas/${area.toLowerCase().replace(/\s+/g, "-")}`}
                      className="bg-blue/5 text-blue text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-blue/10 transition-colors"
                    >
                      {area}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {!clinicFirst && clinicSection}

      {/* Founders */}
      <section className="py-14 bg-warm-white">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
          <h2 className="text-2xl md:text-3xl font-bold text-dark text-center mb-10">Meet Our Founders</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { img: "/images/kristel-arauz.jpg", name: "Kristel Arauz, MS, BCBA", role: "Co-Founder, Board Certified Behavior Analyst", desc: "Over 10 years of experience with children with developmental disabilities. Master's in Applied Behavior Analysis. Bilingual." },
              { img: "/images/ana-jacome.jpg", name: "Ana Jacome, BS", role: "Co-Founder", desc: "Over 10 years of hands-on experience with children and teens on the autism spectrum, across clinic, home, community and school settings." },
            ].map((f) => (
              <div key={f.name} className="bg-white rounded-2xl p-6 shadow-sm border border-blue-light/20 flex gap-4 items-start">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.img} alt={f.name} className="w-20 h-20 rounded-2xl object-cover shadow-sm shrink-0" loading="lazy" />
                <div>
                  <h3 className="font-bold text-dark">{f.name}</h3>
                  <p className="text-blue text-xs font-semibold mb-2">{f.role}</p>
                  <p className="text-gray text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div data-site-chrome className="contents">
        <CTABanner
          title={`Get Started with ABA Therapy in ${city}`}
          subtitle="Every child deserves a chance to thrive. Schedule a free consultation and let's create a plan for your child."
        />
      </div>

      {/* Ad mode only: closing call section and minimal footer */}
      <div data-ad-only>
        <MobileCtaBar pageKey={`area_${slug}`} />
        <section className="bg-gradient-to-r from-blue to-blue-dark py-14 pb-28 md:pb-14">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Talk to Our Team Today</h2>
            <p className="text-white/70 text-lg mb-8">
              Call for a free, no-obligation consultation. We&apos;ll talk through your child&apos;s needs and verify
              your insurance benefits at no cost.
            </p>
            <a href="tel:+13057412218" className="btn-primary text-xl !py-5 !px-10">(305) 741-2218</a>
            <p className="text-white/50 text-sm mt-4">{clinicAddress} &bull; Mon–Fri 9AM–6:30PM</p>
            <p className="mt-6">
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/" className="text-white/80 text-sm underline hover:text-white">Visit our full website</a>
            </p>
          </div>
        </section>
        <div className="bg-dark py-6 px-6 text-center">
          <p className="text-white/30 text-xs">&copy; {new Date().getFullYear()} Build-A-Block Children Therapy Solutions Inc. All rights reserved.</p>
        </div>
      </div>
      </div>
    </>
  );
}
