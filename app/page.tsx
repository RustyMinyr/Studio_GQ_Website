import type { Metadata } from "next";

import { AboutStudio } from "@/components/home/AboutStudio";
import { ContactSection } from "@/components/home/ContactSection";
import { EasternCapeStrip } from "@/components/home/EasternCapeStrip";
import { EquipmentSection } from "@/components/home/EquipmentSection";
import { FaqSection } from "@/components/home/FaqSection";
import { Hero } from "@/components/home/Hero";
import { LearnSection } from "@/components/home/LearnSection";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { StudioMomentsSection } from "@/components/home/StudioMomentsSection";
import { tourVideo } from "@/lib/tour-video";

export const metadata: Metadata = {
  title: {
    absolute: "Studio Hire in Gqeberha (Port Elizabeth) | Studio GQ",
  },
  description:
    "Hire Studio GQ in Fairview, Gqeberha for film, photography, podcasts and greenscreen shoots. Check dates and studio rates from R2,500 for four hours.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesGrid />
      <AboutStudio />
      <EquipmentSection />
      <StudioMomentsSection />
      <LearnSection />
      <FaqSection />
      <ContactSection />
      <EasternCapeStrip />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tourVideo) }}
      />
    </main>
  );
}
