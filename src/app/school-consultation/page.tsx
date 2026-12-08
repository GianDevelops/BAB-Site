import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { serviceDetails } from "@/lib/services";

const service = serviceDetails["school-consultation"];

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: "https://buildablocktherapy.com/school-consultation/" },
};

export default function Page() {
  return <ServicePage service={service} />;
}
