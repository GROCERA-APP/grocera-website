import type { Metadata } from "next";
import { LegalLayout } from "@/features/legal/components/LegalLayout";
import {
  termsSections,
  termsEffectiveDate,
  termsLastUpdated,
} from "@/features/legal/data/terms-data";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the Terms & Conditions for using the GROCERA grocery marketplace and services.",
  alternates: {
    canonical: "/terms-of-use",
  },
};

export default function TermsOfUsePage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      effectiveDate={termsEffectiveDate}
      lastUpdated={termsLastUpdated}
      sections={termsSections}
    />
  );
}
