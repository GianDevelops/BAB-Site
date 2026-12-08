import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-dark text-white overflow-hidden">
      {/* Decorative blocks */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-blue/10 rounded-2xl rotate-12 animate-float" />
      <div className="absolute bottom-20 right-16 w-16 h-16 bg-orange/10 rounded-xl -rotate-6 animate-float-slow" />
      <div className="absolute top-1/2 right-1/3 w-12 h-12 bg-yellow/10 rounded-lg rotate-45 animate-float" />

      {/* Wave top */}
      <div className="wave-divider">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="fill-warm-white">
          <path d="M0,0 C300,60 900,0 1200,40 L1200,0 L0,0 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img src="/logo.svg" alt="Build-A-Block Therapy - ABA Therapy in Kendall and Miami, FL" className="h-14 mb-5 brightness-0 invert" />
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Where every child&apos;s potential is nurtured. Providing compassionate ABA therapy across Miami-Dade County.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com/buildablocktherapy/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-blue transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a
                href="https://instagram.com/buildablocktherapy/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-orange transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a
                href="https://linkedin.com/company/build-a-block-children-therapy-solutions-inc/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-blue transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-5 text-yellow">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Our Services" },
                { href: "/insurance", label: "Insurance We Accept" },
                { href: "/contact", label: "Contact Us" },
                { href: "/careers", label: "Careers" },
                { href: "/blog", label: "Parent Resources" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-orange rounded-full" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-5 text-yellow">Services</h3>
            <ul className="space-y-3">
              {[
                { name: "In-Home ABA Therapy", href: "/in-home-aba-therapy" },
                { name: "Clinic-Based ABA Therapy", href: "/clinic-based-aba-therapy" },
                { name: "School Consultation", href: "/school-consultation" },
                { name: "Social Skills Groups", href: "/social-skills" },
                { name: "Parent Training", href: "/parent-training" },
                { name: "Telehealth Services", href: "/telehealth-aba-therapy" },
              ].map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-orange rounded-full" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-5 text-yellow">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-orange mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <div>
                  <a href="tel:+13057412218" className="text-white/80 hover:text-white transition-colors text-sm">
                    (305) 741-2218
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-orange mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <a href="mailto:info@buildablocktherapy.com" className="text-white/80 hover:text-white transition-colors text-sm break-all">
                  info@buildablocktherapy.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-orange mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="text-white/80 text-sm">
                  <p>Mon – Fri</p>
                  <p>9:00 AM – 6:30 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-orange mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <div className="text-white/80 text-sm">
                  <p>7990 SW 117th Ave, Suite 134</p>
                  <p>Kendall, FL 33183</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Areas We Serve */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <h4 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Areas We Serve</h4>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {[
              { name: "Kendall", href: "/areas/kendall" },
              { name: "South Miami", href: "/areas/south-miami" },
              { name: "Coral Gables", href: "/areas/coral-gables" },
              { name: "Doral", href: "/areas/doral" },
              { name: "Homestead", href: "/areas/homestead" },
              { name: "Miami Beach", href: "/areas/miami-beach" },
              { name: "Hialeah", href: "/areas/hialeah" },
              { name: "Cutler Bay", href: "/areas/cutler-bay" },
              { name: "Pinecrest", href: "/areas/pinecrest" },
              { name: "Miami Lakes", href: "/areas/miami-lakes" },
              { name: "Dadeland", href: "/areas/dadeland" },
              { name: "West Kendall", href: "/areas/west-kendall" },
              { name: "Palmetto Bay", href: "/areas/palmetto-bay" },
            ].map((area) => (
              <Link
                key={area.href}
                href={area.href}
                className="text-white/30 text-xs hover:text-white/60 transition-colors"
              >
                {area.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} Build-A-Block Children Therapy Solutions Inc. All rights reserved.{" "}
            <a href="/privacy/" className="underline hover:text-white/70">Privacy Policy</a>
          </p>
          <p className="text-white/40 text-xs">
            Serving families across Miami-Dade County with love and dedication.
          </p>
        </div>
      </div>
    </footer>
  );
}
