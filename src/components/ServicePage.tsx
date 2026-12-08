import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTABanner from "@/components/CTABanner";
import { allServices, type ServiceDetail } from "@/lib/services";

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

              <div className="bg-blue rounded-3xl p-8 text-white">
                <h3 className="text-xl font-bold mb-3">{service.ctaTitle}</h3>
                <p className="text-white/70 text-sm mb-6">{service.ctaText}</p>
                <Link href="/contact" className="btn-primary w-full justify-center !bg-orange">
                  {service.ctaButton}
                  <Arrow />
                </Link>
                <a href="tel:+13057412218" className="flex items-center justify-center gap-2 text-white/80 text-sm mt-4 hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  (305) 741-2218
                </a>
              </div>

              <div className="bg-cream rounded-3xl p-8">
                <h3 className="text-lg font-bold text-dark mb-3">{service.infoTitle}</h3>
                <p className="text-gray text-sm leading-relaxed">{service.infoText}</p>
              </div>
            </div>
          </div>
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
          <h2 className="text-2xl md:text-3xl font-bold text-dark mb-8 text-center">Other Ways We Work With Your Child</h2>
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

      <CTABanner />
    </>
  );
}
