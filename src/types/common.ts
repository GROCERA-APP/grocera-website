/** Navigation link item */
export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

/** Footer column with heading and links */
export interface FooterColumn {
  title: string;
  links: NavItem[];
}

/** Generic section data for page sections */
export interface SectionData {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
}

/** Step or process item */
export interface StepItem {
  number: number;
  title: string;
  description: string;
  icon?: string;
}

/** Feature or benefit card */
export interface FeatureCard {
  title: string;
  description: string;
  icon?: string;
}

/** FAQ item */
export interface FAQItem {
  question: string;
  answer: string;
}

/** Stat/metric display */
export interface StatItem {
  value: string;
  label: string;
  suffix?: string;
}

/** Legal document section */
export interface LegalSection {
  id: string;
  number: string;
  title: string;
  content: string[];
  listType?: "bullet" | "number";
  bullets?: string[];
  afterContent?: string[];
  metaLines?: { label: string; value: string }[];
  action?: {
    prefix?: string;
    linkLabel: string;
    href: string;
    suffix?: string;
  };
  closing?: string;
}

/** Social link */
export interface SocialLink {
  platform: string;
  href: string;
  icon?: string;
}

/** CTA block */
export interface CTABlock {
  heading: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}
