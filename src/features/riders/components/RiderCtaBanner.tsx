"use client";

import { CtaBanner } from "@/components/ui/CtaBanner";
import { riderCtaData } from "../data/rider-data";

export function RiderCtaBanner() {
  return (
    <CtaBanner
      heading={riderCtaData.heading}
      actions={riderCtaData.actions}
      actionsLayout="stack"
      image={riderCtaData.image}
    />
  );
}
