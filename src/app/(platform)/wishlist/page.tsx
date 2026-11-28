import type { Metadata } from "next";
import { WishlistHero } from "@/features/wishlist/components/WishlistHero";
import { FeatureShowcase } from "@/features/wishlist/components/FeatureShowcase";
import { WaitlistForm } from "@/features/wishlist/components/WaitlistForm";

export const metadata: Metadata = {
  title: "Get the App",
  description:
    "Join the Grocera waitlist and be the first to experience fresh grocery delivery on your phone.",
};

export default function WishlistPage() {
  return (
    <>
      <WishlistHero />
      <FeatureShowcase />
      <WaitlistForm />
    </>
  );
}
