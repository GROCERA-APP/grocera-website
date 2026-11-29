"use client";

import { FaqSection as BaseFaqSection } from "@/components/ui/FaqSection";
import { faqData } from "../data/home-data";

export function FaqSection() {
  return <BaseFaqSection heading={faqData.heading} items={faqData.items} />;
}
