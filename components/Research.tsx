import type { ProjectIcon } from "@/data/types";
import { ProjectIconSvg } from "@/lib/projectIcons";

const tracks = [
  {
    id: "model-adaptation",
    title: "Model adaptation & evaluation",
    icon: "llm",
    description: "When is fine-tuning worth it over better prompting?",
    methods: [
      "Fine-tune with LoRA and QLoRA adapters",
      "Compare tuned models with a prompt-only baseline",
      "Review failures on a fixed set of test prompts",
    ],
  },
  {
    id: "multimodal-ai",
    title: "Vision & image generation",
    icon: "sentinel-vision",
    description: "How do vision pipelines behave when inputs change?",
    methods: [
      "Run object detection and tracking on video",
      "Inspect missed detections and tracking ID changes",
      "Compare text-to-image outputs across prompt variants",
    ],
  },
  {
    id: "model-serving",
    title: "Model serving & monitoring",
    icon: "cloudMl",
    description: "What changes when a model leaves the notebook and serves live requests?",
    methods: [
      "Package inference behind a FastAPI endpoint",
      "Run containerized model services on Kubernetes",
      "Track request latency and errors after deployment",
    ],
  },
] satisfies { id: string; title: string; icon: ProjectIcon; description: string; methods: string[] }[];

export function Research() {
  return (
    <div className="lab-grid">
      {tracks.map(({ id, title, icon, description, methods }) => (
        <article className="lab-note" aria-labelledby={`lab-${id}`} key={id}>
          <div>
            <div className="area-card-icon"><ProjectIconSvg icon={icon} className="area-card-symbol" /></div>
            <h4 id={`lab-${id}`}>{title}</h4>
            <p className="small-copy">{description}</p>
          </div>
          <ul className="area-card-list" aria-label="Methods explored">
            {methods.map((method) => <li key={method}>{method}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}
