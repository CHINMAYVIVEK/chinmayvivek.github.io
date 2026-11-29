type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  titleId?: string;
  description?: string;
  level?: "h1" | "h2" | "h3";
  centered?: boolean;
};

export function SectionHeader({ eyebrow, title, titleId, description, level: Heading = "h2", centered }: SectionHeaderProps) {
  return (
    <header className={`section-heading${centered ? " section-heading--center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <Heading id={titleId} className="section-title">
        {title}
        {centered && <svg className="heading-spark" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9 8 3m2 11 9-7m-8 13 10-2" /></svg>}
      </Heading>
      {description && <p className="lead">{description}</p>}
    </header>
  );
}
