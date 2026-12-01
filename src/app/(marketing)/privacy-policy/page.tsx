import type { Metadata } from "next";
import { LegalLayout } from "@/features/legal/components/LegalLayout";
import {
  policyIntroMeta,
  privacySections,
} from "@/features/legal/data/privacy-data";

export const metadata: Metadata = {
  title: "Privacy Policy & Marketplace Terms",
  description:
    "Read Grocera's Customized MarketPlace Terms, marketplace policies, and operational standards.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title={
        <>
          Customized
          <br />
          MarketPlace Terms
        </>
      }
      introMeta={policyIntroMeta}
      uppercaseSectionTitles={false}
      sectionNumberSuffix="."
      sections={privacySections}
    />
  );
}
