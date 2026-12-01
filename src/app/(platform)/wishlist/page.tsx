import type { Metadata } from "next";
import { WishlistHero } from "@/features/wishlist/components/WishlistHero";
import { FeatureShowcase } from "@/features/wishlist/components/FeatureShowcase";
import { WaitlistForm } from "@/features/wishlist/components/WaitlistForm";

export const metadata: Metadata = {
  title: "Grocery Wishlist & App",
  description:
    "Build and share a custom grocery wishlist on Grocera, explore app features, and join the mobile app waitlist.",
  alternates: {
    canonical: "/wishlist",
  },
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
