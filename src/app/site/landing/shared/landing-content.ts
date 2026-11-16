export interface LandingImage {
  src: string;
  alt: string;
}

export interface LandingCard {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  items: string[];
  image: LandingImage | null;
}

export interface LandingSection {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  image: LandingImage | null;
  cards: LandingCard[];
  quotes: { text: string; attribution: string; context: string; source: string }[];
  note: string;
  productIds?: string[];
  map?: boolean;
}

export interface FootballPage {
  slug: string;
  audience: string;
  title: string;
  intro: string;
  eyebrow?: string;
  image: LandingImage;
  sections: LandingSection[];
  contactEyebrow: string;
}
