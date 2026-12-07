import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { videoTestEn } from "@/components/landingContent";

// Experiment only: the general landing page with a video header. No ad points here.
export const metadata: Metadata = {
  title: "ABA Therapy in Kendall & Miami — Free Consultation",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LandingPage content={videoTestEn} />;
}
