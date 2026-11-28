import type { FeatureCard, StepItem, FAQItem } from "@/types";

export const vendorHero = {
  headline: "Grow your grocery\nbusiness with Grocera.",
  description: "Reach more customers and manage your store with ease.",
  primaryCTA: { label: "Create a Vendor Account", href: "/contact" },
  secondaryCTA: { label: "Log In", href: "/contact" },
  image: "/images/hero/vendor-img.svg",
  imageAlt:
    "Smiling female Nigerian grocery vendor standing in front of fresh produce displays",
};

export const vendorBenefits: FeatureCard[] = [
  {
    title: "Reach More Customers",
    description:
      "Get your store in front of thousands of local shoppers actively looking for groceries nearby.",
  },
  {
    title: "Easy Store Management",
    description:
      "Manage your inventory, pricing, and orders from a simple, intuitive vendor dashboard.",
  },
  {
    title: "Reliable Delivery",
    description:
      "Our fleet of verified riders handles pickups and deliveries so you can focus on your products.",
  },
  {
    title: "Real-Time Analytics",
    description:
      "Track your sales, bestsellers, and customer insights with real-time dashboards and reports.",
  },
];

export const vendorSteps: StepItem[] = [
  {
    number: 1,
    title: "Sign Up",
    description:
      "Create your vendor account and provide basic business information.",
  },
  {
    number: 2,
    title: "Set Up Your Store",
    description:
      "Upload your products, set prices, and customize your storefront.",
  },
  {
    number: 3,
    title: "Start Selling",
    description:
      "Go live and start receiving orders from hungry customers in your area.",
  },
];

export const vendorFAQs: FAQItem[] = [
  {
    question: "How much does it cost to join?",
    answer:
      "Signing up is free. We only charge a small commission on each successful order.",
  },
  {
    question: "What types of products can I sell?",
    answer:
      "You can sell fresh produce, packaged goods, beverages, dairy, bakery items, and more.",
  },
  {
    question: "How do I receive payments?",
    answer:
      "Payments are settled directly to your bank account on a weekly basis.",
  },
  {
    question: "Can I manage multiple store locations?",
    answer:
      "Yes, our platform supports multi-location vendor accounts from a single dashboard.",
  },
];
