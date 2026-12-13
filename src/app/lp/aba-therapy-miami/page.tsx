import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { generalEn } from "@/components/landingContent";

export const metadata: Metadata = {
  title: "ABA Therapy in Kendall & Miami: Free Consultation",
};

export default function Page() {
  return <LandingPage content={{ ...generalEn, guide: true }} />;
}
