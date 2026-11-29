import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { timeline } from "@/data/timeline";
import { Research } from "@/components/Research";

export function Experience() {
  return (
    <section id="experience" className="site-section clients-section" aria-labelledby="clients-title">
      <div className="site-container">
        <SectionHeader eyebrow="Client teams" title="Trusted by" titleId="clients-title" centered />
        <ul className="company-strip" aria-label="Companies">
          {timeline.map(({ company, id, logo }) => (
            <li className="company-tile" key={id}>
              <div className="company-tile__mark">
                {logo ? <Image src={logo} alt={company} width={176} height={56} /> : company}
              </div>
            </li>
          ))}
        </ul>
        <section id="research" className="inline-section" aria-labelledby="lab-title">
          <SectionHeader
            eyebrow="Research & experiments"
            title="Applied AI Lab"
            titleId="lab-title"
            description="How I test, adapt, and serve models before putting them to work."
            level="h3"
            centered
          />
          <Research />
        </section>
      </div>
    </section>
  );
}
