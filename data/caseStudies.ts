type CaseStudy = { problem?: string; approach: string[] };

export const caseStudies: Partial<Record<string, CaseStudy>> = {
  sumeru: {
    problem: "Traditional ERP deployments can require monolithic installations and core forks for customisation. Sumeru keeps deployment small, customisation layered, and business data in queryable PostgreSQL tables.",
    approach: [
      "The kernel discovers addons via manifests, resolves dependencies, creates tables, and wires menus automatically.",
      "Three customisation tiers keep the framework, standard addons, and your workspace separate.",
      "The interface uses server-rendered HTML with no frontend build step.",
      "Events, access control, JSON-RPC, and multi-company support are part of the kernel.",
    ],
  },
};
