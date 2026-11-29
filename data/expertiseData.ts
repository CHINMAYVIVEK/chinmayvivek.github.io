import type { ProjectIcon, SkillGroup } from "./types";

type Service = {
  id: string;
  title: string;
  description: string;
  icon: ProjectIcon;
  deliverables: string[];
};

export const services: Service[] = [
  {
    id: "ai-stack",
    title: "AI assistants & automation",
    description: "Put your documents and existing tools to work in an AI assistant your team can use.",
    icon: "llm",
    deliverables: ["Document Q&A with source citations", "Agents for multi-step workflows", "Model evaluation and fine-tuning"],
  },
  {
    id: "product-stack",
    title: "MVPs & product development",
    description: "Build a first release for customers or add a feature to a product they already use.",
    icon: "mobile",
    deliverables: ["Web apps and customer portals", "Cross-platform mobile apps", "Backend APIs and admin tools"],
  },
  {
    id: "cloud-stack",
    title: "Cloud deployment & MLOps",
    description: "Move an API or model from a prototype to a deployment your team can operate.",
    icon: "cloudMl",
    deliverables: ["AWS and GCP deployments", "CI/CD and infrastructure as code", "Model serving and monitoring"],
  },
  {
    id: "systems-stack",
    title: "ERP & business integrations",
    description: "Connect the systems that handle sales, payments, and reporting so data only needs to be entered once.",
    icon: "sumeru",
    deliverables: ["Custom CRM and invoicing modules", "Payment and banking API integrations", "Operational reporting dashboards"],
  },
];

type StackArea = {
  id: string;
  title: string;
  groups: SkillGroup[];
};

export const stackAreas: StackArea[] = [
  {
    id: "ai-stack",
    title: "Applied AI",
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
    groups: [
      { title: "Web applications", tags: ["Next.js", "React", "HTMX"] },
      { title: "Mobile applications", tags: ["Flutter", "Dart", "Firebase"] },
      { title: "Product APIs", tags: ["Go", "FastAPI", "GraphQL"] },
    ],
  },
  {
    id: "cloud-stack",
    title: "Backend & cloud",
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
    groups: [
      { title: "Data storage and streaming", tags: ["PostgreSQL", "Redis", "Event-Driven Architecture"] },
      { title: "Business systems", tags: ["ERP Systems", "FinTech Solutions", "Payment Systems", "Banking APIs", "Odoo"] },
      { title: "Service integration", tags: ["Microservices", "gRPC", "GraphQL"] },
    ],
  },
];
