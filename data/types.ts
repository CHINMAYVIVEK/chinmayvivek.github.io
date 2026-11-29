export type ProjectCategory = "ai" | "enterprise" | "fintech";

export type ProjectIcon =
  | "trading"
  | "risk"
  | "mobile"
  | "llm"
  | "cloudMl"
  | "crypto"
  | "analytics"
  | "lms"
  | "school"
  | "sentinel-vision"
  | "sumeru";

export interface Project {
  id: string;
  title: string;
  description: string;
  outcomes?: string[];
  featured?: boolean;
  category: ProjectCategory[];
  image: {
    icon: ProjectIcon;
    /** Omit src to show the project symbol. Omit alt for illustrative covers. */
    src?: string;
    alt?: string;
  };
  tag: { text: string };
  technologies: string[];
  links: { demo: string; github: string };
}

export interface TimelineEntry {
  id: string;
  company: string;
  /** Optional logo under public/; falls back to monogram */
  logo?: string;
}

export interface SkillGroup {
  title: string;
  tags: string[];
}
