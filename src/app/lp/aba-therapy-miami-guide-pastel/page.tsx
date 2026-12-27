import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { generalEn } from "@/components/landingContent";

export const metadata: Metadata = {
  title: "ABA Therapy in Kendall & Miami: Free Consultation",
};

// Color test only: the guide test page with pastel colors, so the two looks can be compared side by side.
// Delete this page (and the "look-pastel" block in globals.css) if the pastel look is not kept.
export default function Page() {
  return (
    <LandingPage
      content={{
        ...generalEn,
        pageKey: "lp_guide_pastel",
        guide: true,
        look: "pastel",
        hero: { ...generalEn.hero, badge: "", h1Before: "ABA Therapy in Miami", h1Highlight: "At Home, at School or in\u00a0Our\u00a0Clinic", h1After: "" },
        topLine: "Helping your child communicate, connect and grow.",
      }}
    />
  );
}
