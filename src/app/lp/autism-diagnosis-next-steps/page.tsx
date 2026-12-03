import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { diagnosisEn } from "@/components/landingContent";

export const metadata: Metadata = {
  title: "After an Autism Diagnosis: Next Steps for ABA Therapy in Miami",
};

export default function Page() {
  return <LandingPage content={diagnosisEn} />;
}
