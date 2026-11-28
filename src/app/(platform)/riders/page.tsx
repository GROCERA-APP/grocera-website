import type { Metadata } from "next";
import { RiderHero } from "@/features/riders/components/RiderHero";
import { EarningsSection } from "@/features/riders/components/EarningsSection";
import { RequirementsSection } from "@/features/riders/components/RequirementsSection";
import { RiderFAQ } from "@/features/riders/components/RiderFAQ";

export const metadata: Metadata = {
  title: "Riders",
  description:
    "Earn on your own schedule by delivering groceries with Grocera. Flexible hours, great pay, and community support.",
};

export default function RidersPage() {
  return (
    <>
      <RiderHero />
      <EarningsSection />
      <RequirementsSection />
      <RiderFAQ />
    </>
  );
}
