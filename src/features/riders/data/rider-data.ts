import type { FAQItem } from "@/types";
import type { OpportunityCard } from "@/components/ui/OpportunityCards";
import type { PlaceCard } from "@/components/ui/PlaceSection";
import type { CtaAction, CtaBannerImage } from "@/components/ui/CtaBanner";
import { wishlistShowcaseData } from "@/features/home/data/home-data";
import { aboutPlaceSection } from "@/features/about/data/about-data";
import { vendorPlaceData } from "@/features/vendors/data/vendor-data";

// Position of a transparent phone image inside its pastel area
interface MockupPosition {
  width: string;
  top?: string;
  bottom?: string;
}

export const riderHero = {
  headline: "Your next ride,\nyour next chance.",
  description: "Deliver groceries near you, on your schedule, with Grocera.",
  primaryCTA: { label: "Apply to Ride", href: "/contact" },
  secondaryCTA: { label: "Log In", href: "/contact" },
  video: { src: "/videos/rider-hero.mp4", type: "video/mp4" },
  image: {
    src: "/images/hero/rider-img.svg",
    alt: "Grocera rider on a bicycle carrying a green delivery bag through a busy street",
    width: 543,
    height: 469,
  },
  floatingLeft: { label: "Delivery requests", value: "Close to you" },
  floatingRight: { label: "Your availability", value: "Your choice" },
};

export const riderOpportunityData = {
  heading: "More opportunities, one\ndelivery at a time.",
  cards: [
    {
      id: "close-to-home",
      title: "Deliver Close to Home",
      description:
        "Receive delivery requests based on your location and availability.",
      image: "/images/riderDeliverCloseToHome.svg",
      imageAlt:
        "Grocera rider on a green motorcycle with a branded delivery bag",
    },
    {
      id: "your-schedule",
      title: "Ride on Your Schedule",
      description:
        "Go online when you\u2019re available and fit deliveries around your day.",
      image: "/images/schedule.png",
      imageAlt:
        "Grocera rider app showing the online status and incoming orders",
      imageBg: "#FFF9E6",
      mockup: { width: "57%", bottom: "0px" },
    },
    {
      id: "one-place",
      title: "Keep Track in One Place",
      description:
        "See your wallet balance and completed deliveries in the rider app.",
      image: "/images/track.png",
      imageAlt:
        "Grocera rider app showing wallet balance and completed deliveries",
      imageBg: "#EFE2C2",
      mockup: { width: "77%", bottom: "0px" },
    },
  ] satisfies OpportunityCard[],
};

export const riderGetStartedData = {
  heading: "Get started with\n3 simple steps",
  steps: [
    {
      id: "apply",
      number: "01",
      title: "Apply to Ride",
      description:
        "Open the Grocera rider app, tap Apply now and follow the application steps.",
      pastelBg: "#EEF6E7",
      image: "/images/riderStep1.png",
      mockup: { width: "324px", bottom: "40px" } as MockupPosition,
      imageAlt:
        "Grocera rider app welcome screen with Apply now and Sign in buttons",
    },
    {
      id: "go-online",
      number: "02",
      title: "Go Online",
      description:
        "Go online when you\u2019re ready to receive requests based on your location.",
      pastelBg: "#ECF2FE",
      image: "/images/riderStep2.png",
      mockup: { width: "303px", top: "75px" } as MockupPosition,
      imageAlt: "Grocera rider app home screen showing You\u2019re Online",
    },
    {
      id: "deliver",
      number: "03",
      title: "Pick Up & Deliver",
      description:
        "Pick up groceries from the store and deliver them to the customer.",
      pastelBg: "#EFE2C2",
      image: "/images/riderStep3.png",
      mockup: { width: "324px", bottom: "40px" } as MockupPosition,
      imageAlt: "Grocera rider app map showing the route to the customer",
    },
  ],

  floatingCategories: wishlistShowcaseData.floatingCategories,
};

export const riderPlaceData = {
  heading: "There\u2019s a place for\nyou at Grocera.",
  cards: [
    vendorPlaceData.cards[0],
    aboutPlaceSection.cards[1],
  ] satisfies PlaceCard[],
};

export const riderFAQs: FAQItem[] = [
  {
    question: "How do I become a Grocera rider?",
    answer:
      "Open the Grocera rider app and tap Apply now to begin your application. Follow the steps shown in the app.",
  },
  {
    question: "How do I receive delivery requests?",
    answer:
      "Requests are based on your location and availability. Go online in the rider app when you\u2019re ready to deliver.",
  },
  {
    question: "Can I choose when to ride?",
    answer:
      "Yes. Set your availability in the rider app and go online when you\u2019re ready to receive delivery requests.",
  },
  {
    question: "Where can I see my delivery activity?",
    answer:
      "Your rider dashboard shows your wallet balance and completed deliveries, so you can keep track in one place.",
  },
  {
    question: "I already have an account. How do I sign in?",
    answer:
      "Open the Grocera rider app and select Sign in. Use your existing account details to continue.",
  },
];

export const riderCtaData: {
  heading: string;
  actions: CtaAction[];
  image: CtaBannerImage;
} = {
  heading: "Your next delivery\nstarts here.",
  actions: [
    {
      label: "Download on App Store",
      href: "/wishlist",
      icon: "apple",
      className: "text-brand-primary font-semibold",
    },
    {
      label: "Download on Google Play",
      href: "/wishlist",
      icon: "google-play",
      className: "text-brand-primary font-semibold",
    },
  ],
  image: {
    src: "/images/track.png",
    alt: "Grocera rider app showing the online status, wallet balance and incoming orders",
    width: 420,
    height: 376,
  },
};
