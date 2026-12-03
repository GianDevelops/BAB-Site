import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { settingsEn } from "@/components/landingContent";

export const metadata: Metadata = {
  title: "ABA Therapy at Home, at School or in Our Kendall Clinic",
};

export default function Page() {
  return <LandingPage content={settingsEn} />;
}
