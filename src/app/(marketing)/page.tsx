import { HeroSection } from "@/features/home/components/HeroSection";
import { ShopRegionsSection } from "@/features/home/components/ShopRegionsSection";
import { WishlistShowcaseSection } from "@/features/home/components/WishlistShowcaseSection";
import { EarnGrowSection } from "@/features/home/components/EarnGrowSection";
import { FaqSection } from "@/features/home/components/FaqSection";
import { CtaBannerSection } from "@/features/home/components/CtaBannerSection";

export default function HomePage() {
  return (
    <div className="bg-[#F9F9F9]">
      <HeroSection />
      <ShopRegionsSection />
      <WishlistShowcaseSection />
      <EarnGrowSection />
      <FaqSection />
      <CtaBannerSection />
    </div>
  );
}
