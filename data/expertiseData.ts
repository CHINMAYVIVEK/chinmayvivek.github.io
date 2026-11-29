import type { SkillGroup } from "./types";

type StackArea = {
  id: string;
  title: string;
  outcome: string;
  exampleId: string;
  groups: SkillGroup[];
};

export const stackAreas: StackArea[] = [
  {
    id: "ai-stack",
    title: "Applied AI",
    outcome: "Retrieval, model tuning, and tool-using agents.",
    exampleId: "llm-system",
    groups: [
      { title: "Search and retrieval", tags: ["RAG", "Vector stores", "Semantic Search", "Knowledge Graphs", "LlamaIndex"] },
      { title: "Agent workflows", tags: ["AI Agents", "Multi-Agent Systems", "LangChain", "Tool Use"] },
      { title: "Model training and tuning", tags: ["LLMs", "PyTorch", "TensorFlow", "Transformers", "PEFT", "LoRA", "QLoRA"] },
      { title: "Serving and evaluation", tags: ["FastAPI", "Model Serving", "A/B Testing", "Monitoring"] },
    ],
  },
  {
    id: "product-stack",
    title: "Web & mobile",
    outcome: "Web interfaces, mobile apps, and the APIs behind them.",
    exampleId: "live-class",
    groups: [
      { title: "Web applications", tags: ["Next.js", "React", "HTMX"] },
      { title: "Mobile applications", tags: ["Flutter", "Dart", "Firebase"] },
      { title: "Product APIs", tags: ["Go", "FastAPI", "GraphQL"] },
    ],
  },
  {
    id: "cloud-stack",
    title: "Backend & cloud",
    outcome: "Deploy backend services and ML workloads on AWS and GCP.",
    exampleId: "ml-platform",
    groups: [
      { title: "Backend services", tags: ["Go", "Rust", "Python", "Microservices"] },
      { title: "Cloud platforms", tags: ["AWS", "GCP", "Lambda", "GKE", "Cloud Run"] },
      { title: "Infrastructure and releases", tags: ["Kubernetes", "Docker", "Terraform", "IaC", "CI/CD", "GitOps"] },
      { title: "ML pipelines", tags: ["MLOps", "MLflow", "Monitoring"] },
    ],
  },
  {
    id: "systems-stack",
    title: "Data & integrations",
    outcome: "Operational dashboards, ERP modules, and payment integrations.",
    exampleId: "real-time-analytics-dashboard",
    groups: [
      { title: "Data storage and streaming", tags: ["PostgreSQL", "Redis", "Event-Driven Architecture"] },
      { title: "Business systems", tags: ["ERP Systems", "FinTech Solutions", "Payment Systems", "Banking APIs", "Odoo"] },
      { title: "Service integration", tags: ["Microservices", "gRPC", "GraphQL"] },
    ],
  },
];
