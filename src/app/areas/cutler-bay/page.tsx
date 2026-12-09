import type { Metadata } from "next";
import AreaPage from "@/components/AreaPage";

export const metadata: Metadata = {
  title: "ABA & Autism Therapy in Cutler Bay, FL: Home, School & Clinic",
  description: "ABA therapy for children with autism in Cutler Bay, FL, at home, at school or in our clinic. Most insurance accepted. Call (305) 741-2218.",
  alternates: { canonical: "https://buildablocktherapy.com/areas/cutler-bay" },
};

export default function CutlerBayPage() {
  return (
    <AreaPage
      city="Cutler Bay"
      slug="cutler-bay"
      intro="Build-A-Block Therapy delivers personalized ABA therapy for children with autism in Cutler Bay, at home, at school or in our clinic, helping families in South Miami-Dade access expert care."
      description="Cutler Bay is a growing family-oriented community, and Build-A-Block is proud to serve its youngest residents. Our BCBAs and behavior technicians provide ABA therapy at home and at school throughout Cutler Bay, from the neighborhoods near Southland Mall to the communities along Old Cutler Road and US-1. We work with families whose children attend local schools and coordinate with teachers to ensure consistent support. Being based in nearby Kendall means our team is never far away, and we maintain flexible scheduling to fit your family's life."
      nearby={["Kendall", "Pinecrest", "Homestead", "South Miami"]}
      mapQuery="Cutler Bay, FL"
    />
  );
}
