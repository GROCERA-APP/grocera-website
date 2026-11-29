import type { FeatureCard, StepItem, StatItem } from "@/types";

export const heroData = {
  headline: "Your groceries, just\na few taps away.",
  subheadline: "",
  primaryCTA: { label: "Download App", href: "/wishlist" },
  secondaryCTA: { label: "Create a wishlist", href: "/wishlist" },
  video: {
    src: "/videos/home-hero.mp4",
    webmSrc: undefined as string | undefined,
    poster: "/images/hero/home-hero-poster.jpg",
    alt: "A woman opening a refrigerator in a bright, modern kitchen",
  },
};

export interface ShopRegionCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export const shopRegionsData = {
  heading: "Shop your favourite\ngroceries, wherever you are.",
  cards: [
    {
      id: "nigeria",
      title: "Shop in Nigeria",
      description:
        "Find everyday groceries from participating local markets and stores.",
      image: "/images/shopinnigeria.svg",
      imageAlt:
        "Fresh Nigerian groceries including tomatoes, peppers, yams, rice, beans, and leafy greens in a woven basket",
      ctaLabel: "Explore the App",
      ctaHref: "/wishlist",
    },
    {
      id: "usa",
      title: "Shop in the USA",
      description:
        "Discover African and Nigerian groceries, including the option to shop for someone in Nigeria.",
      image: "/images/shopinusa.svg",
      imageAlt:
        "African and Nigerian grocery store shelves stocked with pantry staples, oils, and packaged foods",
      ctaLabel: "Explore the App",
      ctaHref: "/wishlist",
    },
  ] satisfies ShopRegionCard[],
};

export interface WishlistStepData {
  id: string;
  number: string;
  title: string;
  description: string;
  pastelBg: string;
}

import type { CategoryIconId } from "../components/CategoryIcons";

export interface FloatingCategoryPill {
  label: string;
  emoji: string;
  iconId?: CategoryIconId;
  desktopStyle: {
    top: string;
    left: string;
    rotate?: number;
  };
}

export const wishlistShowcaseData = {
  heading: "Grocery wishlist\nmade easier.",
  steps: [
    {
      id: "add-groceries",
      number: "01",
      title: "Add your groceries",
      description:
        "Browse available grocery items and add what you need to your wishlist.",
      pastelBg: "#EAF3E4",
    },
    {
      id: "organize-share",
      number: "02",
      title: "Organise your list",
      description:
        "Review your items, adjust quantities and give your wishlist a name.",
      pastelBg: "#EBF0FE",
    },
    {
      id: "checkout-deliver",
      number: "03",
      title: "Download and share",
      description:
        "Download your wishlist as an image and share it with family or friends.",
      pastelBg: "#EADDBE",
    },
  ] satisfies WishlistStepData[],
  floatingCategories: [
    {
      label: "Vegetables",
      emoji: "🥕",
      iconId: "vegetables",
      desktopStyle: { top: "4px", left: "4.6%", rotate: -8.15 },
    },
    {
      label: "Meat & Fish",
      emoji: "🐠",
      iconId: "meat-fish",
      desktopStyle: { top: "110px", left: "10.5%", rotate: 0 },
    },
    {
      label: "Oils & Spices",
      emoji: "🌶️",
      iconId: "oils-spices",
      desktopStyle: { top: "62px", left: "24.8%", rotate: 0 },
    },
    {
      label: "Household",
      emoji: "🧹",
      desktopStyle: { top: "178px", left: "26%", rotate: 0 },
    },
    {
      label: "Snacks",
      emoji: "🍩",
      iconId: "snacks",
      desktopStyle: { top: "112px", left: "41.7%", rotate: 0 },
    },
    {
      label: "Grains",
      emoji: "🌽",
      iconId: "grains",
      desktopStyle: { top: "74px", left: "52.4%", rotate: 0 },
    },
    {
      label: "Frozen foods",
      emoji: "🧊",
      desktopStyle: { top: "178px", left: "51%", rotate: 0 },
    },
    {
      label: "Tubers",
      emoji: "🍠",
      iconId: "tubers",
      desktopStyle: { top: "136px", left: "65.7%", rotate: 0 },
    },
    {
      label: "Fruits",
      emoji: "🍉",
      iconId: "fruits",
      desktopStyle: { top: "66px", left: "73.5%", rotate: 0 },
    },
    {
      label: "Dairy & Eggs",
      emoji: "🥚",
      desktopStyle: { top: "152px", left: "80%", rotate: 0 },
    },
    {
      label: "Drinks",
      emoji: "🥤",
      desktopStyle: { top: "18px", left: "86.5%", rotate: 0 },
    },
  ] satisfies FloatingCategoryPill[],
};

