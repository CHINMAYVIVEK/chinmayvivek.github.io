import { SectionHeader } from "@/components/ui/SectionHeader";
import { projects } from "@/data/projects";
import { ProjectFilters } from "@/components/ProjectFilters";
import { ProjectCard } from "@/components/ProjectCard";

const featured = projects.find(({ featured }) => featured === true);

export function Projects() {
  return (
    <section id="projects" className="site-section work-section" aria-labelledby="work-title">
      <div id="all-projects" className="site-container">
        <SectionHeader eyebrow="Featured work" title="Selected projects" titleId="work-title" centered />
        {featured && (
          <section id="project-case-studies" className="project-spotlight" aria-labelledby="featured-project-title">
            <h3 id="featured-project-title" className="eyebrow">Featured project</h3>
            <ProjectCard project={featured} spotlight />
          </section>
        )}
        <ProjectFilters items={projects.filter((project) => project !== featured).map((project) => ({
          id: project.id,
          categories: project.category,
          card: <ProjectCard key={project.id} project={project} />,
        }))} />
      </div>
    </section>
  );
}
