export interface HomeHeroData {
  headline: string;
  subheadline: string;
  primaryCTA: { label: string; href: string };
  secondaryCTA: { label: string; href: string };
}

export interface CategoryItem {
  name: string;
  emoji: string;
}
