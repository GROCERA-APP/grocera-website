"use client";

import { CtaBanner } from "@/components/ui/CtaBanner";
import { ctaBannerData } from "../data/home-data";

export function CtaBannerSection() {
  return (
    <CtaBanner
      heading={ctaBannerData.heading}
      actionsLayout="stack"
      actions={[
        { ...ctaBannerData.appStoreCTA, icon: "apple" },
        { ...ctaBannerData.googlePlayCTA, icon: "google-play" },
      ]}
      image={{
        src: ctaBannerData.mockupImage,
        alt: ctaBannerData.mockupAlt,
        width: 420,
        height: 376,
      }}
    />
  );
}
