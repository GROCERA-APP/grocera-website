import type { Metadata } from "next";
import { ContactHero } from "@/features/contact/components/ContactHero";
import { CtaBannerSection } from "@/features/home/components/CtaBannerSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact the Grocera team for support, feedback, or operational and ESG inquiries.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-[#F9F9F9]">
      <ContactHero />
      <CtaBannerSection />
    </div>
  );
}
