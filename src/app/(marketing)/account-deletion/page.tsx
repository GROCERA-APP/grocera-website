import type { Metadata } from "next";
import { LegalLayout } from "@/features/legal/components/LegalLayout";
import { accountDeletionSections } from "@/features/legal/data/account-deletion-data";

export const metadata: Metadata = {
  title: "Account Deletion Policy",
  description:
    "Learn how to permanently delete your Grocera account in the app or by emailing Support@mygrocera.com, and what happens to your account data.",
  alternates: {
    canonical: "/account-deletion",
  },
};

export default function AccountDeletionPage() {
  return (
    <LegalLayout
      title={
        <>
          Grocera &ndash; Account
          <br />
          Deletion Policy
        </>
      }
      uppercaseSectionTitles={false}
      sectionNumberSuffix="."
      sections={accountDeletionSections}
    />
  );
}
