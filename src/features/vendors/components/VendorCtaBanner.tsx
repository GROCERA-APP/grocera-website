"use client";

import { CtaBanner } from "@/components/ui/CtaBanner";
import { vendorCtaData } from "../data/vendor-data";

export function VendorCtaBanner() {
  return (
    <CtaBanner
      heading={vendorCtaData.heading}
      actions={vendorCtaData.actions}
      actionsLayout="row"
      layout="bleed"
      frameLeft="45%"
      image={vendorCtaData.image}
    />
  );
}