export interface EarnGrowCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  flipImage?: boolean;
  ctaLabel: string;
  ctaHref: string;
}

export const earnGrowData = {
  heading: "There's a place for\nyou at Grocera.",
  cards: [
    {
      id: "vendors",
      title: "Grow your store",
      description:
        "Reach more customers, showcase your groceries, and take your business further with GROCERA.",
      image: "/images/grow.svg",
      imageAlt:
        "Smiling female vendor standing in front of a grocery store with fresh produce",
      flipImage: true,
      ctaLabel: "Explore selling",
      ctaHref: "/vendors",
    },
    {
      id: "riders",
      title: "Ride & earn",
      description:
        "Join our delivery network, pick up grocery orders, and earn with every completed delivery.",
      image: "/images/earn.svg",
      imageAlt:
        "Grocera delivery rider on a motorcycle wearing a branded green jacket and delivery bag",
      ctaLabel: "Explore riding",
      ctaHref: "/riders",
    },
  ] satisfies EarnGrowCard[],
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqData = {
  heading: "Common questions",
  items: [
    {
      question: "How do I order groceries on GROCERA?",
      answer:
        "Simply download the GROCERA app, explore available stores, add your groceries to your cart, and place your order. We'll take care of the delivery!",
    },
    {
      question: "Can I order groceries for someone else?",
      answer:
        "Absolutely! You can shop for family or friends and have groceries delivered to their doorstep. You can even order from the USA for someone in Nigeria.",
    },
    {
      question: "Where is GROCERA available?",
      answer:
        "GROCERA is designed to serve customers in Nigeria and the USA. Delivery availability depends on participating stores and supported locations.",
    },
    {
      question: "Can I track my grocery order?",
      answer:
        "Yes! You can follow your order's progress in the app, from preparation to delivery. Live rider tracking may also be available in supported areas.",
    },
    {
      question: "How does the GROCERA wishlist work?",
      answer:
        "Create a grocery wishlist right on our website, add your favourite items, and download it as an image (PNG). You can share it with friends or family so they know exactly what to get for you.",
    },
  ] satisfies FaqItem[],
};

export const ctaBannerData = {
  heading: "Your groceries\nare just a tap away.",
  appStoreCTA: { label: "Download on App Store", href: "/wishlist" },
  googlePlayCTA: { label: "Download on Google Play", href: "/wishlist" },
  mockupImage: "/images/iMockup%20footer.svg",
  mockupAlt:
    "Grocera mobile app interface showing store search and grocery categories",
};

export const categoryData = [
  { name: "Fruits & Vegetables", emoji: "🥬" },
  { name: "Meat & Poultry", emoji: "🥩" },
  { name: "Dairy & Eggs", emoji: "🥛" },
  { name: "Bakery", emoji: "🍞" },
  { name: "Beverages", emoji: "🧃" },
  { name: "Pantry Staples", emoji: "🫘" },
];

export const howItWorksSteps: StepItem[] = [
  {
    number: 1,
    title: "Browse & Select",
    description:
      "Explore a wide variety of groceries from trusted local vendors near you.",
  },
  {
    number: 2,
    title: "Place Your Order",
    description:
      "Add items to your cart and check out in just a few taps. It's that simple.",
  },
  {
    number: 3,
    title: "Fast Delivery",
    description:
      "A verified rider picks up your order and delivers it straight to your door.",
  },
];

export const features: FeatureCard[] = [
  {
    title: "Wide Selection",
    description:
      "From fresh produce to pantry staples — find everything you need in one place.",
  },
  {
    title: "Real-Time Tracking",
    description:
      "Track your order from the store to your door with live GPS updates.",
  },
  {
    title: "Secure Payments",
    description:
      "Pay safely with multiple payment options including cards and mobile wallets.",
  },
  {
    title: "Quality Guaranteed",
    description:
      "Every item is inspected by our vendors to ensure freshness and quality.",
  },
];

export const stats: StatItem[] = [
  { value: "10K", label: "Happy Customers", suffix: "+" },
  { value: "500", label: "Local Vendors", suffix: "+" },
  { value: "50K", label: "Orders Delivered", suffix: "+" },
  { value: "15", label: "Minute Avg Delivery", suffix: "min" },
];
