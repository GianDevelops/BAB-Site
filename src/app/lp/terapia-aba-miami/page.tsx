import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { generalEs } from "@/components/landingContent";

export const metadata: Metadata = {
  title: "Terapia ABA en Kendall y Miami — Consulta Gratuita",
};

export default function Page() {
  return <LandingPage content={generalEs} />;
}
