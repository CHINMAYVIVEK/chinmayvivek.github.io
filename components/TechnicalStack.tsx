import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tags } from "@/components/ui/Tags";
import { stackAreas } from "@/data/expertiseData";

export function TechnicalStack() {
  return (
    <section id="stack" className="site-section tech-stack" aria-labelledby="stack-title">
      <div className="site-container">
        <SectionHeader eyebrow="Tools & platforms" title="Technical stack" titleId="stack-title" centered />
        <div className="stack-grid">
          {stackAreas.map(({ id, title, groups }) => (
            <article key={id} className="stack-domain" aria-labelledby={`tools-${id}`}>
              <h3 id={`tools-${id}`}>{title}</h3>
              <dl className="stack-groups">
                {groups.map(({ title, tags }) => (
                  <div key={title} className="stack-group">
                    <dt>{title}</dt>
                    <dd><Tags items={tags} label={`${title} tools`} /></dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
