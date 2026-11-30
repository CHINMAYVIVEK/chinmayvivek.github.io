import Image from "next/image";
import type { Project } from "@/data/types";
import { projectCategories } from "@/data/projectCategories";
import { caseStudies } from "@/data/caseStudies";
import { ProjectLinks } from "@/components/ProjectLinks";
import { GitHubStatsBar } from "@/components/GitHubStatsBar";
import { sumeruRepository } from "@/lib/github";
import { Tags } from "@/components/ui/Tags";

export function ProjectCard({
  project,
  spotlight = false,
}: {
  project: Project;
  spotlight?: boolean;
}) {
  const study = caseStudies[project.id];
  const featured = spotlight && project.featured === true;
  const { src, alt, illustration } = project.image;
  const titleId = `project-title-${project.id}`;
  const repository =
    featured && project.id === "sumeru"
      ? sumeruRepository(project.links.github)
      : null;
  const image = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={
        featured
          ? "(min-width: 768px) 50vw, 100vw"
          : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      }
    />
  );

  return (
    <article
      className={`site-card project-card${featured ? " project-card--featured" : ""}`}
      id={`project-${project.id}`}
      aria-labelledby={titleId}
    >
      <div className="project-overview">
        <figure
          className={`project-media${featured ? " project-media--featured" : ""}${repository ? " project-media--stats" : ""}`}
        >
          {repository ? (
            <>
              <div className="project-media__art">{image}</div>
              <figcaption>
                <GitHubStatsBar key={repository} repository={repository} />
              </figcaption>
            </>
          ) : (
            <>
              {image}
              {illustration && (
                <figcaption className="project-media__caption">
                  Illustration
                </figcaption>
              )}
            </>
          )}
        </figure>
        <div className="project-copy">
          <header className="project-header">
            <p className="project-categories">
              {project.category
                .map((category) => projectCategories[category])
                .join(" · ")}
            </p>
            <h4 id={titleId} className="project-title">
              {project.title}
            </h4>
          </header>
          <p className="small-copy">{project.description}</p>
          <Tags
            items={project.technologies}
            label={`${project.title} technologies`}
          />
          <ProjectLinks project={project} repository={repository} />
        </div>
      </div>
      {!featured && (study || project.outcomes?.length) && (
        <div className="project-notes">
          {study?.problem && (
            <div>
              <h5>The problem</h5>
              <p className="small-copy">{study.problem}</p>
            </div>
          )}
          {study && (
            <div>
              <h5>Engineering approach</h5>
              <ul>
                {study.approach.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          {project.outcomes && (
            <div>
              <h5>Outcome</h5>
              <ul>
                {project.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
