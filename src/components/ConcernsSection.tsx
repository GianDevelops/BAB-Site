import Link from "next/link";
import { concernsEn, concernsEs } from "@/components/landingContent";

/** "What is the hardest part of your day right now?" The same six cards the ad landing pages use. */
export default function ConcernsSection({ lang = "en" }: { lang?: "en" | "es" }) {
  const c = lang === "es" ? concernsEs : concernsEn;
  return (
    <section className="py-20 bg-cream">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <h2 className="text-3xl md:text-4xl font-bold text-dark text-center mb-4">{c.title}</h2>
        <p className="text-gray text-lg text-center max-w-2xl mx-auto mb-12">{c.sub}</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {c.items.map((item) => (
            <div key={item.worry} className="bg-white rounded-2xl p-6 shadow-sm border border-blue-light/20">
              <h3 className="font-bold text-dark text-lg mb-2">{item.worry}</h3>
              <p className="text-gray text-sm leading-relaxed">{item.help}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href={lang === "es" ? "/es/contacto" : "/contact"} className="btn-primary">
            {lang === "es" ? "Solicite una Consulta Gratuita" : "Get a Free Consultation"}
          </Link>
        </div>
      </div>
    </section>
  );
}
