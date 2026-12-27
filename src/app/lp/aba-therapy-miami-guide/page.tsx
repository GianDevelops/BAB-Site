import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { generalEn } from "@/components/landingContent";

export const metadata: Metadata = {
  title: "ABA Therapy in Kendall & Miami: Free Consultation",
};

// Test version of the main Miami ad page: same page, with the tap-through guide in place of the
// "hardest part of your day" section. Its own page key so leads and events can be told apart.
export default function Page() {
  return (
    <LandingPage
      content={{
        ...generalEn,
        pageKey: "lp_guide",
        guide: true,
        // Says what we do first; the quiz right under it carries the feeling.
        hero: { ...generalEn.hero, badge: "", h1Before: "ABA Therapy in Miami", h1Highlight: "At Home, at School or in\u00a0Our\u00a0Clinic", h1After: "" },
        topLine: "Helping your child communicate, connect and grow.",
      }}
    />
  );
}
