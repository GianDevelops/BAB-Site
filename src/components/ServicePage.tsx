import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTABanner from "@/components/CTABanner";
import ServiceLeadForm from "@/components/ServiceLeadForm";
import { MobileCtaBar } from "@/components/LeadCta";
import { GOOGLE_LISTING_URL } from "@/lib/googleReviews";
import { allServices, type ServiceDetail } from "@/lib/services";

const insuranceLogos = [
  { name: "Cigna", logo: "/images/insurance/cigna.png" },
  { name: "Aetna", logo: "/images/insurance/aetna.png" },
  { name: "Florida Blue", logo: "/images/insurance/floridablue.png" },
  { name: "Anthem BCBS", logo: "/images/insurance/anthem.png" },
  { name: "AvMed", logo: "/images/insurance/avmed.png" },
  { name: "Oscar Health", logo: "/images/insurance/oscar.png" },
  { name: "Humana", logo: "/images/insurance/humana.png" },
  { name: "United Healthcare", logo: "/images/insurance/uhc.png" },
];

// One full sentence from Sylvie's Google review, word for word.
const QUOTE =
  "This is our fourth ABA provider, and the difference in care we\u2019ve received from Build-a-Block is next level as they truly care for the child as a whole and the family as well.";

const Check = () => (
  <svg className="w-5 h-5 text-orange mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

const Arrow = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </svg>
);

/** Shared layout for a single service page. Mirrors the Parent Training and Social Skills pages. */
export default function ServicePage({ service }: { service: ServiceDetail }) {
  const others = allServices.filter((s) => s.href !== `/${service.slug}`);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.eyebrow, href: `/${service.slug}` },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="relative pt-32 pb-16 bg-gradient-to-br from-blue-lightest via-warm-white to-cream">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <span className="text-orange font-semibold text-sm uppercase tracking-wider">{service.eyebrow}</span>
          <h1 className="text-4xl md:text-5xl font-bold text-dark mt-3 mb-6">
            {service.h1} <span className="text-blue">{service.h1Highlight}</span>
          </h1>
          <p className="text-gray text-lg max-w-2xl mx-auto leading-relaxed text-balance">{service.intro}</p>
          <a href={GOOGLE_LISTING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-dark">
            <span className="text-yellow text-lg tracking-tight" aria-hidden="true">★★★★★</span>
            Rated 5.0 on Google
          </a>
          <figure className="mt-3 max-w-xl mx-auto">
            <blockquote className="text-dark/80 text-sm italic leading-relaxed text-pretty">&ldquo;{QUOTE}&rdquo;</blockquote>
            <figcaption className="text-xs text-gray mt-1.5">Sylvie B., Google review</figcaption>
          </figure>
        </div>
      </section>

      <section className="py-16 bg-warm-white">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">{service.heading}</h2>
              {service.paragraphs.map((p, i) => (
                <p key={i} className={`text-gray leading-relaxed ${i === service.paragraphs.length - 1 ? "mb-6" : "mb-4"}`}>
                  {p}
                </p>
              ))}

              <h3 className="text-lg font-bold text-dark mb-4">{service.listTitle}</h3>
              <ul className="space-y-3 mb-8">
                {service.list.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check />
                    <span className="text-gray text-sm leading-relaxed text-pretty">{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-lg font-bold text-dark mb-4">{service.fitTitle}</h3>
              <ul className="space-y-3">
                {service.fit.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-blue rounded-full mt-2 shrink-0" />
                    <span className="text-gray text-sm leading-relaxed text-pretty">{item}</span>
                  </li>
                ))}
              </ul>
              {service.infoTitle && (
                <div className="bg-cream rounded-3xl p-8 mt-8">
                  <h3 className="text-lg font-bold text-dark mb-3">{service.infoTitle}</h3>
                  <p className="text-gray text-sm leading-relaxed">{service.infoText}</p>
                </div>
              )}
              {service.mapQuery && (
                <div className="rounded-3xl overflow-hidden shadow-sm border border-blue-light/20 mt-6">
                  <iframe
                    src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(service.mapQuery)}&zoom=14`}
                    width="100%"
                    height="230"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title="Map to the Build-A-Block Therapy clinic in Kendall, FL"
                  />
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl overflow-hidden shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={service.img} alt={service.imgAlt} className="w-full h-64 object-cover" />
              </div>
              {service.gallery && (
                <div className="grid grid-cols-2 gap-4">
                  {service.gallery.map((g) => (
                    <div key={g.src} className="rounded-2xl overflow-hidden shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={g.src} alt={g.alt} className="w-full h-32 object-cover" loading="lazy" />
                    </div>
                  ))}
                </div>
              )}

              <ServiceLeadForm pageKey={`service_${service.slug}`} title={service.formTitle} defaultTour={service.defaultTour} />

            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-dark mb-8">Insurance We Accept</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {insuranceLogos.map((p) => (
              <div key={p.name} className="bg-warm-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2 border border-blue-light/20 min-h-[96px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.logo} alt={`${p.name} logo`} className="h-8 w-auto object-contain max-w-[120px]" loading="lazy" />
                <span className="text-[11px] font-semibold text-gray leading-tight">{p.name}</span>
              </div>
            ))}
          </div>
          <p className="text-gray text-sm leading-relaxed mt-6 max-w-2xl mx-auto text-pretty">
            Coverage depends on your plan, so we check your benefits for free before anything starts. We do not accept Medicaid.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12">
          <h2 className="text-2xl md:text-3xl font-bold text-dark mb-8 text-center">Questions Parents Ask</h2>
          <div className="space-y-4">
            {service.faqs.map((f) => (
              <div key={f.q} className="bg-white rounded-2xl p-6 shadow-sm border border-blue-light/20">
                <h3 className="text-base font-bold text-dark mb-2">{f.q}</h3>
                <p className="text-gray text-sm leading-relaxed text-pretty">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-warm-white">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
          <h2 className="text-2xl md:text-3xl font-bold text-dark mb-3 text-center">Other Ways We Work With Your Child</h2>
          <p className="text-gray text-sm text-center mb-8">
            Our clinic is in Kendall. See{" "}
            <Link href="/areas/kendall" className="text-blue font-semibold hover:text-orange transition-colors">ABA therapy in Kendall</Link>.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {others.map((s) => (
              <Link key={s.href} href={s.href} className="bg-white rounded-2xl p-6 shadow-sm border border-blue-light/20 card-hover block">
                <h3 className="text-base font-bold text-dark mb-2">{s.title}</h3>
                <p className="text-gray text-sm leading-relaxed mb-3">{s.desc}</p>
                <span className="text-blue font-semibold text-sm inline-flex items-center gap-2">
                  Learn More <Arrow className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner buttonHref="#consultation" />
      <MobileCtaBar pageKey={`service_${service.slug}`} formId="consultation" />
    </>
  );
}
