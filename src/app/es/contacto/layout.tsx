import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto: Consulta Gratuita de Terapia ABA en Kendall y Miami",
  description:
    "Solicite una consulta gratuita de terapia ABA en Kendall y Miami-Dade. Llame al (305) 741-2218 o envíe el formulario. Aceptamos la mayoría de los seguros.",
  alternates: {
    canonical: "https://buildablocktherapy.com/es/contacto/",
    languages: { en: "https://buildablocktherapy.com/contact/", es: "https://buildablocktherapy.com/es/contacto/", "x-default": "https://buildablocktherapy.com/contact/" },
  },
};

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
