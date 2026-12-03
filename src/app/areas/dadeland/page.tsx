import type { Metadata } from "next";
import AreaPage from "@/components/AreaPage";

export const metadata: Metadata = {
  title: "ABA Therapy in Dadeland, FL — Home, School & Clinic",
  description: "ABA therapy for children with autism in Dadeland, FL. At home, at school or in our Kendall clinic. Bilingual BCBAs, individualized plans, most insurance accepted. Call (305) 741-2218.",
  alternates: { canonical: "https://buildablocktherapy.com/areas/dadeland" },
};

export default function DadelandPage() {
  return (
    <AreaPage
      city="Dadeland"
      slug="dadeland"
      intro="Build-A-Block Therapy serves families in the Dadeland area with individualized ABA therapy for children with autism, at home, at school or at our nearby Kendall clinic."
      description="Dadeland sits at the eastern edge of Kendall, around Dadeland Mall and the Dadeland North and Dadeland South Metrorail stations. Our clinic on SW 117th Ave is a short drive west along Kendall Drive, and our therapists also come to homes and schools in the neighborhoods around Dadeland. Our bilingual team works with parents, teachers and caregivers so your child gets consistent support in every setting."
      nearby={["Kendall", "Pinecrest", "South Miami", "Coral Gables"]}
      mapQuery="Dadeland, Miami, FL"
    />
  );
}
