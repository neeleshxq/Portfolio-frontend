import type { LucideIcon } from "lucide-react";

export const PROJECT_CATEGORIES = [
  "AI / DATA",
  "COMPUTER VISION",
  "GENERATIVE AI",
  "RECOMMENDER SYSTEMS",
  "MACHINE LEARNING",
] as const;

export type Category = (typeof PROJECT_CATEGORIES)[number];

/** A filter is either one project category or "ALL". */
export type Filter = "ALL" | Category;

export type Theme = "dark" | "light";

export interface Project {
  no: string;
  category: Category;
  title: string;
  description: string;
  tags: string[];
  outcome: string;
  link: string;
  live?: string;
}

export interface Skill {
  icon: LucideIcon;
  title: string;
  items: string;
}

export interface NavItem {
  label: string;
  href: string;
}
