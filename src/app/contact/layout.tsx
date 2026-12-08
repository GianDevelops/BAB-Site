import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact Us: Free ABA Therapy Consultation in Kendall & Miami",
  description:
    "Request a free ABA therapy consultation in Kendall and Miami-Dade. Call (305) 741-2218 or send our form. Most major insurance accepted.",
  alternates: {
    canonical: "https://buildablocktherapy.com/contact/",
    languages: { en: "https://buildablocktherapy.com/contact/", es: "https://buildablocktherapy.com/es/contacto/", "x-default": "https://buildablocktherapy.com/contact/" },
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />
      {children}
    </>
  );
}
