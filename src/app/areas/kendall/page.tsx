import type { Metadata } from "next";
import AreaPage from "@/components/AreaPage";

export const metadata: Metadata = {
  title: "ABA & Autism Therapy in Kendall, FL: Home, School & Clinic",
  description: "ABA therapy for children with autism in Kendall, FL, at home, at school or in our Kendall clinic. Most insurance accepted. Call (305) 741-2218.",
  alternates: { canonical: "https://buildablocktherapy.com/areas/kendall" },
};

export default function KendallPage() {
  return (
    <AreaPage
      city="Kendall"
      slug="kendall"
      intro="Build-A-Block Therapy is proudly based in Kendall, providing compassionate, individualized ABA therapy for children with autism right here in the heart of our community."
      description="As a Kendall-based practice, Build-A-Block Therapy is deeply rooted in this community. Our clinic at 7990 SW 117th Ave is centrally located to serve families throughout Kendall, from The Hammocks and Kendale Lakes to Dadeland and Sunset. We understand the needs of Kendall families, and many of our team members live right here in the community. Whether your child attends a school in the Kendall area or takes part in local programs, our BCBAs work closely with teachers and caregivers so your child gets the same support in every setting."
      nearby={["South Miami", "Pinecrest", "Cutler Bay", "Coral Gables", "Homestead"]}
      mapQuery="Build-A-Block Therapy, 7990 SW 117th Ave Suite 134, Miami, FL 33183"
      showReviews
      clinicFirst
      local={{
        title: "Kendall Neighborhoods We Serve",
        intro: "Our therapists travel to homes and schools across the Kendall area, and our clinic is right here in Kendall.",
        neighborhoods: ["Kendall", "West Kendall", "The Hammocks", "Kendale Lakes", "The Crossings", "Country Walk", "Kendall West", "Three Lakes", "Sunset", "Dadeland"],
        zips: ["33156", "33173", "33176", "33183", "33186", "33193", "33196"],
      }}
      extraFaqs={[
        { q: "Where is your ABA therapy clinic in Kendall?", a: "Our clinic is at 7990 SW 117th Ave, Suite 134, Kendall, FL 33183. We are open Monday to Friday, 9:00 AM to 6:30 PM, and you are welcome to schedule a tour before you decide." },
        { q: "Which Kendall neighborhoods do you serve?", a: "We serve families across the Kendall area, including West Kendall, The Hammocks, Kendale Lakes, The Crossings, Country Walk, Three Lakes, Sunset and Dadeland." },
        { q: "What ages do you work with?", a: "We work with children from 18 months to 18 years old." },
        { q: "Can you work with my child's school in Kendall?", a: "Yes. With the school's agreement, our BCBAs work with teachers and staff so the same strategies are used in the classroom and in therapy." },
        { q: "Do you accept Medicaid?", a: "No. We do not accept Medicaid. We accept most major private insurance plans, Step Up for Students scholarships and self-pay, and we check your benefits for free." },
        { q: "Does your team speak Spanish?", a: "Yes. Our team is bilingual in English and Spanish." },
      ]}
    />
  );
}
