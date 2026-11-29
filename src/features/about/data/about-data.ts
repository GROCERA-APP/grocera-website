import type { FeatureCard, StatItem } from "@/types";

export const aboutHero = {
  headline: "Bringing groceries\ncloser to everyone.",
  description:
    "We're making grocery shopping simpler by shopping for your loved ones in Nigeria from the UNITED STATES or send Groceries from the UNITED STATES to your loved ones in NIGERIA",
  image: "/images/hero/about-img.svg",
  imageAlt:
    "Overhead view of fresh Nigerian market produce including plantains, tomatoes, peppers, onions, and greens",
};

export const everydaySection = {
  heading: "Making everyday\nshopping easier.",
  paragraphs: [
    "GROCERA is a grocery marketplace connecting customers, local vendors, and delivery riders on one convenient platform.",
    "From everyday meals in Nigeria to African groceries in the USA, we're building a simpler way for people to find what they need, support local businesses, and get groceries delivered.",
  ],
};

export interface GoodFoodCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const goodFoodSection = {
  heading: "Good food. Easier access.\nBetter connections.",
  cards: [
    {
      id: "customers",
      title: "For customers",
      description:
        "Access fresh and everyday groceries online with convenient delivery or local pickup.",
      image: "/images/easy-img1.svg",
      imageAlt:
        "Smiling woman holding a brown paper bag overflowing with fresh vegetables",
    },
    {
      id: "vendors",
      title: "For vendors",
      description:
        "Reach more grocery customers and manage store orders with confidence and ease.",
      image: "/images/easy-img2.svg",
      imageAlt:
        "Smiling grocery vendor in a patterned shirt and white apron inside her produce shop",
    },
    {
      id: "riders",
      title: "For riders",
      description:
        "Deliver grocery orders across your city and earn on your own flexible schedule.",
      image: "/images/easy-img3.svg",
      imageAlt:
        "Grocera delivery rider handing a paper grocery bag to a smiling customer",
    },
  ] satisfies GoodFoodCard[],
};

export const milesAwaySection = {
  heading: "A little closer, even from\nmiles away.",
  paragraphs: [
    "Some errands carry more meaning than just picking up groceries. When you're miles away from home, GROCERA lets you browse and order groceries to be delivered directly to family and friends in Nigeria.",
    "Because sometimes, showing you care can start with everyday groceries.",
  ],
  image: "/images/mile-img.svg",
  imageAlt:
    "Two smiling women video chatting together over a laptop at a sunny table",
};

export interface AboutPlaceCard {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  flipImage?: boolean;
}

export const aboutPlaceSection = {
  heading: "There's a place for\nyou at Grocera.",
  cards: [
    {
      id: "shop",
      title: "Shop with ease",
      description:
        "Find everyday groceries from trusted local stores and enjoy smooth delivery right to your doorstep.",
      ctaLabel: "Explore shopping",
      ctaHref: "/wishlist",
      image: "/images/shopinnigeria.svg",
      imageAlt:
        "Fresh Nigerian groceries including tomatoes, peppers, yams, rice, beans, and leafy greens in a woven basket",
    },
    {
      id: "grow",
      title: "Grow your store",
      description:
        "Reach more customers, showcase your groceries, and take your business further with GROCERA.",
      ctaLabel: "Explore selling",
      ctaHref: "/vendors",
      image: "/images/grow.svg",
      imageAlt:
        "Smiling female vendor standing in front of a grocery store with fresh produce",
      flipImage: true,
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
  ] satisfies AboutPlaceCard[],
};

export const missionVision = {
  mission: {
    title: "Our Mission",
    description:
      "To make fresh, affordable groceries accessible to every household by empowering local vendors and creating meaningful opportunities for delivery riders.",
  },
  vision: {
    title: "Our Vision",
    description:
      "A world where no one has to travel far or pay too much for quality, fresh groceries — where technology bridges the gap between farms, stores, and families.",
  },
};

export const aboutStats: StatItem[] = [
  { value: "2024", label: "Founded" },
  { value: "15+", label: "Cities" },
  { value: "500+", label: "Vendors" },
  { value: "1,000+", label: "Riders" },
];

export const values: FeatureCard[] = [
  {
    title: "Community First",
    description:
      "We build for and with the communities we serve, ensuring every decision uplifts the people around us.",
  },
  {
    title: "Freshness Guaranteed",
    description:
      "Quality is non-negotiable. Every item on our platform meets strict freshness and safety standards.",
  },
  {
    title: "Empowerment",
    description:
      "We empower local vendors to grow their businesses and riders to earn a sustainable livelihood.",
  },
  {
    title: "Innovation",
    description:
      "We leverage technology to simplify grocery shopping and delivery, making it seamless for everyone.",
  },
];
