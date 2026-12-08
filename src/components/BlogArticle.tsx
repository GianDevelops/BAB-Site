import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTABanner from "@/components/CTABanner";
import type { Article } from "@/lib/articles";

/** Shared layout for the parent-question articles. The direct answer comes first, then the detail. */
export default function BlogArticle({ article }: { article: Article }) {
  const url = `https://buildablocktherapy.com/blog/${article.slug}/`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.isoDate,
    dateModified: article.isoDate,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "Build-A-Block Therapy", url: "https://buildablocktherapy.com/" },
    publisher: { "@type": "Organization", name: "Build-A-Block Therapy", logo: { "@type": "ImageObject", url: "https://buildablocktherapy.com/logo.svg" } },
  };

  return (
    <>
      <Breadcrumbs items={[
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog" },
        { name: article.short, href: `/blog/${article.slug}` },
      ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <article>
        <section className="relative pt-32 pb-12 bg-gradient-to-br from-blue-lightest via-warm-white to-cream">
          <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="bg-blue/10 text-blue text-xs font-bold px-3 py-1 rounded-full">{article.category}</span>
              <span className="text-gray text-sm">{article.date}</span>
              <span className="text-gray text-sm">{article.readTime}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-dark leading-tight mb-6">{article.title}</h1>
            <div className="bg-white rounded-2xl border-l-4 border-orange shadow-sm p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-orange mb-2">The short answer</p>
              <p className="text-dark text-lg leading-relaxed">{article.answer}</p>
            </div>
          </div>
        </section>

        <section className="py-14 bg-warm-white">
          <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="space-y-10">
              {article.sections.map((s) => (
                <div key={s.h}>
                  <h2 className="text-2xl font-bold text-dark mb-4">{s.h}</h2>
                  {s.body.map((b, i) =>
                    typeof b === "string" ? (
                      <p key={i} className="text-gray leading-relaxed mb-4">{b}</p>
                    ) : (
                      <ul key={i} className="space-y-2 mb-4">
                        {b.list.map((li) => (
                          <li key={li} className="flex gap-3 text-gray leading-relaxed">
                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-orange shrink-0" />
                            <span>{li}</span>
                          </li>
                        ))}
                      </ul>
                    )
                  )}
                </div>
              ))}

              <div className="bg-blue-lightest rounded-3xl p-6">
                <p className="font-bold text-dark">Written by the Build-A-Block Therapy team</p>
                <p className="text-gray text-sm mt-1">
                  This article is general information for parents, not medical or insurance advice for your child. For questions about your own situation, call us at (305) 741-2218.
                </p>
              </div>

              <div className="border-t border-blue-light/30 pt-10">
                <h3 className="text-lg font-bold text-dark mb-4">Related Resources</h3>
                <div className="flex flex-col gap-3">
                  <Link href="/services" className="text-blue font-semibold text-sm hover:text-orange transition-colors">Our ABA Therapy Services →</Link>
                  <Link href="/insurance" className="text-blue font-semibold text-sm hover:text-orange transition-colors">Insurance We Accept →</Link>
                  <Link href="/blog" className="text-blue font-semibold text-sm hover:text-orange transition-colors">More Articles for Parents →</Link>
                  <Link href="/contact" className="text-blue font-semibold text-sm hover:text-orange transition-colors">Schedule a Free Consultation →</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </article>

      <CTABanner
        title="Have a Question About Your Child?"
        subtitle="Call us or send the form for a free consultation. We'll listen, answer your questions and check your insurance at no cost."
      />
    </>
  );
}
