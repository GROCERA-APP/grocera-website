import type { FAQItem } from "@/types";
import { wishlistShowcaseData } from "@/features/home/data/home-data";
import type { PlaceCard } from "@/components/ui/PlaceSection";
import type { CtaAction, CtaBannerImage } from "@/components/ui/CtaBanner";

export const vendorHero = {
  headline: "Grow your grocery\nbusiness with Grocera.",
  description: "Reach more customers and manage your store with ease.",
  primaryCTA: {
    label: "Create a Vendor Account",
    href: "https://vendor.mygrocera.com/register",
  },
  secondaryCTA: { label: "Log In", href: "https://vendor.mygrocera.com/login" },
  image: "/images/hero/vendor-img.svg",
  imageAlt:
    "Smiling female Nigerian grocery vendor standing in front of fresh produce displays",
};

export interface OpportunityCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const opportunityData = {
  heading: "More opportunities for your\ngrocery business.",
  cards: [
    {
      id: "customers",
      title: "Reach More Customers",
      description:
        "Make your products visible to customers shopping on Grocera.",
      image: "/images/reachMoreCustomers.png",
      imageAlt: "Shopper browsing products on Grocera while grocery shopping",
    },
    {
      id: "store",
      title: "Manage Your Store",
      description:
        "Organise your product, prices and store information in a place.",
      image: "/images/manageYourStore.png",
      imageAlt:
        "Vendor managing products and categories in the store dashboard",
    },
    {
      id: "orders",
      title: "Stay on Top of Orders",
      description: "Keep track of incoming orders and manage their fulfilment.",
      image: "/images/stayOnTopOfOrders.png",
      imageAlt: "Vendor tracking incoming orders on a laptop",
    },
  ] satisfies OpportunityCard[],
};

export const vendorGetStartedData = {
  heading: "Get started with\n3 simple steps",
  steps: [
    {
      id: "create-account",
      number: "01",
      title: "Create Your Account",
      description:
        "Sign up with your email address and create your vendor account to get started.",
      pastelBg: "#EEF6E7",
      image: "/images/vendorStep1.svg",
      imageAlt: "Grocera vendor sign-up screen",
    },
    {
      id: "complete-kyc",
      number: "02",
      title: "Complete Your KYC",
      description:
        "Submit your business information and required documents for review and approval.",
      pastelBg: "#ECF2FE",
      image: "/images/vendorStep2.svg",
      imageAlt: "Grocera KYC completion screen",
    },
    {
      id: "set-up-store",
      number: "03",
      title: "Set Up Your Store",
      description:
        "Once approved, set up your store, select products, set prices and get ready to receive orders.",
      pastelBg: "#EADDBE",
      image: "/images/vendorStep3.svg",
      imageAlt: "Grocera vendor store setup screen",
    },
  ],
  // Same scattered category pills as the home page
  floatingCategories: wishlistShowcaseData.floatingCategories,
};

export const vendorPlaceData = {
  heading: "There's a place for\nyou at Grocera.",
  cards: [
    {
      id: "shop",
      title: "Shop with ease",
      description:
        "Find your favourite groceries and get everything delivered to your doorstep.",
      ctaLabel: "Explore shopping",
      ctaHref: "/wishlist",
      image: "/images/vendorShop.svg",
      imageAlt: "Basket full of fresh fruits and groceries",
    },
    {
      id: "ride",
      title: "Ride & earn",
      description:
        "Join our delivery network, pick up grocery orders, and earn with every completed delivery.",
      ctaLabel: "Explore riding",
      ctaHref: "/riders",
      image: "/images/earn.svg",
      imageAlt:
        "Grocera delivery rider on a motorcycle wearing a branded green jacket and delivery bag",
    },
  ] satisfies PlaceCard[],
};

export const vendorFAQs: FAQItem[] = [
  {
    question: "How do I become a Grocera vendor?",
    answer:
      "Create a vendor account, complete your KYC by submitting the required information and documents, and wait for the admin team to review your application.",
  },
  {
    question: "What documents do I need to register as a vendor?",
    answer:
      "You'll be required to provide relevant business information and supporting documents during the KYC process.",
  },
  {
    question: "How long does the verification process take?",
    answer:
      "Your KYC submission will be reviewed by the Grocera team. You'll be notified once your application has been reviewed.",
  },
  {
    question: "Can I manage my store and products on Grocera?",
    answer:
      "Yes. The Grocera Vendor platform allows you to manage your product catalogue, pricing, inventory, store information and orders.",
  },
  {
    question: "How do I receive and manage customer orders?",
    answer:
      "Customer orders will appear on your vendor dashboard, where you can view and manage them through the order management section.",
  },
];

export const vendorCtaData: {
  heading: string;
  actions: CtaAction[];
  image: CtaBannerImage;
} = {
  heading: "Your groceries\nare just a tap\naway.",
  actions: [
    {
      label: "Get Started",
      href: "https://vendor.mygrocera.com/register",
      icon: "arrow-up-right",
      iconPosition: "right",
      className: "text-brand-primary",
    },
    {
      label: "Log In",
      href: "https://vendor.mygrocera.com/login",
      icon: "arrow-right",
      iconPosition: "right",
      className: "text-brand-primary",
    },
  ],
  image: {
    src: "/images/vendorCtaDashboard.png",
    alt: "Grocera vendor dashboard showing sales overview and orders",
    width: 720,
    height: 520,
    className: "w-[260px] sm:w-[380px] lg:w-[720px] lg:max-w-none",
  },
};
