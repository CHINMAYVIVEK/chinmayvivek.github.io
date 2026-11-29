import type { ProjectCategory } from "./types";

export const projectCategories = {
  ai: "AI/ML",
  enterprise: "Enterprise",
  fintech: "Fintech",
} as const satisfies Record<ProjectCategory, string>;
