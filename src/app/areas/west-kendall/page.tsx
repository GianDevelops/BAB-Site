import type { Metadata } from "next";
import AreaPage from "@/components/AreaPage";

export const metadata: Metadata = {
  title: "ABA Therapy in West Kendall, FL — Home, School & Clinic",
  description: "ABA therapy for children with autism in West Kendall, FL. At home, at school or in our Kendall clinic. Bilingual BCBAs, individualized plans, most insurance accepted. Call (305) 741-2218.",
  alternates: { canonical: "https://buildablocktherapy.com/areas/west-kendall" },
};

export default function WestKendallPage() {
  return (
    <AreaPage
      city="West Kendall"
      slug="west-kendall"
      intro="Build-A-Block Therapy serves West Kendall families with individualized ABA therapy for children with autism, at home, at school or at our Kendall clinic close by."
      description="West Kendall includes communities such as The Hammocks, Kendale Lakes and Country Walk. Our clinic at 7990 SW 117th Ave is close by, which makes clinic sessions convenient for many West Kendall families, and our therapists also provide sessions in homes and schools across the area. Our bilingual team works with parents, teachers and caregivers so your child gets consistent support in every setting."
      nearby={["Kendall", "Cutler Bay", "Homestead", "Doral"]}
      mapQuery="West Kendall, FL"
    />
  );
}
