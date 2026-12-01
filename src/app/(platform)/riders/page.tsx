import type { Metadata } from "next";
import { RiderHero } from "@/features/riders/components/RiderHero";
import { OpportunityCards } from "@/components/ui/OpportunityCards";
import { PlaceSection } from "@/components/ui/PlaceSection";
import { FaqSection } from "@/components/ui/FaqSection";
import {
  riderFAQs,
  riderOpportunityData,
  riderPlaceData,
} from "@/features/riders/data/rider-data";
import { RiderHowItWorks } from "@/features/riders/components/RiderHowItWorks";
import { RiderCtaBanner } from "@/features/riders/components/RiderCtaBanner";

export const metadata: Metadata = {
  title: "Riders",
  description:
    "Earn on your own schedule by delivering groceries with Grocera. Receive delivery requests near you and go online when you’re ready.",
  alternates: {
    canonical: "/riders",
  },
};

export default function RidersPage() {
  return (
    <div className="bg-[#F9F9F9]">
      <RiderHero />
      <OpportunityCards
        heading={riderOpportunityData.heading}
        cards={riderOpportunityData.cards}
      />
      <RiderHowItWorks />
      <PlaceSection
        heading={riderPlaceData.heading}
        cards={riderPlaceData.cards}
      />
      <FaqSection
        heading="Common questions"
        items={riderFAQs}
        multiple
        defaultOpen="all"
      />
      <RiderCtaBanner />
    </div>
  );
}
