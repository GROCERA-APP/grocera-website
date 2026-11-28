import type { Metadata } from "next";
import { ContactHero } from "@/features/contact/components/ContactHero";
import { CtaBannerSection } from "@/features/home/components/CtaBannerSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Grocera team. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F9F9F9]">
      <ContactHero />
      <CtaBannerSection />
    </div>
  );
}
