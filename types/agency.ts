export type ProjectCategory =
  | "All"
  | "Enterprise Platforms"
  | "FinTech & Operations"
  | "Commerce & Marketplaces"
  | "Digital Experiences";

export interface ProjectConcept {
  slug: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, "All">;
  classification: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  architectureNotes: string[];
  technologies: string[];
  scopeTags: string[];
  previewVariant: "hr" | "banking" | "compliance" | "education" | "tourism" | "kitchen" | "cafe" | "bakery";
  imageSrc: string;
  imageAlt: string;
  accentColor: string;
  liveDemoUrl?: string;
  verifiedOutcome?: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortSummary: string;
  deliverables: string[];
  problemsSolved: string;
  whenYouNeedIt: string;
  typicalStack: string[];
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  focusAreas: string[];
}

export interface StrengthItem {
  title: string;
  description: string;
}

export interface WorkingPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}
