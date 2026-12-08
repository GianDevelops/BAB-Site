import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { serviceDetails } from "@/lib/services";

const service = serviceDetails["parent-training"];

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: "https://buildablocktherapy.com/parent-training/" },
};

export default function ParentTrainingPage() {
  return <ServicePage service={service} />;
}
