import { links } from "@/lib/links";
import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "sumeru",
    featured: true,
    title: "Sumeru",
    description:
      "An open-source ERP framework in Go. Sales, invoicing, and CRM each live in their own add-on. The kernel reads the manifests, resolves dependencies, and creates the PostgreSQL tables and menus. Pages are rendered on the server, so there’s no front-end build step.",
    outcomes: [
      "Deployment is a copy: one Go binary beside Postgres — no workers, brokers, or upgrade theatre",
      "Customise without forking core — three tiers (framework, standard addons, your workspace)",
      "Plain Postgres tables you can query; events, ACLs, JSON-RPC, and multi-company built into the kernel",
    ],
    category: ["enterprise"],
    image: {
      icon: "sumeru",
      src: "/assets/img/project-covers/sumeru.svg",
      alt: "Sumeru architecture illustration: Sales, Invoicing, and CRM add-ons connect to a Go kernel backed by PostgreSQL.",
      illustration: true,
    },
    tag: { text: "ERP" },
    technologies: ["Go", "PostgreSQL", "XML"],
    links: {
      demo: links.sumeruDemo,
      github: links.sumeruGithub,
    },
  },
  {
    id: "sentinel-vision",
    title: "SentinelVision",
    description:
      "Real-time person and object tracking in video, written in Rust.",
    category: ["enterprise", "ai"],
    image: {
      icon: "sentinel-vision",
      src: "/assets/img/sentinel-vision.webp",
      alt: "SentinelVision detection result with bounding boxes and tracking labels",
    },
    tag: { text: "Computer Vision" },
    technologies: ["Rust", "OpenCV", "ONNX", "SORT"],
    links: {
      demo: links.sentinelDemo,
      github: links.sentinelGithub,
    },
  },
  {
    id: "live-class",
    title: "Live Class",
    description:
      "Open source LMS for live online classes: courses, attendance, and real-time sessions with Go and HTMX.",
    category: ["enterprise"],
    image: {
      icon: "lms",
      src: "/assets/img/live-class.webp",
      alt: "Live Class learning management system interface",
    },
    tag: { text: "Full Stack" },
    technologies: ["Go", "Docker", "PostgreSQL", "HTMX"],
    links: {
      demo: links.liveClassDemo,
      github: links.liveClassGithub,
    },
  },
  {
    id: "llm-system",
    title: "LLM Training & Serving",
    description:
      "A PyTorch stack for training language models and serving them on AWS.",
    category: ["ai"],
    image: {
      icon: "llm",
      src: "/assets/img/project-covers/llm-system.svg",
      alt: "Training and serving pipeline from data to model API",
    },
    tag: { text: "Generative AI" },
    technologies: ["Python", "PyTorch", "CUDA", "AWS"],
    links: { demo: "#", github: "#" },
  },
  {
    id: "ml-platform",
    title: "ML Platform on Kubernetes",
    description:
      "Automates model training, deployment, and monitoring with MLflow and Terraform.",
    category: ["enterprise"],
    image: {
      icon: "cloudMl",
      src: "/assets/img/project-covers/ml-platform.svg",
      alt: "Kubernetes cluster diagram with training, model registry, deployment, and monitoring",
    },
    tag: { text: "MLOps" },
    technologies: ["Go", "Kubernetes", "MLflow", "Terraform"],
    links: { demo: "#", github: "#" },
  },
  {
    id: "risk-assessment",
    title: "ML Risk Assessment System",
    description:
      "Credit scoring and fraud detection service for banking workflows, from model inference to containerized delivery.",
    category: ["fintech", "enterprise"],
    image: {
      icon: "risk",
      src: "/assets/img/project-covers/risk-assessment.svg",
      alt: "Risk review panel with model signals and a review flag",
    },
    tag: { text: "FinTech" },
    technologies: ["Rust", "scikit-learn", "PostgreSQL", "Docker"],
    links: { demo: "#", github: "#" },
  },
  {
    id: "mobile-suite",
    title: "Enterprise Mobile Suite",
    description:
      "Cross-platform field app for data capture and analytics with Flutter, Firebase, and GraphQL.",
    category: ["enterprise"],
    image: {
      icon: "mobile",
      src: "/assets/img/project-covers/mobile-suite.svg",
      alt: "Two mobile screens for field capture and a sync queue",
    },
    tag: { text: "Full Stack" },
    technologies: ["Flutter", "Dart", "Firebase", "GraphQL"],
    links: { demo: "#", github: "#" },
  },
  {
    id: "swift-school",
    title: "Swift School",
    description:
      "School administration system for admissions, academics, fees, and reporting on Go and PostgreSQL.",
    category: ["enterprise"],
    image: {
      icon: "school",
      src: "/assets/img/project-covers/swift-school.svg",
      alt: "School administration dashboard with an academic calendar",
    },
    tag: { text: "Full Stack" },
    technologies: ["Go", "Docker", "PostgreSQL"],
    links: {
      demo: links.swiftSchoolDemo,
      github: links.swiftSchoolGithub,
    },
  },
  {
    id: "real-time-analytics-dashboard",
    title: "Real-time Analytics Dashboard",
    description:
      "A Rust streaming backend and Next.js dashboard for live operational metrics.",
    category: ["enterprise"],
    image: {
      icon: "analytics",
      src: "/assets/img/project-covers/real-time-analytics-dashboard.svg",
      alt: "Operational dashboard with an event stream chart and service indicators",
    },
    tag: { text: "Full Stack" },
    technologies: ["Rust", "Next.js", "PostgreSQL", "Redis"],
    links: { demo: "#", github: "#" },
  },
  {
    id: "trading-platform",
    title: "Algorithmic Trading Platform",
    description:
      "Market signals generated by ML models and served through FastAPI and Redis.",
    category: ["fintech", "ai"],
    image: {
      icon: "trading",
      src: "/assets/img/project-covers/trading-platform.svg",
      alt: "Market signal chart and signal feed",
    },
    tag: { text: "FinTech AI" },
    technologies: ["Python", "TensorFlow", "FastAPI", "Redis"],
    links: { demo: "#", github: "#" },
  },
  {
    id: "crypto-trading-bot",
    title: "Crypto Trading Bot",
    description:
      "Automated crypto trading bot in Go with real-time market analysis, PostgreSQL, and Redis.",
    category: ["fintech"],
    image: {
      icon: "crypto",
      src: "/assets/img/project-covers/crypto-trading-bot.svg",
      alt: "Workflow connecting a market feed, Go bot, and execution",
    },
    tag: { text: "FinTech" },
    technologies: ["Go", "Docker", "PostgreSQL", "Redis"],
    links: { demo: "#", github: "#" },
  },
];
