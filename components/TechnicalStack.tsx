import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectIconSvg } from "@/lib/projectIcons";
import { stackAreas } from "@/data/expertiseData";
import { projects } from "@/data/projects";

export function TechnicalStack() {
  return (
    <div id="stack">
      <SectionHeader eyebrow="What I do" title="Technical stack" titleId="stack-title" centered />
      <div className="stack-areas">
        {stackAreas.map(({ id, title, outcome, exampleId, groups }) => {
          const example = projects.find(({ id }) => id === exampleId);
          return (
            <article key={id} id={id} className="stack-area" aria-labelledby={`${id}-title`}>
              <div className="stack-area__intro">
                {example && <div className="stack-icon"><ProjectIconSvg icon={example.image.icon} className="stack-symbol" /></div>}
                <h3 id={`${id}-title`}>{title}</h3>
                <p className="small-copy">{outcome}</p>
              </div>
              <dl className="stack-area__groups">
                {groups.map(({ title, tags }) => (
                  <div key={title} className="stack-group">
                    <dt>{title}</dt>
                    <dd>{tags.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
              {example && <a className="stack-example" href={`#project-${example.id}`}>{example.title}<span aria-hidden="true">→</span></a>}
            </article>
          );
        })}
      </div>
    </div>
  );
}
