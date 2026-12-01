import type { Metadata } from "next";
import { VendorHero } from "@/features/vendors/components/VendorHero";
import { OpportunitySection } from "@/features/vendors/components/OpportunitySection";
import { VendorHowItWorks } from "@/features/vendors/components/VendorHowItWorks";
import { PlaceSection } from "@/components/ui/PlaceSection";
import {
  vendorFAQs,
  vendorPlaceData,
} from "@/features/vendors/data/vendor-data";
import { FaqSection } from "@/components/ui/FaqSection";
import { VendorCtaBanner } from "@/features/vendors/components/VendorCtaBanner";

export const metadata: Metadata = {
  title: "Vendors",
  description:
    "Grow your grocery business with Grocera. Reach more customers, manage your store, and increase your sales.",
  alternates: {
    canonical: "/vendors",
  },
};

export default function VendorsPage() {
  return (
    <div className="bg-[#F9F9F9]">
      <VendorHero />
      <OpportunitySection />
      <VendorHowItWorks />
      <PlaceSection
        heading={vendorPlaceData.heading}
        cards={vendorPlaceData.cards}
      />
      <FaqSection
        heading="Common questions"
        items={vendorFAQs}
        multiple
        defaultOpen="all"
      />
      <VendorCtaBanner />
    </div>
  );
}
