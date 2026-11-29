"use client";

import { PageHero } from "@/components/ui/PageHero";
import { riderHero } from "../data/rider-data";
import { HeroInfoCard } from "./HeroInfoCard";

export function RiderHero() {
  return (
    <PageHero
      headline={riderHero.headline}
      description={riderHero.description}
      primaryCTA={riderHero.primaryCTA}
      secondaryCTA={riderHero.secondaryCTA}
      image={riderHero.image}
      video={riderHero.video}
      bandColor="#FAF5E1"
      imageRounded={false}
      floatingLeft={{
        className:
          "top-4 -left-3 w-[150px] sm:top-[74px] sm:-left-[120px] sm:w-[216px]",
        content: <HeroInfoCard {...riderHero.floatingLeft} />,
      }}
      floatingRight={{
        className:
          "bottom-4 -right-3 w-[150px] sm:bottom-[130px] sm:-right-[122px] sm:w-[217px]",
        content: <HeroInfoCard {...riderHero.floatingRight} />,
      }}
    />
  );
}
