import { SectionHeader } from "@/components/ui/SectionHeader";
import { services } from "@/data/expertiseData";
import { ProjectIconSvg } from "@/lib/projectIcons";

export function Expertise() {
  return (
    <section id="expertise" className="site-section" aria-labelledby="services-title">
      <div className="site-container">
        <SectionHeader eyebrow="What I do" title="Services" titleId="services-title" centered />
        <div className="services-grid">
          {services.map(({ id, title, description, icon, deliverables }) => (
            <article key={id} id={id} className="service-card" aria-labelledby={`${id}-title`}>
              <div>
                <div className="area-card-icon"><ProjectIconSvg icon={icon} className="area-card-symbol" /></div>
                <h3 id={`${id}-title`}>{title}</h3>
                <p className="small-copy">{description}</p>
              </div>
              <ul className="area-card-list" aria-label="Example deliverables">
                {deliverables.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
