import type { FeatureCard, StepItem, FAQItem } from "@/types";

export const riderHero = {
  headline: "Your next ride, your next chance",
  description:
    "Earn on your own schedule by delivering groceries in your city. Flexible hours, great pay, and a supportive community.",
  cta: { label: "Become a Rider", href: "/contact" },
};

export const riderBenefits: FeatureCard[] = [
  {
    title: "Flexible Hours",
    description:
      "Work when you want. Set your own schedule and ride on your terms.",
  },
  {
    title: "Competitive Earnings",
    description:
      "Earn per delivery plus tips. The more you deliver, the more you earn.",
  },
  {
    title: "Quick Payouts",
    description:
      "Get paid weekly with options for instant cashouts when you need it.",
  },
  {
    title: "Safety & Support",
    description:
      "Ride with confidence — insurance coverage, 24/7 support, and in-app safety features.",
  },
];

export const riderSteps: StepItem[] = [
  {
    number: 1,
    title: "Apply Online",
    description:
      "Fill out a quick application with your details and vehicle information.",
  },
  {
    number: 2,
    title: "Get Verified",
    description:
      "Complete a background check and onboarding to get verified as a rider.",
  },
  {
    number: 3,
    title: "Start Delivering",
    description:
      "Go online, accept delivery requests, and start earning right away.",
  },
];

export const riderRequirements: string[] = [
  "Valid government-issued ID",
  "Smartphone with data plan",
  "Motorcycle, bicycle, or car",
  "Clean background check",
  "Must be 18 years or older",
];

export const riderFAQs: FAQItem[] = [
  {
    question: "What vehicles are accepted?",
    answer:
      "We accept motorcycles, bicycles, and cars. The vehicle type may affect the deliveries you receive.",
  },
  {
    question: "How much can I earn?",
    answer:
      "Earnings vary by location and hours, but active riders typically earn between ₦50,000 - ₦200,000 per month.",
  },
  {
    question: "Is there a minimum number of hours?",
    answer:
      "No. You choose when and how long you want to ride. There are no minimum hour requirements.",
  },
  {
    question: "Do I need delivery experience?",
    answer:
      "No prior experience needed. We provide training and support to help you succeed.",
  },
];
