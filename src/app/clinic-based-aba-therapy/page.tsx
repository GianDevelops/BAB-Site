import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { serviceDetails } from "@/lib/services";

const service = serviceDetails["clinic-based-aba-therapy"];

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: "https://buildablocktherapy.com/clinic-based-aba-therapy/" },
};

export default function Page() {
  return <ServicePage service={service} />;
}
