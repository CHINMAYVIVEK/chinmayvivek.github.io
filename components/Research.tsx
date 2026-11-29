const labNotes = [
  { title: "Model adaptation", text: "Fine-tuning language models with LoRA and QLoRA." },
  { title: "Multimodal pipelines", text: "Working with text-to-image generation and computer vision pipelines." },
  { title: "Model serving", text: "Packaging models behind APIs and monitoring them after deployment on Kubernetes." },
];

export function Research() {
  return (
    <div className="lab-grid">
      {labNotes.map(({ title, text }) => (
        <div className="lab-note" key={title}>
          <h4>{title}</h4><p className="small-copy">{text}</p>
        </div>
      ))}
    </div>
  );
}
