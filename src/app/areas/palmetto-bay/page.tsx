import type { Metadata } from "next";
import AreaPage from "@/components/AreaPage";

export const metadata: Metadata = {
  title: "ABA Therapy in Palmetto Bay, FL — Home, School & Clinic",
  description: "ABA therapy for children with autism in Palmetto Bay, FL. At home, at school or in our Kendall clinic. Bilingual BCBAs, individualized plans, most insurance accepted. Call (305) 741-2218.",
  alternates: { canonical: "https://buildablocktherapy.com/areas/palmetto-bay" },
};

export default function PalmettoBayPage() {
  return (
    <AreaPage
      city="Palmetto Bay"
      slug="palmetto-bay"
      intro="Build-A-Block Therapy serves Palmetto Bay families with individualized ABA therapy for children with autism, at home, at school or at our Kendall clinic."
      description="Palmetto Bay is a village of residential neighborhoods between Pinecrest and Cutler Bay, along Old Cutler Road. Our therapists provide sessions in homes and schools in Palmetto Bay, and families are also welcome at our Kendall clinic on SW 117th Ave. Our bilingual team works with parents, teachers and caregivers so your child gets consistent support in every setting."
      nearby={["Pinecrest", "Cutler Bay", "Kendall", "South Miami"]}
      mapQuery="Palmetto Bay, FL"
    />
  );
}
