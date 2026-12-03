import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="pt-40 pb-24 bg-gradient-to-br from-blue-lightest via-warm-white to-cream">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-orange font-semibold text-sm uppercase tracking-wider">Page Not Found</span>
        <h1 className="text-4xl md:text-5xl font-bold text-dark mt-3 mb-6">
          We couldn&apos;t find that page
        </h1>
        <p className="text-gray text-lg leading-relaxed mb-10">
          The page may have moved when we updated our website. You can head back home,
          see our services, or call us and we&apos;ll help you directly.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary text-lg justify-center">Go to Homepage</Link>
          <Link href="/services" className="btn-outline text-lg justify-center">Our Services</Link>
        </div>
        <p className="text-gray text-sm mt-8">
          Or call{" "}
          <a href="tel:+13057412218" className="text-blue font-semibold">(305) 741-2218</a>
          {" "}&middot;{" "}
          <Link href="/es" className="text-blue font-semibold">Español</Link>
        </p>
      </div>
    </section>
  );
}
