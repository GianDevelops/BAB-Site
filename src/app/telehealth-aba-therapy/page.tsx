import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { serviceDetails } from "@/lib/services";

const service = serviceDetails["telehealth-aba-therapy"];

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: "https://buildablocktherapy.com/telehealth-aba-therapy/" },
};

export default function Page() {
  return <ServicePage service={service} />;
}
