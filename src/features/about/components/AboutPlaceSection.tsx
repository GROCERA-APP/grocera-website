"use client";

import { PlaceSection } from "@/components/ui/PlaceSection";
import { aboutPlaceSection } from "../data/about-data";

export function AboutPlaceSection() {
  return (
    <PlaceSection
      heading={aboutPlaceSection.heading}
      cards={aboutPlaceSection.cards}
    />
  );
}
