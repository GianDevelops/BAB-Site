import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { testEn } from "@/components/landingContent";

export const metadata: Metadata = {
  title: "Test Landing Page",
};

export default function Page() {
  return <LandingPage content={testEn} />;
}
