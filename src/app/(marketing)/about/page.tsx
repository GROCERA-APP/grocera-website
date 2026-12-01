import type { Metadata } from "next";
import { AboutHero } from "@/features/about/components/AboutHero";
import { EverydaySection } from "@/features/about/components/EverydaySection";
import { GoodFoodSection } from "@/features/about/components/GoodFoodSection";
import { MilesAwaySection } from "@/features/about/components/MilesAwaySection";
import { AboutPlaceSection } from "@/features/about/components/AboutPlaceSection";
import { CtaBannerSection } from "@/features/home/components/CtaBannerSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Grocera's mission to bring groceries closer to everyone through technology and community.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-[#F9F9F9]">
      <AboutHero />
      <EverydaySection />
      <GoodFoodSection />
      <MilesAwaySection />
      <AboutPlaceSection />
      <CtaBannerSection />
    </div>
  );
}
