import type { Metadata } from "next";
import { VendorHero } from "@/features/vendors/components/VendorHero";
import { BenefitsSection } from "@/features/vendors/components/BenefitsSection";
import { VendorHowItWorks } from "@/features/vendors/components/VendorHowItWorks";
import { VendorFAQ } from "@/features/vendors/components/VendorFAQ";

export const metadata: Metadata = {
  title: "Vendors",
  description:
    "Grow your grocery business with Grocera. Reach more customers, manage your store, and increase your sales.",
};

export default function VendorsPage() {
  return (
    <div className="bg-[#F9F9F9]">
      <VendorHero />
      <BenefitsSection />
      <VendorHowItWorks />
      <VendorFAQ />
    </div>
  );
}
