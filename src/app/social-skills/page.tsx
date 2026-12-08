import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { serviceDetails } from "@/lib/services";

const service = serviceDetails["social-skills"];

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: "https://buildablocktherapy.com/social-skills/" },
};

export default function SocialSkillsPage() {
  return <ServicePage service={service} />;
}
